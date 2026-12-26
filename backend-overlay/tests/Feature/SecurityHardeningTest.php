<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Log;
use Tests\TestCase;

class SecurityHardeningTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_check_ok_dan_membawa_header_keamanan(): void
    {
        $response = $this->getJson('/api/health');

        $response->assertOk()
            ->assertJsonPath('status', 'ok')
            ->assertJsonPath('database', 'ok')
            ->assertHeader('X-Content-Type-Options', 'nosniff')
            ->assertHeader('X-Frame-Options', 'DENY')
            ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    public function test_origin_tak_dikenal_ditolak_pada_permintaan_yang_mengubah_data(): void
    {
        config(['cors.allowed_origins' => ['https://srvei.github.io']]);

        $this->postJson('/api/login', ['email' => 'a@example.com', 'password' => 'x'], [
            'Origin' => 'https://evil.example',
        ])->assertStatus(403);
    }

    public function test_origin_yang_diizinkan_dan_tanpa_origin_tetap_lolos(): void
    {
        config(['cors.allowed_origins' => ['https://srvei.github.io']]);

        // Lolos middleware Origin; gagal di validasi/kredensial (bukan 403).
        $this->postJson('/api/login', ['email' => 'a@example.com', 'password' => 'x'], [
            'Origin' => 'https://srvei.github.io',
        ])->assertStatus(422);

        $this->postJson('/api/login', ['email' => 'a@example.com', 'password' => 'x'])
            ->assertStatus(422);
    }

    public function test_login_dibatasi_per_email_tanpa_memblokir_email_lain(): void
    {
        User::factory()->create(['email' => 'korban@example.com']);

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/login', ['email' => 'korban@example.com', 'password' => 'salah'])
                ->assertStatus(422);
        }

        $this->postJson('/api/login', ['email' => 'korban@example.com', 'password' => 'salah'])
            ->assertStatus(429);

        // Huruf besar/kecil tidak boleh dipakai untuk menghindari batas.
        $this->postJson('/api/login', ['email' => 'KORBAN@example.com', 'password' => 'salah'])
            ->assertStatus(429);

        $this->postJson('/api/login', ['email' => 'lain@example.com', 'password' => 'salah'])
            ->assertStatus(422);
    }

    public function test_laporan_error_klien_valid_diterima_dan_dibersihkan(): void
    {
        Log::shouldReceive('error')->once()->withArgs(function (string $pesan, array $konteks) {
            return $pesan === 'client_error'
                && ! preg_match('/[\x00-\x1F\x7F]/', $konteks['message'])
                && ! preg_match('/[\x00-\x1F\x7F]/', (string) $konteks['stack']);
        });

        $this->postJson('/api/client-errors', [
            'message' => "gagal\n[2026-12-20] production.CRITICAL: palsu",
            'stack' => "at a()\r\nat b()",
        ])->assertStatus(202);
    }

    public function test_laporan_error_klien_memvalidasi_input(): void
    {
        $this->postJson('/api/client-errors', [])->assertStatus(422);
        $this->postJson('/api/client-errors', ['message' => str_repeat('a', 2001)])->assertStatus(422);
    }

    public function test_laporan_error_klien_dibatasi_laju(): void
    {
        for ($i = 0; $i < 20; $i++) {
            $this->postJson('/api/client-errors', ['message' => 'x'])->assertStatus(202);
        }

        $this->postJson('/api/client-errors', ['message' => 'x'])->assertStatus(429);
    }
}

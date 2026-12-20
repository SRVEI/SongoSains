<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Tests\TestCase;

class DoctorCommandTest extends TestCase
{
    use RefreshDatabase;

    private function jalankan(array $opsi = []): array
    {
        $kode = Artisan::call('songosains:doctor', $opsi + ['--json' => true]);

        return [$kode, json_decode(Artisan::output(), true)];
    }

    private function statusCek(array $laporan, string $nama): string
    {
        foreach ($laporan['checks'] as $c) {
            if ($c['check'] === $nama) {
                return $c['status'];
            }
        }

        return 'tidak-ada';
    }

    public function test_konfigurasi_sehat_dengan_admin_keluar_kode_0(): void
    {
        config(['app.key' => 'base64:'.base64_encode(random_bytes(32)), 'app.debug' => false]);
        User::factory()->create(['role' => 'admin', 'aktif' => true]);

        [$kode, $laporan] = $this->jalankan(['--strict' => true]);

        $this->assertSame(0, $kode, json_encode($laporan));
        $this->assertTrue($laporan['ok']);
        $this->assertSame('ok', $this->statusCek($laporan, 'Database'));
        $this->assertSame('ok', $this->statusCek($laporan, 'Migrasi'));
    }

    public function test_tanpa_admin_hanya_peringatan_dan_strict_mengubah_kode_jadi_2(): void
    {
        config(['app.key' => 'base64:'.base64_encode(random_bytes(32)), 'app.debug' => false]);

        [$kode, $laporan] = $this->jalankan();
        $this->assertSame(0, $kode);
        $this->assertSame('warn', $this->statusCek($laporan, 'Akun admin'));

        [$kodeStrict] = $this->jalankan(['--strict' => true]);
        $this->assertSame(2, $kodeStrict);
    }

    public function test_debug_aktif_di_production_gagal_dengan_kode_1(): void
    {
        $this->app['env'] = 'production';
        config(['app.key' => 'base64:'.base64_encode(random_bytes(32)), 'app.debug' => true]);

        [$kode, $laporan] = $this->jalankan();

        $this->assertSame(1, $kode);
        $this->assertSame('fail', $this->statusCek($laporan, 'APP_DEBUG'));
    }

    public function test_app_key_kosong_gagal_dan_nilai_rahasia_tidak_dicetak(): void
    {
        config(['app.key' => '']);

        [$kode, $laporan] = $this->jalankan();
        $this->assertSame(1, $kode);
        $this->assertSame('fail', $this->statusCek($laporan, 'APP_KEY'));

        $rahasia = 'base64:'.base64_encode('kunci-rahasia-uji-0123456789abcdef');
        config(['app.key' => $rahasia]);
        Artisan::call('songosains:doctor');
        $keluaran = Artisan::output();
        $this->assertStringNotContainsString($rahasia, $keluaran);
    }

    public function test_cors_wildcard_di_production_gagal(): void
    {
        $this->app['env'] = 'production';
        config(['app.key' => 'base64:'.base64_encode(random_bytes(32)), 'app.debug' => false, 'cors.allowed_origins' => ['*']]);

        [$kode, $laporan] = $this->jalankan();

        $this->assertSame(1, $kode);
        $this->assertSame('fail', $this->statusCek($laporan, 'CORS_ALLOWED_ORIGINS'));
    }
}

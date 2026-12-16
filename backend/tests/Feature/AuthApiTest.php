<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Laravel\Sanctum\PersonalAccessToken;
use Tests\TestCase;

class AuthApiTest extends TestCase
{
    use RefreshDatabase;

    private function dataDaftar(array $ubah = []): array
    {
        return array_merge([
            'name' => 'Siswa Uji',
            'email' => 'siswa@example.com',
            'password' => 'rahasia123',
            'password_confirmation' => 'rahasia123',
            'device_name' => 'phpunit',
        ], $ubah);
    }

    public function test_pengguna_bisa_daftar_dan_mendapat_token(): void
    {
        $response = $this->postJson('/api/register', $this->dataDaftar());

        $response->assertCreated();
        $response->assertJsonPath('user.email', 'siswa@example.com');
        $this->assertNotEmpty($response->json('token'));
        $this->assertSame(1, User::count());
        $this->assertArrayNotHasKey('password', $response->json('user'));
    }

    public function test_daftar_validasi_email_ganda_dan_konfirmasi(): void
    {
        User::factory()->create(['email' => 'siswa@example.com']);

        $this->postJson('/api/register', $this->dataDaftar())
            ->assertStatus(422)
            ->assertJsonValidationErrors('email');

        $this->postJson('/api/register', $this->dataDaftar([
            'email' => 'baru@example.com',
            'password_confirmation' => 'beda12345',
        ]))->assertStatus(422)->assertJsonValidationErrors('password');
    }

    public function test_login_berhasil_dan_me_mengembalikan_profil(): void
    {
        User::factory()->create([
            'email' => 'siswa@example.com',
            'password' => Hash::make('rahasia123'),
        ]);

        $login = $this->postJson('/api/login', [
            'email' => 'siswa@example.com',
            'password' => 'rahasia123',
        ]);

        $login->assertOk();
        $token = $login->json('token');
        $this->assertNotEmpty($token);

        $this->withHeader('Authorization', "Bearer {$token}")
            ->getJson('/api/me')
            ->assertOk()
            ->assertJsonPath('user.email', 'siswa@example.com');
    }

    public function test_login_dengan_kata_sandi_salah_ditolak(): void
    {
        User::factory()->create([
            'email' => 'siswa@example.com',
            'password' => Hash::make('rahasia123'),
        ]);

        $this->postJson('/api/login', [
            'email' => 'siswa@example.com',
            'password' => 'salahbanget',
        ])->assertStatus(422)->assertJsonValidationErrors('email');
    }

    public function test_me_dan_logout_butuh_token_dan_logout_mencabut_token(): void
    {
        $this->getJson('/api/me')->assertUnauthorized();

        $token = $this->postJson('/api/register', $this->dataDaftar())->json('token');

        $this->withHeader('Authorization', "Bearer {$token}")
            ->postJson('/api/logout')
            ->assertOk();

        $this->assertSame(0, PersonalAccessToken::count());

        // Di server sungguhan setiap request memakai guard baru. Saat pengujian,
        // guard Sanctum menyimpan user yang sudah terautentikasi, jadi reset dulu.
        $this->app->make('auth')->forgetGuards();

        $this->withHeader('Authorization', "Bearer {$token}")
            ->getJson('/api/me')
            ->assertUnauthorized();
    }

    public function test_akun_non_aktif_tidak_bisa_login(): void
    {
        User::factory()->create([
            'email' => 'siswa@example.com',
            'password' => Hash::make('rahasia123'),
            'aktif' => false,
        ]);

        $this->postJson('/api/login', [
            'email' => 'siswa@example.com',
            'password' => 'rahasia123',
        ])->assertStatus(422)
            ->assertJsonValidationErrors('email');

        // Pesannya spesifik, bukan "kata sandi salah".
        $this->postJson('/api/login', [
            'email' => 'siswa@example.com',
            'password' => 'rahasia123',
        ])->assertJsonPath('errors.email.0', 'Akun ini dinonaktifkan. Hubungi pengelola situs.');
    }

    public function test_akun_baru_aktif_secara_default(): void
    {
        $this->postJson('/api/register', $this->dataDaftar())->assertCreated();

        $this->assertTrue(User::first()->aktif);
    }

    public function test_daftar_menyimpan_peran_siswa_atau_guru(): void
    {
        $this->postJson('/api/register', $this->dataDaftar())->assertCreated();

        $guru = $this->postJson('/api/register', $this->dataDaftar([
            'email' => 'guru@example.com',
            'role' => 'teacher',
        ]));

        $guru->assertCreated()->assertJsonPath('user.role', 'teacher');
        $this->assertSame('student', User::where('email', 'siswa@example.com')->first()->role);
        $this->assertSame('teacher', User::where('email', 'guru@example.com')->first()->role);
    }

    public function test_peran_tidak_dikenal_ditolak(): void
    {
        $this->postJson('/api/register', $this->dataDaftar(['role' => 'admin']))
            ->assertStatus(422)
            ->assertJsonValidationErrors('role');
    }

    public function test_login_memeriksa_kesesuaian_peran(): void
    {
        User::factory()->create([
            'email' => 'guru@example.com',
            'password' => Hash::make('rahasia123'),
            'role' => 'teacher',
        ]);

        $this->postJson('/api/login', [
            'email' => 'guru@example.com',
            'password' => 'rahasia123',
            'role' => 'student',
        ])->assertStatus(422)->assertJsonValidationErrors('role');

        $this->postJson('/api/login', [
            'email' => 'guru@example.com',
            'password' => 'rahasia123',
            'role' => 'teacher',
        ])->assertOk()->assertJsonPath('user.role', 'teacher');
    }
}


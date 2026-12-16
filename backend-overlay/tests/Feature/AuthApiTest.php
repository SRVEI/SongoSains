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

        $response->assertCreated()
            ->assertJsonPath('user.email', 'siswa@example.com')
            ->assertJsonPath('user.role_status', 'pending')
            ->assertJsonPath('user.role', 'student');
        $this->assertNotEmpty($response->json('token'));
        $this->assertSame(1, User::count());
        $this->assertArrayNotHasKey('password', $response->json('user'));
    }

    public function test_daftar_publik_tidak_langsung_memberi_peran_guru(): void
    {
        // Pendaftaran publik hanya membuat akun dasar. Field role yang masih
        // dikirim klien lama tidak boleh langsung mengaktifkan peran guru.
        $response = $this->postJson('/api/register', $this->dataDaftar([
            'role' => 'teacher',
        ]));

        $response->assertCreated()
            ->assertJsonPath('user.role', 'student')
            ->assertJsonPath('user.role_status', 'pending');

        $user = User::where('email', 'siswa@example.com')->first();
        $this->assertSame('student', $user->role);
        $this->assertSame('pending', $user->role_status);
        $this->assertNull($user->school_name);
        $this->assertNull($user->school_npsn);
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

    public function test_login_tidak_lagi_memilih_peran(): void
    {
        User::factory()->create([
            'email' => 'guru@example.com',
            'password' => Hash::make('rahasia123'),
            'role' => 'teacher',
            'role_status' => 'active',
        ]);

        // Klien lama mungkin masih mengirim role; login tetap memakai peran akun.
        $this->postJson('/api/login', [
            'email' => 'guru@example.com',
            'password' => 'rahasia123',
            'role' => 'student',
        ])->assertOk()->assertJsonPath('user.role', 'teacher');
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

    public function test_akun_nonaktif_ditolak_dan_akun_baru_aktif_default(): void
    {
        User::factory()->create([
            'email' => 'nonaktif@example.com',
            'password' => Hash::make('rahasia123'),
            'aktif' => false,
        ]);

        $this->postJson('/api/login', [
            'email' => 'nonaktif@example.com',
            'password' => 'rahasia123',
        ])->assertUnprocessable()
            ->assertJsonPath('errors.email.0', 'Akun ini dinonaktifkan. Hubungi pengelola situs.');

        $this->postJson('/api/register', $this->dataDaftar())->assertCreated();
        $this->assertTrue(User::where('email', 'siswa@example.com')->first()->aktif);
    }
}

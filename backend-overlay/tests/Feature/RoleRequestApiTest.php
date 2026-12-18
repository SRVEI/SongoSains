<?php

namespace Tests\Feature;

use App\Models\RoleRequest;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class RoleRequestApiTest extends TestCase
{
    use RefreshDatabase;

    private function dataPermintaan(array $ubah = []): array
    {
        return array_merge([
            'role' => 'teacher',
            'school_name' => 'SMA Negeri 1 Bandung',
            'school_npsn' => '20219345',
            'chat_contact' => '081234567890',
            'message' => 'Mohon aktifkan akun guru untuk kelas 10.',
        ], $ubah);
    }

    private function buatAkun(array $ubah = []): User
    {
        return User::factory()->create(array_merge([
            'name' => 'Bu Guru',
            'email' => 'guru@example.com',
            'role' => 'student',
            'role_status' => 'pending',
        ], $ubah));
    }

    public function test_permintaan_peran_butuh_akun_yang_sudah_masuk(): void
    {
        $this->buatAkun();

        $this->postJson('/api/role-requests', $this->dataPermintaan())
            ->assertUnauthorized();

        $this->assertSame(0, RoleRequest::count());
    }

    public function test_pengguna_bisa_mengajukan_permintaan_peran_dengan_data_sekolah(): void
    {
        $user = $this->buatAkun();
        Sanctum::actingAs($user);

        $response = $this->postJson('/api/role-requests', $this->dataPermintaan());

        $response->assertCreated()
            ->assertJsonPath('role_request.name', 'Bu Guru')
            ->assertJsonPath('role_request.email', 'guru@example.com')
            ->assertJsonPath('role_request.role', 'teacher')
            ->assertJsonPath('role_request.school_name', 'SMA Negeri 1 Bandung')
            ->assertJsonPath('role_request.school_npsn', '20219345')
            ->assertJsonPath('role_request.chat_contact', '081234567890')
            ->assertJsonPath('role_request.status', 'pending');

        $this->assertSame(1, RoleRequest::count());
        $this->assertSame('SMA Negeri 1 Bandung', $user->fresh()->school_name);
        $this->assertSame('20219345', $user->fresh()->school_npsn);
        $this->assertSame('pending', $user->fresh()->role_status);
    }

    public function test_email_dari_body_tidak_bisa_mengubah_akun_lain(): void
    {
        $korban = $this->buatAkun(['email' => 'korban@example.com', 'role_status' => 'active']);
        $penyerang = $this->buatAkun(['email' => 'penyerang@example.com', 'name' => 'Penyerang']);
        Sanctum::actingAs($penyerang);

        $this->postJson('/api/role-requests', $this->dataPermintaan([
            'email' => 'korban@example.com',
            'name' => 'Korban Palsu',
        ]))->assertCreated()
            ->assertJsonPath('role_request.email', 'penyerang@example.com')
            ->assertJsonPath('role_request.name', 'Penyerang');

        $this->assertSame('active', $korban->fresh()->role_status);
        $this->assertNull($korban->fresh()->school_name);
    }

    public function test_permintaan_duplikat_yang_masih_pending_tidak_digandakan(): void
    {
        $user = $this->buatAkun();
        Sanctum::actingAs($user);
        $this->postJson('/api/role-requests', $this->dataPermintaan())->assertCreated();

        $kedua = $this->postJson('/api/role-requests', $this->dataPermintaan([
            'school_name' => 'SMA Negeri 2 Bandung',
            'message' => 'Kirim ulang',
        ]));

        $kedua->assertOk()
            ->assertJsonPath('message', 'Permintaan untuk peran ini sudah terkirim dan sedang menunggu admin.')
            ->assertJsonPath('role_request.school_name', 'SMA Negeri 2 Bandung');
        $this->assertSame(1, RoleRequest::count());
    }

    public function test_permintaan_peran_memvalidasi_field_wajib(): void
    {
        Sanctum::actingAs($this->buatAkun());

        $this->postJson('/api/role-requests', [
            'role' => 'admin',
            'school_name' => '',
            'chat_contact' => '',
        ])->assertStatus(422)
            ->assertJsonValidationErrors(['role', 'school_name', 'chat_contact']);
    }

    public function test_npsn_wajib_untuk_peran_guru(): void
    {
        Sanctum::actingAs($this->buatAkun());

        $this->postJson('/api/role-requests', $this->dataPermintaan([
            'school_npsn' => '',
        ]))->assertStatus(422)
            ->assertJsonValidationErrors('school_npsn');
    }

    public function test_siswa_cukup_mengisi_nama_sekolah_tanpa_npsn(): void
    {
        Sanctum::actingAs($this->buatAkun(['email' => 'siswa@example.com', 'name' => 'Siswa Uji']));

        $response = $this->postJson('/api/role-requests', $this->dataPermintaan([
            'role' => 'student',
            'school_name' => 'SMP Negeri 3 Bandung',
            'school_npsn' => null,
        ]));

        $response->assertCreated()
            ->assertJsonPath('role_request.role', 'student')
            ->assertJsonPath('role_request.school_name', 'SMP Negeri 3 Bandung')
            ->assertJsonPath('role_request.school_npsn', null);
    }

    public function test_nama_sekolah_wajib_untuk_siswa(): void
    {
        Sanctum::actingAs($this->buatAkun(['email' => 'siswa@example.com', 'name' => 'Siswa Uji']));

        $this->postJson('/api/role-requests', $this->dataPermintaan([
            'role' => 'student',
            'school_name' => '',
            'school_npsn' => null,
        ]))->assertStatus(422)
            ->assertJsonValidationErrors('school_name');
    }

    public function test_daftar_dan_ubah_status_permintaan_hanya_untuk_admin(): void
    {
        $guru = $this->buatAkun();
        $permintaan = RoleRequest::create([
            'name' => 'Bu Guru',
            'email' => 'guru@example.com',
            'role' => 'teacher',
            'school_name' => 'SMA Negeri 1 Bandung',
            'school_npsn' => '20219345',
            'chat_contact' => '081234567890',
            'message' => 'Mohon aktifkan akun guru untuk kelas 10.',
            'status' => 'pending',
        ]);

        $this->getJson('/api/role-requests')->assertUnauthorized();

        $siswa = User::factory()->create(['role' => 'student']);
        Sanctum::actingAs($siswa);
        $this->getJson('/api/role-requests')->assertForbidden();
        $this->patchJson("/api/role-requests/{$permintaan->id}", ['status' => 'approved'])
            ->assertForbidden();

        $admin = User::factory()->create(['role' => 'admin']);
        Sanctum::actingAs($admin);

        $this->getJson('/api/role-requests')
            ->assertOk()
            ->assertJsonCount(1, 'role_requests')
            ->assertJsonPath('role_requests.0.email', 'guru@example.com');

        $this->patchJson("/api/role-requests/{$permintaan->id}", ['status' => 'approved'])
            ->assertOk()
            ->assertJsonPath('role_request.status', 'approved')
            ->assertJsonPath('user.role', 'teacher')
            ->assertJsonPath('user.school_name', 'SMA Negeri 1 Bandung')
            ->assertJsonPath('user.school_npsn', '20219345')
            ->assertJsonPath('user.role_status', 'active');

        $this->assertSame('teacher', $guru->fresh()->role);
        $this->assertSame('active', $guru->fresh()->role_status);
    }

    public function test_penolakan_permintaan_menandai_peran_ditolak(): void
    {
        $guru = $this->buatAkun();
        $permintaan = RoleRequest::create([
            'name' => 'Bu Guru',
            'email' => 'guru@example.com',
            'role' => 'teacher',
            'school_name' => 'SMA Negeri 1 Bandung',
            'school_npsn' => '20219345',
            'chat_contact' => '081234567890',
            'message' => 'Mohon aktifkan akun guru untuk kelas 10.',
            'status' => 'pending',
        ]);
        $admin = User::factory()->create(['role' => 'admin']);
        Sanctum::actingAs($admin);

        $this->patchJson("/api/role-requests/{$permintaan->id}", ['status' => 'rejected'])
            ->assertOk()
            ->assertJsonPath('role_request.status', 'rejected')
            ->assertJsonPath('user.role_status', 'rejected');

        $this->assertSame('rejected', $guru->fresh()->role_status);
    }
}

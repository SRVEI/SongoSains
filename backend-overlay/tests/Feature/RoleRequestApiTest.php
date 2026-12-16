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
            'name' => 'Bu Guru',
            'email' => 'guru@example.com',
            'role' => 'teacher',
            'chat_contact' => '081234567890',
            'message' => 'Mohon aktifkan akun guru untuk kelas 10.',
        ], $ubah);
    }

    public function test_pengguna_bisa_mengajukan_permintaan_akun_dengan_kontak_chat(): void
    {
        $response = $this->postJson('/api/role-requests', $this->dataPermintaan());

        $response->assertCreated()
            ->assertJsonPath('role_request.role', 'teacher')
            ->assertJsonPath('role_request.chat_contact', '081234567890')
            ->assertJsonPath('role_request.status', 'pending');

        $this->assertSame(1, RoleRequest::count());
    }

    public function test_permintaan_duplikat_yang_masih_pending_tidak_digandakan(): void
    {
        $this->postJson('/api/role-requests', $this->dataPermintaan())->assertCreated();

        $kedua = $this->postJson('/api/role-requests', $this->dataPermintaan([
            'message' => 'Kirim ulang',
        ]));

        $kedua->assertOk()
            ->assertJsonPath('message', 'Permintaan untuk peran ini sudah terkirim dan sedang menunggu admin.');
        $this->assertSame(1, RoleRequest::count());
    }

    public function test_permintaan_akun_memvalidasi_field_wajib(): void
    {
        $this->postJson('/api/role-requests', [
            'name' => '',
            'email' => 'bukan-email',
            'role' => 'admin',
            'chat_contact' => '',
        ])->assertStatus(422)
            ->assertJsonValidationErrors(['name', 'email', 'role', 'chat_contact']);
    }

    public function test_daftar_dan_ubah_status_permintaan_hanya_untuk_admin(): void
    {
        $permintaan = RoleRequest::create($this->dataPermintaan() + ['status' => 'pending']);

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
            ->assertJsonPath('role_request.status', 'approved');
    }
}

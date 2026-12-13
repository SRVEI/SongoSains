<?php

namespace Tests\Feature;

use App\Models\Progres;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ProgresApiTest extends TestCase
{
    use RefreshDatabase;

    private function buatPengguna(string $email = 'siswa@example.com'): array
    {
        $user = User::create([
            'name' => 'Siswa Uji',
            'email' => $email,
            'password' => Hash::make('rahasia123'),
        ]);
        $token = $user->createToken('uji')->plainTextToken;

        return [$user, $token];
    }

    private function tokenKe(string $user): string
    {
        return User::where('email', $user)->first()->createToken('uji-2')->plainTextToken;
    }

    public function test_progres_butuh_token(): void
    {
        $this->getJson('/api/progres')->assertStatus(401);
    }

    public function test_pengguna_bisa_menyimpan_dan_membaca_progres(): void
    {
        [, $token] = $this->buatPengguna();
        $header = ['Authorization' => "Bearer {$token}"];

        $this->putJson('/api/progres', [
            'materi_key' => 'smp/ipa/sistem-saraf',
            'selesai' => true,
            'skor' => 80,
        ], $header)
            ->assertStatus(200)
            ->assertJsonPath('progres.selesai', true)
            ->assertJsonPath('progres.skor', 80);

        $this->getJson('/api/progres', $header)
            ->assertStatus(200)
            ->assertJsonCount(1, 'progres')
            ->assertJsonPath('progres.0.materi_key', 'smp/ipa/sistem-saraf');
    }

    public function test_progres_materi_sama_diperbarui_tidak_diduplikasi(): void
    {
        [, $token] = $this->buatPengguna();
        $header = ['Authorization' => "Bearer {$token}"];

        $this->putJson('/api/progres', ['materi_key' => 'a/b/c', 'skor' => 50], $header)->assertStatus(200);
        $this->putJson('/api/progres', ['materi_key' => 'a/b/c', 'skor' => 90, 'selesai' => true], $header)->assertStatus(200);

        $this->assertSame(1, Progres::count());
        $this->assertSame(90, Progres::first()->skor);
        $this->assertTrue(Progres::first()->selesai);
    }

    public function test_progres_tiap_pengguna_terpisah(): void
    {
        [$user1, $token1] = $this->buatPengguna('pertama@example.com');
        [$user2, $token2] = $this->buatPengguna('kedua@example.com');

        $this->actingAs($user1)->putJson('/api/progres', ['materi_key' => 'a/b/c', 'selesai' => true]);

        $isiToken2 = $this->actingAs($user2)->getJson('/api/progres')
            ->assertStatus(200)
            ->json('progres');
        $this->assertSame([], $isiToken2);

        $this->assertSame(1, $user1->fresh()->progres()->count());
    }

    public function test_validasi_input_progres_ditolak(): void
    {
        [, $token] = $this->buatPengguna();

        $this->putJson('/api/progres', ['skor' => 200], ['Authorization' => "Bearer {$token}"])
            ->assertStatus(422);
    }
}

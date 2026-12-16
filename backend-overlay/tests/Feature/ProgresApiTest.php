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

    public function test_progres_dibaca_dan_diperbarui_hanya_oleh_pemiliknya(): void
    {
        $pemilik = User::factory()->create(['password' => Hash::make('rahasia123')]);
        $lain = User::factory()->create(['email' => 'lain@example.com']);
        $token = $pemilik->createToken('uji')->plainTextToken;
        $header = ['Authorization' => "Bearer {$token}"];

        $this->putJson('/api/progres', [
            'materi_key' => 'smp/ipa/sel',
            'selesai' => true,
            'skor' => 80,
        ], $header)->assertOk()
            ->assertJsonPath('progres.skor', 80)
            ->assertJsonPath('progres.selesai', true);

        $this->putJson('/api/progres', [
            'materi_key' => 'smp/ipa/sel',
            'skor' => 50,
        ], $header)->assertJsonPath('progres.skor', 80)
            ->assertJsonPath('progres.selesai', true);

        $this->assertSame(1, Progres::count());
        $this->actingAs($lain)->getJson('/api/progres')
            ->assertOk()
            ->assertJsonCount(0, 'progres');

        $this->app->make('auth')->forgetGuards();
        $this->getJson('/api/progres')->assertUnauthorized();
    }
}

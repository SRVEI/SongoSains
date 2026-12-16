<?php

namespace Tests\Feature;

use App\Models\OsnModul;
use Database\Seeders\OsnSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class OsnSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_seeder_menyinkronkan_modul_dan_menghapus_data_lama(): void
    {
        OsnModul::create([
            'jenjang' => 'smp',
            'bidang_slug' => 'ipa',
            'slug' => 'lama',
            'judul' => 'Data lama',
            'isi' => [],
        ]);

        File::shouldReceive('exists')->once()->andReturnTrue();
        File::shouldReceive('get')->once()->andReturn(json_encode([
            'smp' => [
                'ipa' => [[
                    'slug' => 'sel',
                    'judul' => 'Struktur Sel',
                    'ringkas' => 'Ringkasan',
                    'poin' => [['istilah' => 'Nukleus', 'isi' => 'Pusat kendali']],
                ]],
            ],
            'sma' => ['fisika' => [[
                'slug' => 'gerak',
                'judul' => 'Gerak',
            ]]],
        ], JSON_THROW_ON_ERROR));

        $this->seed(OsnSeeder::class);

        $this->assertSame(2, OsnModul::count());
        $this->assertDatabaseHas('osn_moduls', [
            'jenjang' => 'smp',
            'slug' => 'sel',
            'judul' => 'Struktur Sel',
        ]);
        $this->assertDatabaseMissing('osn_moduls', ['slug' => 'lama']);
    }
}

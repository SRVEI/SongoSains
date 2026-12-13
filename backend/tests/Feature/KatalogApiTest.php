<?php

namespace Tests\Feature;

use Database\Seeders\KatalogSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class KatalogApiTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(KatalogSeeder::class);
    }

    public function test_katalog_mengembalikan_semua_jenjang(): void
    {
        $response = $this->getJson('/api/katalog');

        $response->assertOk();
        $response->assertJsonCount(2);
        $response->assertJsonPath('0.jenjang', 'smp');
        $response->assertJsonPath('1.jenjang', 'sma');
    }

    public function test_materi_dan_kuis_terbentuk_sesuai_katalog(): void
    {
        $response = $this->getJson('/api/katalog/smp');

        $response->assertOk();
        $response->assertJsonPath('jenjang', 'smp');
        $response->assertJsonPath('mapel.0.slug', 'ipa');

        // Urutan materi harus sama dengan src/data/catalog.js.
        $this->assertSame(
            ['sel', 'klasifikasi-makhluk-hidup'],
            array_column($response->json('mapel.0.kelas.0.materi'), 'slug')
        );

        $kuis = $response->json('mapel.0.kelas.0.materi.0.kuis');
        $this->assertCount(2, $kuis);
        $this->assertArrayHasKey('tanya', $kuis[0]);
        $this->assertArrayHasKey('pilihan', $kuis[0]);
        $this->assertArrayHasKey('jawaban', $kuis[0]);
    }

    public function test_seeder_idempoten(): void
    {
        $this->seed(KatalogSeeder::class);
        $this->seed(KatalogSeeder::class);

        $this->assertSame(2, \App\Models\Jenjang::count());
        $this->assertSame(12, \App\Models\Materi::count());
        $this->assertSame(12, \App\Models\Materi::whereNotNull('kuis')->count());
    }

    public function test_jenjang_tidak_dikenal_menghasilkan_404(): void
    {
        $this->getJson('/api/katalog/sd')->assertNotFound();
    }
}

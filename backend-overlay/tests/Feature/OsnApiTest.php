<?php

namespace Tests\Feature;

use App\Models\OsnModul;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OsnApiTest extends TestCase
{
    use RefreshDatabase;

    private function buatModul(string $jenjang, string $bidang, string $slug): OsnModul
    {
        return OsnModul::create([
            'jenjang' => $jenjang,
            'bidang_slug' => $bidang,
            'slug' => $slug,
            'judul' => ucfirst($slug),
            'ringkas' => 'Ringkasan '.$slug,
            'isi' => [
                'poin' => [['istilah' => 'Istilah uji', 'isi' => 'Isi uji']],
                'tryout' => [['tanya' => 'Soal?', 'pilihan' => ['A', 'B'], 'jawaban' => 0]],
                'video' => 'kata kunci',
            ],
        ]);
    }

    public function test_osn_dapat_dibaca_per_jenjang_dan_seluruhnya(): void
    {
        $this->buatModul('smp', 'ipa', 'pengukuran');
        $this->buatModul('sma', 'fisika', 'mekanika');

        $this->getJson('/api/osn')
            ->assertOk()
            ->assertJsonPath('smp.ipa.0.slug', 'pengukuran')
            ->assertJsonPath('sma.fisika.0.slug', 'mekanika');

        $this->getJson('/api/osn/smp')
            ->assertOk()
            ->assertJsonPath('ipa.0.poin.0.istilah', 'Istilah uji')
            ->assertJsonMissing(['slug' => 'mekanika']);

        $this->getJson('/api/osn/sd')->assertNotFound();
    }
}

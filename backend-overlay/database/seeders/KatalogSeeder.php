<?php

namespace Database\Seeders;

use App\Models\Jenjang;
use Illuminate\Database\Seeder;

class KatalogSeeder extends Seeder
{
    public function run(): void
    {
        // Format materi: [slug, judul, ringkasan, video_url, model_url]
        // model_url menunjuk file .glb di frontend/public/models
        $data = [
            ['smp', 'SMP', 'Materi sains untuk kelas 7, 8, dan 9.', [
                ['ipa', 'IPA', [
                    ['Kelas 7', 1, [
                        ['sel', 'Struktur Sel', 'Mengenal bagian-bagian sel dan fungsinya.', null, null],
                        ['klasifikasi-makhluk-hidup', 'Klasifikasi Makhluk Hidup', 'Cara mengelompokkan makhluk hidup.', null, null],
                    ]],
                    ['Kelas 8', 2, [
                        ['sistem-pencernaan', 'Sistem Pencernaan', 'Perjalanan makanan di dalam tubuh.', null, '/models/intestine.glb'],
                        ['sistem-peredaran-darah', 'Sistem Peredaran Darah', 'Jantung dan aliran darah.', null, '/models/heart.glb'],
                        ['sistem-ekskresi', 'Sistem Ekskresi', 'Ginjal dan pembuangan zat sisa.', null, '/models/kidneys.glb'],
                        ['indra-penglihatan', 'Indra Penglihatan', 'Struktur mata dan cara kerjanya.', null, '/models/eyeball.glb'],
                    ]],
                    ['Kelas 9', 3, [
                        ['tata-surya', 'Tata Surya', 'Planet dan benda langit di sekitar kita.', null, null],
                    ]],
                ]],
            ]],
            ['sma', 'SMA', 'Materi Fisika, Kimia, dan Biologi untuk kelas 10, 11, dan 12.', [
                ['fisika', 'Fisika', [
                    ['Kelas 10', 1, [['gerak-lurus', 'Gerak Lurus', 'GLB dan GLBB dengan animasi.', null, null]]],
                    ['Kelas 11', 2, [['gelombang', 'Gelombang Mekanik', 'Gelombang transversal dan longitudinal.', null, null]]],
                ]],
                ['kimia', 'Kimia', [
                    ['Kelas 10', 1, [['struktur-atom', 'Struktur Atom', 'Model atom dan konfigurasi elektron.', null, null]]],
                ]],
                ['biologi', 'Biologi', [
                    ['Kelas 11', 2, [['sistem-saraf', 'Sistem Saraf', 'Otak dan pusat kendali tubuh.', null, '/models/brain.glb']]],
                    ['Kelas 12', 3, [['dna', 'DNA dan Sintesis Protein', 'Replikasi, transkripsi, dan translasi.', null, null]]],
                ]],
            ]],
        ];

        foreach ($data as [$kode, $nama, $desc, $mapels]) {
            $j = Jenjang::create(['kode' => $kode, 'nama' => $nama, 'deskripsi' => $desc]);
            foreach ($mapels as [$slug, $mnama, $kelasList]) {
                $m = $j->mapels()->create(['slug' => $slug, 'nama' => $mnama]);
                foreach ($kelasList as [$knama, $urutan, $materis]) {
                    $k = $m->kelas()->create(['nama' => $knama, 'urutan' => $urutan]);
                    foreach ($materis as [$ms, $judul, $ringkasan, $video, $modelUrl]) {
                        $k->materis()->create([
                            'slug' => $ms,
                            'judul' => $judul,
                            'ringkasan' => $ringkasan,
                            'video_url' => $video,
                            'model_url' => $modelUrl,
                        ]);
                    }
                }
            }
        }
    }
}

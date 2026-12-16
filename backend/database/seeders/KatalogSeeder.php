<?php

namespace Database\Seeders;

use App\Models\Jenjang;
use Illuminate\Database\Seeder;

class KatalogSeeder extends Seeder
{
    public function run(): void
    {
        // Format materi: [slug, judul, ringkasan, video_url, model_url, kuis]
        // Format kuis: [pertanyaan, [pilihan...], indeks jawaban]
        // model_url menunjuk file .glb di frontend/public/models
        $data = [
            ['smp', 'SMP', 'Materi sains untuk kelas 7, 8, dan 9.', [
                ['ipa', 'IPA', [
                    ['Kelas 7', 1, [
                        ['sel', 'Struktur Sel', 'Mengenal bagian-bagian sel dan fungsinya.', null, null, [
                            ['Organel yang menjadi pusat pengendali sel adalah...', ['Ribosom', 'Nukleus', 'Mitokondria', 'Vakuola'], 1],
                            ['Organel yang berperan menghasilkan energi adalah...', ['Mitokondria', 'Nukleus', 'Lisosom', 'Dinding sel'], 0],
                        ]],
                        ['klasifikasi-makhluk-hidup', 'Klasifikasi Makhluk Hidup', 'Cara mengelompokkan makhluk hidup.', null, null, [
                            ['Ilmu yang mempelajari pengelompokan makhluk hidup disebut...', ['Taksonomi', 'Ekologi', 'Genetika', 'Anatomi'], 0],
                            ['Makhluk hidup berikut yang selnya eukariotik adalah...', ['Bakteri', 'Arkea', 'Jamur', 'Virus'], 2],
                        ]],
                    ]],
                    ['Kelas 8', 2, [
                        ['sistem-pencernaan', 'Sistem Pencernaan', 'Perjalanan makanan di dalam tubuh.', null, '/models/intestine.glb', [
                            ['Enzim amilase di mulut mengubah amilum menjadi...', ['Protein', 'Maltosa', 'Lemak', 'Vitamin'], 1],
                            ['Penyerapan sari makanan terutama terjadi di...', ['Lambung', 'Usus halus', 'Usus besar', 'Kerongkongan'], 1],
                        ]],
                        ['sistem-peredaran-darah', 'Sistem Peredaran Darah', 'Jantung dan aliran darah.', null, '/models/heart.glb', [
                            ['Pembuluh yang membawa darah dari jantung ke seluruh tubuh adalah...', ['Vena', 'Arteri', 'Kapiler', 'Limfa'], 1],
                            ['Bagian jantung yang memompa darah ke seluruh tubuh adalah...', ['Serambi kanan', 'Serambi kiri', 'Bilik kanan', 'Bilik kiri'], 3],
                        ]],
                        ['sistem-ekskresi', 'Sistem Ekskresi', 'Ginjal dan pembuangan zat sisa.', null, '/models/kidneys.glb', [
                            ['Organ utama yang membuang urea dari darah adalah...', ['Ginjal', 'Hati', 'Kulit', 'Paru-paru'], 0],
                            ['Zat sisa pernapasan yang dikeluarkan paru-paru adalah...', ['Urea', 'Karbon dioksida', 'Asam urat', 'Garam'], 1],
                        ]],
                        ['indra-penglihatan', 'Indra Penglihatan', 'Struktur mata dan cara kerjanya.', null, '/models/eyeball.glb', [
                            ['Bagian mata yang mengatur banyaknya cahaya yang masuk adalah...', ['Retina', 'Iris', 'Kornea', 'Lensa'], 1],
                            ['Lensa mata memfokuskan cahaya tepat pada...', ['Iris', 'Retina', 'Sklera', 'Kornea'], 1],
                        ]],
                    ]],
                    ['Kelas 9', 3, [
                        ['tata-surya', 'Tata Surya', 'Planet dan benda langit di sekitar kita.', null, null, [
                            ['Planet yang paling dekat dengan Matahari adalah...', ['Venus', 'Merkurius', 'Bumi', 'Mars'], 1],
                            ['Benda langit yang mengelilingi planet disebut...', ['Komet', 'Asteroid', 'Satelit', 'Meteor'], 2],
                        ]],
                    ]],
                ]],
            ]],
            ['sma', 'SMA', 'Materi Fisika, Kimia, dan Biologi untuk kelas 10, 11, dan 12.', [
                ['fisika', 'Fisika', [
                    ['Kelas 10', 1, [
                        ['gerak-lurus', 'Gerak Lurus', 'GLB dan GLBB dengan animasi.', null, null, [
                            ['Gerak dengan kecepatan tetap disebut...', ['GLBB', 'GLB', 'Gerak melingkar', 'Gerak parabola'], 1],
                            ['Satuan percepatan dalam SI adalah...', ['m/s', 'm/s²', 'm²/s', 'Newton'], 1],
                        ]],
                    ]],
                    ['Kelas 11', 2, [
                        ['gelombang', 'Gelombang Mekanik', 'Gelombang transversal dan longitudinal.', null, null, [
                            ['Gelombang yang arah getarnya tegak lurus arah rambat disebut...', ['Longitudinal', 'Transversal', 'Elektromagnetik', 'Stasioner'], 1],
                            ['Satuan frekuensi adalah...', ['Hertz', 'Meter', 'Sekon', 'Newton'], 0],
                        ]],
                    ]],
                ]],
                ['kimia', 'Kimia', [
                    ['Kelas 10', 1, [
                        ['struktur-atom', 'Struktur Atom', 'Model atom dan konfigurasi elektron.', null, null, [
                            ['Partikel atom yang bermuatan negatif adalah...', ['Proton', 'Neutron', 'Elektron', 'Nukleon'], 2],
                            ['Nomor atom menunjukkan jumlah...', ['Neutron', 'Proton', 'Nukleon', 'Elektron valensi'], 1],
                        ]],
                    ]],
                ]],
                ['biologi', 'Biologi', [
                    ['Kelas 11', 2, [
                        ['sistem-saraf', 'Sistem Saraf', 'Otak dan pusat kendali tubuh.', null, '/models/brain.glb', [
                            ['Unit terkecil penyusun sistem saraf adalah...', ['Neuron', 'Dendrit', 'Akson', 'Sinapsis'], 0],
                            ['Bagian otak yang mengatur keseimbangan tubuh adalah...', ['Serebrum', 'Serebelum', 'Medula oblongata', 'Hipotalamus'], 1],
                        ]],
                    ]],
                    ['Kelas 12', 3, [
                        ['dna', 'DNA dan Sintesis Protein', 'Replikasi, transkripsi, dan translasi.', null, null, [
                            ['Basa nitrogen yang berpasangan dengan guanin adalah...', ['Adenin', 'Timin', 'Sitosin', 'Urasil'], 2],
                            ['Proses pembentukan mRNA dari DNA disebut...', ['Replikasi', 'Transkripsi', 'Translasi', 'Mutasi'], 1],
                        ]],
                    ]],
                ]],
            ]],
        ];

        foreach ($data as [$kode, $nama, $desc, $mapels]) {
            // updateOrCreate membuat seeder aman dijalankan berulang kali.
            $j = Jenjang::updateOrCreate(
                ['kode' => $kode],
                ['nama' => $nama, 'deskripsi' => $desc]
            );

            foreach ($mapels as [$slug, $mnama, $kelasList]) {
                $m = $j->mapels()->updateOrCreate(['slug' => $slug], ['nama' => $mnama]);

                foreach ($kelasList as [$knama, $urutan, $materis]) {
                    $k = $m->kelas()->updateOrCreate(
                        ['nama' => $knama],
                        ['urutan' => $urutan]
                    );

                    foreach ($materis as [$ms, $judul, $ringkasan, $video, $modelUrl, $kuis]) {
                        $k->materis()->updateOrCreate(
                            ['slug' => $ms],
                            [
                                'judul' => $judul,
                                'ringkasan' => $ringkasan,
                                'video_url' => $video,
                                'model_url' => $modelUrl,
                                'kuis' => array_map(
                                    fn ($q) => ['tanya' => $q[0], 'pilihan' => $q[1], 'jawaban' => $q[2]],
                                    $kuis
                                ),
                            ]
                        );
                    }
                }
            }
        }
    }
}

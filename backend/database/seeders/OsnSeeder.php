<?php

namespace Database\Seeders;

use App\Models\OsnModul;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

// Mengimpor konten silabus OSN dari berkas JSON yang diekspor dari data
// frontend (frontend/scripts/export-osn.mjs → osn-content.json).
// Jalankan ulang ekspor setiap kali konten frontend diperbarui.
class OsnSeeder extends Seeder
{
    public function run(): void
    {
        $sumber = database_path('seeders/osn-content.json');

        if (! File::exists($sumber)) {
            $this->command?->warn('osn-content.json tidak ditemukan — konten OSN dilewati.');

            return;
        }

        $data = json_decode(File::get($sumber), true);

        foreach ($data as $jenjang => $bidangs) {
            foreach ($bidangs as $bidangSlug => $moduls) {
                foreach ($moduls as $modul) {
                    OsnModul::updateOrCreate(
                        [
                            'jenjang' => $jenjang,
                            'bidang_slug' => $bidangSlug,
                            'slug' => $modul['slug'],
                        ],
                        [
                            'judul' => $modul['judul'],
                            'ringkas' => $modul['ringkas'] ?? null,
                            'isi' => collect($modul)->except(['slug', 'judul', 'ringkas'])->all(),
                        ]
                    );
                }
            }
        }
    }
}

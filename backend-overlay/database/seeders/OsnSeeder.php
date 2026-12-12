<?php

namespace Database\Seeders;

use App\Models\OsnModul;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;
use RuntimeException;

class OsnSeeder extends Seeder
{
    public function run(): void
    {
        $sumber = database_path('seeders/osn-content.json');
        if (! File::exists($sumber)) {
            throw new RuntimeException('osn-content.json tidak ditemukan; ekspor konten OSN terlebih dahulu.');
        }

        $data = json_decode(File::get($sumber), true, 512, JSON_THROW_ON_ERROR);
        if (! is_array($data) || ! isset($data['smp'], $data['sma'])) {
            throw new RuntimeException('Struktur osn-content.json tidak valid.');
        }

        $modulsValid = [];
        foreach (['smp', 'sma'] as $jenjang) {
            if (! is_array($data[$jenjang])) {
                throw new RuntimeException("Data OSN jenjang {$jenjang} tidak valid.");
            }

            foreach ($data[$jenjang] as $bidangSlug => $moduls) {
                if (! is_array($moduls)) {
                    throw new RuntimeException("Daftar modul OSN {$jenjang}/{$bidangSlug} tidak valid.");
                }

                foreach ($moduls as $modul) {
                    if (
                        ! is_array($modul) ||
                        ! isset($modul['slug'], $modul['judul']) ||
                        ! is_string($modul['slug']) ||
                        ! is_string($modul['judul'])
                    ) {
                        throw new RuntimeException("Data modul OSN {$jenjang}/{$bidangSlug} tidak valid.");
                    }

                    $modulsValid[] = [
                        'jenjang' => $jenjang,
                        'bidang_slug' => $bidangSlug,
                        'slug' => $modul['slug'],
                        'judul' => $modul['judul'],
                        'ringkas' => $modul['ringkas'] ?? null,
                        'isi' => array_diff_key($modul, array_flip(['slug', 'judul', 'ringkas'])),
                    ];
                }
            }
        }

        if ($modulsValid === []) {
            throw new RuntimeException('osn-content.json tidak berisi modul OSN.');
        }

        DB::transaction(function () use ($modulsValid): void {
            $ids = [];
            foreach ($modulsValid as $modul) {
                $rekaman = OsnModul::updateOrCreate(
                    [
                        'jenjang' => $modul['jenjang'],
                        'bidang_slug' => $modul['bidang_slug'],
                        'slug' => $modul['slug'],
                    ],
                    [
                        'judul' => $modul['judul'],
                        'ringkas' => $modul['ringkas'],
                        'isi' => $modul['isi'],
                    ]
                );
                $ids[] = $rekaman->id;
            }

            OsnModul::whereNotIn('id', $ids)->delete();
        });
    }
}

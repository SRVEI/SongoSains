<?php

namespace App\Http\Controllers;

use App\Models\Jenjang;
use Illuminate\Http\JsonResponse;

class KatalogController extends Controller
{
    // GET /api/katalog  (semua jenjang, bentuknya sama dengan src/data/catalog.js di frontend)
    public function index(): JsonResponse
    {
        return response()->json($this->query()->get()->map(fn ($j) => $this->format($j))->values());
    }

    // GET /api/katalog/{kode}  (smp atau sma)
    public function show(string $kode): JsonResponse
    {
        $jenjang = $this->query()->where('kode', $kode)->firstOrFail();

        return response()->json($this->format($jenjang));
    }

    private function query()
    {
        return Jenjang::with('mapels.kelas.materis')->orderBy('id');
    }

    private function format(Jenjang $j): array
    {
        return [
            'jenjang' => $j->kode,
            'nama' => $j->nama,
            'deskripsi' => $j->deskripsi,
            'mapel' => $j->mapels->map(fn ($m) => [
                'slug' => $m->slug,
                'nama' => $m->nama,
                'kelas' => $m->kelas->map(fn ($k) => [
                    'nama' => $k->nama,
                    'materi' => $k->materis->map(fn ($mt) => [
                        'slug' => $mt->slug,
                        'judul' => $mt->judul,
                        'ringkasan' => $mt->ringkasan,
                        'video' => $mt->video_url,
                        'model3d' => $mt->model_url,
                        'kuis' => $mt->kuis ?? [],
                    ])->values(),
                ])->values(),
            ])->values(),
        ];
    }
}

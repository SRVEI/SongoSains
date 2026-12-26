<?php

namespace App\Http\Controllers;

use App\Models\OsnModul;
use Illuminate\Http\JsonResponse;

// Menayangkan konten silabus OSN dengan bentuk yang sama persis dengan
// src/data/osn-silabus.js di frontend, sehingga frontend bisa memakai
// sumber mana pun (API atau data lokal) tanpa mengubah komponen.
class OsnController extends Controller
{
    // GET /api/osn — seluruh jenjang dan bidang.
    public function index(): JsonResponse
    {
        return response()->json($this->kumpulkan());
    }

    // GET /api/osn/{jenjang} — satu jenjang (smp atau sma).
    public function show(string $jenjang): JsonResponse
    {
        if (! in_array($jenjang, ['smp', 'sma'], true)) {
            abort(404);
        }

        return response()->json($this->kumpulkan($jenjang));
    }

    private function kumpulkan(?string $jenjang = null): array
    {
        $query = OsnModul::orderBy('id');
        if ($jenjang) {
            $query->where('jenjang', $jenjang);
        }

        $hasil = [];
        foreach ($query->get() as $m) {
            $hasil[$m->jenjang][$m->bidang_slug][] = array_merge(
                ['slug' => $m->slug, 'judul' => $m->judul, 'ringkas' => $m->ringkas],
                $m->isi ?? []
            );
        }

        // Kembalikan sebagai objek { smp: {...}, sma: {...} } atau satu jenjang saja.
        return $jenjang ? ($hasil[$jenjang] ?? []) : $hasil;
    }
}

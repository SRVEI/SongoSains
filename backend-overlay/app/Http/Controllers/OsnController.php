<?php

namespace App\Http\Controllers;

use App\Models\OsnModul;
use Illuminate\Http\JsonResponse;

class OsnController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json($this->kumpulkan());
    }

    public function show(string $jenjang): JsonResponse
    {
        return response()->json($this->kumpulkan($jenjang));
    }

    private function kumpulkan(?string $jenjang = null): array
    {
        $query = OsnModul::orderBy('id');
        if ($jenjang !== null) {
            $query->where('jenjang', $jenjang);
        }

        $hasil = [];
        foreach ($query->get() as $modul) {
            $hasil[$modul->jenjang][$modul->bidang_slug][] = array_merge(
                [
                    'slug' => $modul->slug,
                    'judul' => $modul->judul,
                    'ringkas' => $modul->ringkas,
                ],
                $modul->isi ?? []
            );
        }

        return $jenjang === null ? $hasil : ($hasil[$jenjang] ?? []);
    }
}

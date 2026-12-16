<?php

namespace App\Http\Controllers;

use App\Models\Progres;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgresController extends Controller
{
    // GET /api/progres — semua progres milik pengguna yang sedang masuk.
    public function index(Request $request): JsonResponse
    {
        $progres = Progres::where('user_id', $request->user()->id)->get();

        return response()->json([
            'progres' => $progres->map(fn (Progres $p) => $this->bentuk($p)),
        ]);
    }

    // PUT /api/progres — simpan progres untuk satu materi (upsert).
    // Body: { materi_key, selesai?, skor?, data? }
    public function simpan(Request $request): JsonResponse
    {
        $data = $request->validate([
            'materi_key' => ['required', 'string', 'max:255'],
            'selesai' => ['sometimes', 'boolean'],
            'skor' => ['nullable', 'integer', 'min:0', 'max:100'],
            'data' => ['nullable', 'array'],
        ]);

        $progres = Progres::updateOrCreate(
            [
                'user_id' => $request->user()->id,
                'materi_key' => $data['materi_key'],
            ],
            [
                'selesai' => $data['selesai'] ?? false,
                'skor' => $data['skor'] ?? null,
                'data' => $data['data'] ?? null,
            ]
        );

        return response()->json(['progres' => $this->bentuk($progres)]);
    }

    private function bentuk(Progres $p): array
    {
        return [
            'materi_key' => $p->materi_key,
            'selesai' => $p->selesai,
            'skor' => $p->skor,
            'data' => $p->data,
        ];
    }
}

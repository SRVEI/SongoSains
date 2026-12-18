<?php

namespace App\Http\Controllers;

use App\Models\Progres;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgresController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $progres = Progres::where('user_id', $request->user()->id)->get();

        return response()->json([
            'progres' => $progres->map(fn (Progres $item) => $this->bentuk($item)),
        ]);
    }

    public function simpan(Request $request): JsonResponse
    {
        $data = $request->validate([
            'materi_key' => ['required', 'string', 'max:255'],
            'selesai' => ['sometimes', 'boolean'],
            'skor' => ['sometimes', 'nullable', 'integer', 'min:0', 'max:100'],
            'data' => ['sometimes', 'nullable', 'array', 'max:100'],
        ]);

        $progres = Progres::firstOrNew([
            'user_id' => $request->user()->id,
            'materi_key' => $data['materi_key'],
        ]);

        if (! $progres->exists) {
            $progres->selesai = false;
        }

        if (array_key_exists('selesai', $data)) {
            $progres->selesai = $data['selesai'];
        }
        if (array_key_exists('skor', $data)) {
            $progres->skor = $data['skor'] === null
                ? null
                : max($progres->skor ?? 0, $data['skor']);
        }
        if (array_key_exists('data', $data)) {
            $progres->data = $data['data'];
        }

        $progres->save();

        return response()->json(['progres' => $this->bentuk($progres)]);
    }

    private function bentuk(Progres $progres): array
    {
        return [
            'materi_key' => $progres->materi_key,
            'selesai' => $progres->selesai,
            'skor' => $progres->skor,
            'data' => $progres->data,
        ];
    }
}

<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ClientErrorController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
            'stack' => ['nullable', 'string', 'max:5000'],
            'url' => ['nullable', 'string', 'max:500'],
            'line' => ['nullable', 'integer', 'min:0'],
            'column' => ['nullable', 'integer', 'min:0'],
        ]);

        Log::error('client_error', [
            'message' => $this->bersihkan($data['message']),
            'stack' => isset($data['stack']) ? $this->bersihkan($data['stack']) : null,
            'url' => isset($data['url']) ? $this->bersihkan($data['url']) : null,
            'line' => $data['line'] ?? null,
            'column' => $data['column'] ?? null,
            'user_agent' => $this->bersihkan(substr((string) $request->userAgent(), 0, 255)),
            'ip' => $request->ip(),
        ]);

        return response()->json(['message' => 'Laporan error diterima.'], 202);
    }

    // Endpoint ini tanpa login: buang karakter kontrol (termasuk baris baru)
    // agar penyerang tidak bisa menyisipkan baris log palsu (log injection).
    private function bersihkan(string $teks): string
    {
        return preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $teks) ?? '';
    }
}

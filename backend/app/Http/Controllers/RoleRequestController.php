<?php

namespace App\Http\Controllers;

use App\Models\RoleRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RoleRequestController extends Controller
{
    // POST /api/role-requests — pengguna meminta akun dengan peran tertentu
    // ke admin dan mencantumkan kontak chat yang bisa dihubungi.
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'role' => ['required', 'string', 'in:student,teacher'],
            'chat_contact' => ['required', 'string', 'max:255'],
            'message' => ['nullable', 'string', 'max:1000'],
        ]);

        $existing = RoleRequest::where('email', $data['email'])
            ->where('role', $data['role'])
            ->where('status', 'pending')
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'Permintaan untuk peran ini sudah terkirim dan sedang menunggu admin.',
                'role_request' => $existing,
            ]);
        }

        $roleRequest = RoleRequest::create([
            ...$data,
            'status' => 'pending',
        ]);

        return response()->json([
            'message' => 'Permintaan akun terkirim. Admin akan menghubungi kamu lewat kontak chat.',
            'role_request' => $roleRequest,
        ], 201);
    }

    // GET /api/role-requests — daftar permintaan untuk admin.
    public function index(Request $request): JsonResponse
    {
        $this->pastikanAdmin($request);

        $query = RoleRequest::query()->latest();
        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        return response()->json(['role_requests' => $query->get()]);
    }

    // PATCH /api/role-requests/{roleRequest} — admin memperbarui status.
    public function update(Request $request, RoleRequest $roleRequest): JsonResponse
    {
        $this->pastikanAdmin($request);

        $data = $request->validate([
            'status' => ['required', 'string', 'in:pending,approved,rejected'],
        ]);

        $roleRequest->update(['status' => $data['status']]);

        return response()->json(['role_request' => $roleRequest->fresh()]);
    }

    private function pastikanAdmin(Request $request): void
    {
        if ($request->user()?->role !== 'admin') {
            abort(403, 'Hanya admin yang dapat mengelola permintaan peran.');
        }
    }
}

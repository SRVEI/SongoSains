<?php

namespace App\Http\Controllers;

use App\Models\RoleRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RoleRequestController extends Controller
{
    // POST /api/role-requests — pengguna meminta peran Siswa/Guru ke admin
    // dan mencantumkan kontak chat yang bisa dihubungi.
    public function store(Request $request): JsonResponse
    {
        // Hanya pemilik akun yang sedang masuk yang boleh mengajukan peran;
        // email/nama diambil dari token agar tidak bisa memalsukan akun lain.
        $user = $request->user();
        if (! $user) {
            abort(401, 'Masuk terlebih dahulu untuk mengajukan peran.');
        }

        $data = $request->validate([
            'role' => ['required', 'string', 'in:student,teacher'],
            'school_name' => ['required', 'string', 'max:255'],
            'school_npsn' => ['nullable', 'string', 'max:20', 'required_if:role,teacher'],
            'chat_contact' => ['required', 'string', 'max:255'],
            'message' => ['nullable', 'string', 'max:1000'],
        ], [
            'school_npsn.required_if' => 'NPSN sekolah wajib diisi untuk peran Guru.',
        ]);

        $schoolNpsn = $data['role'] === 'teacher' ? $data['school_npsn'] : null;

        $existing = RoleRequest::where('email', $user->email)
            ->where('role', $data['role'])
            ->where('status', 'pending')
            ->first();

        if ($existing) {
            $existing->update([
                'name' => $user->name,
                'school_name' => $data['school_name'],
                'school_npsn' => $schoolNpsn,
                'chat_contact' => $data['chat_contact'],
                'message' => $data['message'] ?? null,
            ]);

            $user->update([
                'school_name' => $data['school_name'],
                'school_npsn' => $schoolNpsn,
                'role_status' => 'pending',
            ]);

            return response()->json([
                'message' => 'Permintaan untuk peran ini sudah terkirim dan sedang menunggu admin.',
                'role_request' => $existing->fresh(),
            ]);
        }

        $roleRequest = DB::transaction(function () use ($data, $user, $schoolNpsn) {
            $requestBaru = RoleRequest::create([
                'name' => $user->name,
                'email' => $user->email,
                'role' => $data['role'],
                'school_name' => $data['school_name'],
                'school_npsn' => $schoolNpsn,
                'chat_contact' => $data['chat_contact'],
                'message' => $data['message'] ?? null,
                'status' => 'pending',
            ]);

            $user->update([
                'school_name' => $data['school_name'],
                'school_npsn' => $schoolNpsn,
                'role_status' => 'pending',
            ]);

            return $requestBaru;
        });

        return response()->json([
            'message' => 'Permintaan peran terkirim. Admin akan menghubungi kamu lewat kontak chat.',
            'role_request' => $roleRequest,
        ], 201);
    }

    // GET /api/role-requests — daftar permintaan untuk admin.
    public function index(Request $request): JsonResponse
    {
        $this->pastikanAdmin($request);

        $data = $request->validate([
            'status' => ['sometimes', 'nullable', 'string', 'in:pending,approved,rejected'],
        ]);

        $query = RoleRequest::query()->latest();
        if (! empty($data['status'])) {
            $query->where('status', $data['status']);
        }

        return response()->json(['role_requests' => $query->get()]);
    }

    // PATCH /api/role-requests/{roleRequest} — admin memperbarui status.
    // Persetujuan langsung menerapkan peran dan data sekolah ke akun terkait.
    public function update(Request $request, RoleRequest $roleRequest): JsonResponse
    {
        $this->pastikanAdmin($request);

        $data = $request->validate([
            'status' => ['required', 'string', 'in:pending,approved,rejected'],
        ]);

        $user = DB::transaction(function () use ($roleRequest, $data) {
            $roleRequest->update(['status' => $data['status']]);

            $user = User::where('email', $roleRequest->email)->first();
            if (! $user) {
                return null;
            }

            $perubahan = match ($data['status']) {
                'approved' => [
                    'role' => $roleRequest->role,
                    'school_name' => $roleRequest->school_name,
                    'school_npsn' => $roleRequest->role === 'teacher'
                        ? $roleRequest->school_npsn
                        : null,
                    'role_status' => 'active',
                ],
                'rejected' => ['role_status' => 'rejected'],
                default => ['role_status' => 'pending'],
            };

            $user->update($perubahan);

            return $user->fresh();
        });

        return response()->json([
            'role_request' => $roleRequest->fresh(),
            'user' => $user,
        ]);
    }

    private function pastikanAdmin(Request $request): void
    {
        if ($request->user()?->role !== 'admin') {
            abort(403, 'Hanya admin yang dapat mengelola permintaan peran.');
        }
    }
}

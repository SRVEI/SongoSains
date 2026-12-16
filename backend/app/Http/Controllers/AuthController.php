<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // POST /api/register
    public function register(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'role' => ['nullable', 'string', 'in:student,teacher'],
            'device_name' => ['nullable', 'string', 'max:255'],
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'role' => $data['role'] ?? 'student',
        ]);

        $token = $user->createToken($data['device_name'] ?? 'web')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token], 201);
    }

    // POST /api/login
    public function login(Request $request): JsonResponse
    {
        $data = $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
            'role' => ['nullable', 'string', 'in:student,teacher'],
            'device_name' => ['nullable', 'string', 'max:255'],
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => 'Email atau kata sandi salah.',
            ]);
        }

        // Akun yang dinonaktifkan tidak boleh masuk, meski kredensial benar.
        if (! $user->aktif) {
            throw ValidationException::withMessages([
                'email' => 'Akun ini dinonaktifkan. Hubungi pengelola situs.',
            ]);
        }

        // Jika peran dipilih di formulir masuk, pastikan sesuai dengan akun.
        if (isset($data['role']) && $data['role'] !== $user->role) {
            $label = $user->role === 'teacher' ? 'Guru' : 'Siswa';
            throw ValidationException::withMessages([
                'role' => "Akun ini terdaftar sebagai {$label}. Pilih peran yang sesuai.",
            ]);
        }

        $token = $user->createToken($data['device_name'] ?? 'web')->plainTextToken;

        return response()->json(['user' => $user, 'token' => $token]);
    }

    // GET /api/me
    public function me(Request $request): JsonResponse
    {
        return response()->json(['user' => $request->user()]);
    }

    // POST /api/logout
    public function logout(Request $request): JsonResponse
    {
        $token = $request->user()->currentAccessToken();

        if ($token) {
            $token->delete();
        }

        return response()->json(['message' => 'Berhasil keluar.']);
    }
}

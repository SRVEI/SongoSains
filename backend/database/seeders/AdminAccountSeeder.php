<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

// Membuat/menyegarkan akun administrator dari environment. Email dan kata
// sandi sengaja tidak ditulis di repositori publik.
class AdminAccountSeeder extends Seeder
{
    public function run(): void
    {
        $password = env('ADMIN_ACCOUNT_PASSWORD');
        $emails = array_values(array_filter(array_map(
            'trim',
            explode(',', (string) env('ADMIN_ACCOUNT_EMAILS', ''))
        )));

        if (! is_string($password) || $password === '' || $emails === []) {
            $this->command?->warn(
                'ADMIN_ACCOUNT_PASSWORD atau ADMIN_ACCOUNT_EMAILS belum diisi. Seeder akun administrator dilewati.'
            );

            return;
        }

        foreach ($emails as $email) {
            $nama = ucwords(str_replace(['.', '_', '-'], ' ', strstr($email, '@', true)));

            $user = User::updateOrCreate(
                ['email' => $email],
                [
                    'name' => $nama,
                    'password' => Hash::make($password),
                    'role' => 'admin',
                    'role_status' => 'active',
                    'aktif' => true,
                ]
            );

            // Ganti kata sandi berarti semua token lama akun admin harus dicabut.
            $user->tokens()->delete();

            $this->command?->info("Akun administrator siap: {$email}");
        }
    }
}

<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

// Membuat/menyegarkan dua akun administrator bawaan. Kata sandi dibaca dari
// environment agar tidak disimpan di dalam repositori publik.
class AdminAccountSeeder extends Seeder
{
    public function run(): void
    {
        $password = env('ADMIN_ACCOUNT_PASSWORD');

        if (! is_string($password) || $password === '') {
            $this->command?->warn(
                'ADMIN_ACCOUNT_PASSWORD belum diisi. Seeder akun administrator dilewati.'
            );

            return;
        }

        $akun = [
            'bagas.saujana@gmail.com' => 'Bagas Saujana',
            'kymoura09@gmail.com' => 'Kymoura09',
        ];

        foreach ($akun as $email => $nama) {
            User::updateOrCreate(
                ['email' => $email],
                [
                    'name' => $nama,
                    'password' => Hash::make($password),
                    'role' => 'admin',
                    'role_status' => 'active',
                    'aktif' => true,
                ]
            );

            $this->command?->info("Akun administrator siap: {$email}");
        }
    }
}

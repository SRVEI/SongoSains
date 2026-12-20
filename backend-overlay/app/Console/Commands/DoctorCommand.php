<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Throwable;

/**
 * Diagnostik konfigurasi dan keamanan. Hanya membaca, tidak mengubah apa pun,
 * dan tidak pernah mencetak nilai rahasia (hanya status).
 *
 * Kode keluar: 0 = semua baik, 1 = ada yang gagal, 2 = hanya peringatan (--strict).
 */
class DoctorCommand extends Command
{
    protected $signature = 'songosains:doctor
        {--json : Keluarkan hasil sebagai JSON}
        {--strict : Peringatan juga dianggap gagal (kode keluar 2)}';

    protected $description = 'Periksa konfigurasi, database, dan pengaturan keamanan aplikasi';

    public function handle(): int
    {
        $hasil = [];
        $tambah = function (string $nama, string $status, string $detail) use (&$hasil): void {
            $hasil[] = ['check' => $nama, 'status' => $status, 'detail' => $detail];
        };

        $produksi = app()->environment('production');

        $tambah('APP_KEY', filled(config('app.key')) ? 'ok' : 'fail',
            filled(config('app.key')) ? 'Terisi.' : 'Kosong. Jalankan: php artisan key:generate');

        if (config('app.debug')) {
            $tambah('APP_DEBUG', $produksi ? 'fail' : 'warn',
                $produksi ? 'Aktif di production; stack trace bisa bocor ke pengguna.' : 'Aktif (aman hanya untuk pengembangan).');
        } else {
            $tambah('APP_DEBUG', 'ok', 'Nonaktif.');
        }

        $level = strtolower((string) config('logging.channels.'.config('logging.default').'.level', 'debug'));
        $tambah('LOG_LEVEL', ($produksi && $level === 'debug') ? 'warn' : 'ok',
            ($produksi && $level === 'debug') ? 'Level debug di production memperbesar risiko data sensitif di log.' : "Level: {$level}.");

        $origins = (array) config('cors.allowed_origins', []);
        if (in_array('*', $origins, true)) {
            $tambah('CORS_ALLOWED_ORIGINS', $produksi ? 'fail' : 'warn', 'Memakai wildcard (*).');
        } elseif ($origins === []) {
            $tambah('CORS_ALLOWED_ORIGINS', 'warn', 'Kosong; frontend di domain lain tidak akan bisa mengubah data.');
        } else {
            $tambah('CORS_ALLOWED_ORIGINS', 'ok', count($origins).' origin terdaftar.');
        }

        $this->periksaDatabase($tambah);

        foreach (['storage', 'bootstrap/cache'] as $folder) {
            $path = base_path($folder);
            $tambah("Tulis {$folder}", is_writable($path) ? 'ok' : 'fail',
                is_writable($path) ? 'Dapat ditulis.' : 'Tidak dapat ditulis oleh proses ini.');
        }

        $this->periksaAdmin($tambah);

        $gagal = count(array_filter($hasil, fn ($r) => $r['status'] === 'fail'));
        $peringatan = count(array_filter($hasil, fn ($r) => $r['status'] === 'warn'));
        $kode = $gagal > 0 ? 1 : (($peringatan > 0 && $this->option('strict')) ? 2 : 0);

        if ($this->option('json')) {
            $this->line(json_encode([
                'ok' => $kode === 0,
                'exit_code' => $kode,
                'failed' => $gagal,
                'warnings' => $peringatan,
                'checks' => $hasil,
            ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));

            return $kode;
        }

        $ikon = ['ok' => 'OK  ', 'warn' => 'WARN', 'fail' => 'FAIL'];
        foreach ($hasil as $r) {
            $this->line(sprintf('[%s] %-22s %s', $ikon[$r['status']], $r['check'], $r['detail']));
        }
        $this->newLine();
        $this->line("Ringkasan: {$gagal} gagal, {$peringatan} peringatan.");

        return $kode;
    }

    private function periksaDatabase(callable $tambah): void
    {
        try {
            DB::select('select 1');
        } catch (Throwable) {
            $tambah('Database', 'fail', 'Tidak dapat terhubung. Periksa DB_* di .env dan pastikan server database berjalan.');

            return;
        }
        $tambah('Database', 'ok', 'Terhubung.');

        try {
            $migrator = app('migrator');
            $repo = $migrator->getRepository();
            if (! $repo->repositoryExists()) {
                $tambah('Migrasi', 'fail', 'Belum dijalankan. Jalankan: php artisan migrate');

                return;
            }
            $berkas = array_keys($migrator->getMigrationFiles(
                array_merge($migrator->paths(), [database_path('migrations')])
            ));
            $tertunda = array_diff($berkas, $repo->getRan());
            $tambah('Migrasi', $tertunda === [] ? 'ok' : 'fail',
                $tertunda === [] ? 'Semua sudah dijalankan.' : count($tertunda).' migrasi tertunda. Jalankan: php artisan migrate');
        } catch (Throwable) {
            $tambah('Migrasi', 'fail', 'Status migrasi tidak dapat dibaca.');
        }
    }

    private function periksaAdmin(callable $tambah): void
    {
        try {
            $ada = User::where('role', 'admin')->where('aktif', true)->exists();
            $tambah('Akun admin', $ada ? 'ok' : 'warn',
                $ada ? 'Ada admin aktif.' : 'Belum ada admin aktif. Jalankan: php artisan db:seed --class=AdminAccountSeeder');
        } catch (Throwable) {
            $tambah('Akun admin', 'warn', 'Tidak dapat diperiksa (tabel pengguna belum siap).');
        }
    }
}

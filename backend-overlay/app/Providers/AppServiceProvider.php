<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Login dibatasi per kombinasi email + IP agar tebakan kata sandi satu
        // akun tidak lolos hanya dengan berganti-ganti alamat, dan satu IP
        // tidak bisa menguji banyak akun tanpa batas.
        RateLimiter::for('login', function (Request $request) {
            $email = Str::lower((string) $request->input('email'));

            return [
                Limit::perMinute(5)->by('login-email|'.$email.'|'.$request->ip()),
                Limit::perMinute(30)->by('login-ip|'.$request->ip()),
            ];
        });
    }
}

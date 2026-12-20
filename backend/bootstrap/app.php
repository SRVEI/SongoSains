<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Header keamanan untuk semua respons; pemeriksaan Origin untuk API
        // yang mengubah data (fail-closed bila Origin tidak ada di daftar CORS).
        $middleware->append(\App\Http\Middleware\SecurityHeaders::class);
        $middleware->api(append: [\App\Http\Middleware\EnsureAllowedOrigin::class]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();

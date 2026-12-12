<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\KatalogController;
use Illuminate\Support\Facades\Route;

// Katalog (dipakai frontend saat backend aktif)
Route::get('/katalog', [KatalogController::class, 'index']);
Route::get('/katalog/{kode}', [KatalogController::class, 'show'])->whereIn('kode', ['smp', 'sma']);

// Autentikasi token (Laravel Sanctum)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

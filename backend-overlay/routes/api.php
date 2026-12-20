<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ClientErrorController;
use App\Http\Controllers\HealthController;
use App\Http\Controllers\KatalogController;
use App\Http\Controllers\OsnController;
use App\Http\Controllers\ProgresController;
use App\Http\Controllers\RoleRequestController;
use App\Http\Middleware\EnsureAccountIsActive;
use Illuminate\Support\Facades\Route;

// Pemeriksaan kesehatan untuk monitoring dan deploy (tanpa data sensitif).
Route::get('/health', [HealthController::class, 'index'])->middleware('throttle:60,1');

// Laporan error dari browser; dibatasi ketat karena tidak memerlukan login.
Route::post('/client-errors', [ClientErrorController::class, 'store'])->middleware('throttle:20,1');

// Katalog (dipakai frontend saat backend aktif)
Route::get('/katalog', [KatalogController::class, 'index']);
Route::get('/katalog/{kode}', [KatalogController::class, 'show'])->whereIn('kode', ['smp', 'sma']);

// Konten silabus OSN
Route::get('/osn', [OsnController::class, 'index']);
Route::get('/osn/{jenjang}', [OsnController::class, 'show'])->whereIn('jenjang', ['smp', 'sma']);

// Autentikasi token (Laravel Sanctum), dibatasi agar tidak bisa brute force.
Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:5,1');
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:login');

Route::middleware(['auth:sanctum', EnsureAccountIsActive::class, 'throttle:120,1'])->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/progres', [ProgresController::class, 'index']);
    Route::put('/progres', [ProgresController::class, 'simpan']);

    // Permintaan peran hanya untuk akun yang sedang masuk; email diambil dari token.
    Route::post('/role-requests', [RoleRequestController::class, 'store'])->middleware('throttle:10,1');
    Route::get('/role-requests', [RoleRequestController::class, 'index']);
    Route::patch('/role-requests/{roleRequest}', [RoleRequestController::class, 'update']);
});

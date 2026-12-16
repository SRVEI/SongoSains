<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\KatalogController;
use App\Http\Controllers\OsnController;
use App\Http\Controllers\ProgresController;
use App\Http\Controllers\RoleRequestController;
use Illuminate\Support\Facades\Route;

// Katalog (dipakai frontend saat backend aktif)
Route::get('/katalog', [KatalogController::class, 'index']);
Route::get('/katalog/{kode}', [KatalogController::class, 'show'])->whereIn('kode', ['smp', 'sma']);

// Konten silabus OSN
Route::get('/osn', [OsnController::class, 'index']);
Route::get('/osn/{jenjang}', [OsnController::class, 'show'])->whereIn('jenjang', ['smp', 'sma']);

// Autentikasi token (Laravel Sanctum)
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Permintaan akun dengan peran tertentu (mis. guru) ke admin lewat kontak chat.
Route::post('/role-requests', [RoleRequestController::class, 'store']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/progres', [ProgresController::class, 'index']);
    Route::put('/progres', [ProgresController::class, 'simpan']);

    Route::get('/role-requests', [RoleRequestController::class, 'index']);
    Route::patch('/role-requests/{roleRequest}', [RoleRequestController::class, 'update']);
});

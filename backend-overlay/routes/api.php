<?php

use App\Http\Controllers\KatalogController;
use Illuminate\Support\Facades\Route;

Route::get('/katalog', [KatalogController::class, 'index']);
Route::get('/katalog/{kode}', [KatalogController::class, 'show'])->whereIn('kode', ['smp', 'sma']);

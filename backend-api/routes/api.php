<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PendaftaranController;
use App\Http\Controllers\Api\ProgramStudiController;
use Illuminate\Support\Facades\Route;

// 1. Rute Publik (Autentikasi & Portal Pengumuman PMB)
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

Route::get('/program-studis', [ProgramStudiController::class, 'index']);
Route::get('/pendaftarans', [PendaftaranController::class, 'index']);
Route::get('/pendaftarans/{id}', [PendaftaranController::class, 'show']);

// 2. Rute Terautentikasi (Semua Pengguna dengan Token Sanctum Valid)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

// 3. Rute Administrasi Khusus Panitia PMB (Wajib Token Sanctum & Role Admin)
Route::middleware(['auth:sanctum', 'role:admin'])->group(function () {
    Route::get('/admin/pendaftarans', [PendaftaranController::class, 'adminIndex']);
    Route::get('/admin/pendaftarans/stats', [PendaftaranController::class, 'stats']);
    Route::get('/admin/pendaftarans/{id}', [PendaftaranController::class, 'adminShow']);

    Route::post('/pendaftarans', [PendaftaranController::class, 'store']);
    Route::match(['put', 'patch', 'post'], '/pendaftarans/{id}', [PendaftaranController::class, 'update']);
    Route::delete('/pendaftarans/{id}', [PendaftaranController::class, 'destroy']);
});

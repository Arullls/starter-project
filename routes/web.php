<?php

use Illuminate\Support\Facades\Route;

// Semua URL (termasuk dashboard, profil, dll) akan lari ke sini
Route::get('/{any}', function () {
    return view('hybrid'); // Pastikan 'hybrid.blade.php' adalah file induk Vue lo
})->where('any', '.*');

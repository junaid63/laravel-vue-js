<?php

use App\Http\Controllers\ServiceController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('services/by-slug/{slug}', [ServiceController::class, 'showBySlug']);
Route::apiResource('services', ServiceController::class);

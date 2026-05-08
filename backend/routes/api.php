<?php

use App\Http\Controllers\Api\TareaController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Endpoints REST para la gestión de tareas. Todas las rutas se publican
| bajo el prefijo /api (configurado en bootstrap/app.php).
|
*/

Route::get('/health', fn () => response()->json([
    'status'  => 'ok',
    'service' => 'gestor-tareas-api',
    'time'    => now()->toIso8601String(),
]));

Route::apiResource('tareas', TareaController::class);

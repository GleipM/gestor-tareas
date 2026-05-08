<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'name'    => config('app.name'),
        'message' => 'API de Gestor de Tareas. Endpoints disponibles bajo /api',
        'docs'    => [
            'GET    /api/health',
            'GET    /api/tareas',
            'POST   /api/tareas',
            'GET    /api/tareas/{id}',
            'PUT    /api/tareas/{id}',
            'DELETE /api/tareas/{id}',
        ],
    ]);
});

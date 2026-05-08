<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTareaRequest;
use App\Http\Requests\UpdateTareaRequest;
use App\Http\Resources\TareaResource;
use App\Models\Tarea;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class TareaController extends Controller
{
    /**
     * GET /api/tareas
     * Listar todas las tareas (más recientes primero).
     */
    public function index(): AnonymousResourceCollection
    {
        $tareas = Tarea::orderBy('created_at', 'desc')->get();

        return TareaResource::collection($tareas);
    }

    /**
     * POST /api/tareas
     * Crear una nueva tarea.
     */
    public function store(StoreTareaRequest $request): JsonResponse
    {
        $tarea = Tarea::create($request->validated());

        return (new TareaResource($tarea))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * GET /api/tareas/{tarea}
     * Mostrar una tarea.
     */
    public function show(Tarea $tarea): TareaResource
    {
        return new TareaResource($tarea);
    }

    /**
     * PUT/PATCH /api/tareas/{tarea}
     * Actualizar una tarea existente.
     */
    public function update(UpdateTareaRequest $request, Tarea $tarea): TareaResource
    {
        $tarea->update($request->validated());

        return new TareaResource($tarea->fresh());
    }

    /**
     * DELETE /api/tareas/{tarea}
     * Eliminar una tarea.
     */
    public function destroy(Tarea $tarea): JsonResponse
    {
        $tarea->delete();

        return response()->json(null, 204);
    }
}

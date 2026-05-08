<?php

namespace Tests\Feature;

use App\Models\Tarea;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TareaApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_lista_tareas_vacia(): void
    {
        $this->getJson('/api/tareas')
            ->assertOk()
            ->assertJson(['data' => []]);
    }

    public function test_crear_tarea_valida(): void
    {
        $payload = [
            'titulo'      => 'Tarea de prueba',
            'descripcion' => 'descripción de prueba',
            'prioridad'   => 'alta',
            'estado'      => 'pendiente',
        ];

        $this->postJson('/api/tareas', $payload)
            ->assertCreated()
            ->assertJsonPath('data.titulo', 'Tarea de prueba');

        $this->assertDatabaseCount('tareas', 1);
    }

    public function test_crear_tarea_invalida_devuelve_422(): void
    {
        $this->postJson('/api/tareas', [
            'titulo'    => 'ab',          // muy corto
            'prioridad' => 'urgente',     // valor inválido
            'estado'    => 'pendiente',
        ])->assertStatus(422);
    }

    public function test_actualizar_tarea(): void
    {
        $tarea = Tarea::factory()->create(['titulo' => 'Original']);

        $this->putJson("/api/tareas/{$tarea->id}", [
            'titulo'    => 'Actualizado',
            'prioridad' => 'baja',
            'estado'    => 'completada',
        ])->assertOk()
            ->assertJsonPath('data.titulo', 'Actualizado');
    }

    public function test_eliminar_tarea(): void
    {
        $tarea = Tarea::factory()->create();

        $this->deleteJson("/api/tareas/{$tarea->id}")
            ->assertNoContent();

        $this->assertDatabaseMissing('tareas', ['id' => $tarea->id]);
    }
}

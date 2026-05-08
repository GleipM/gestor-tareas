<?php

namespace Database\Seeders;

use App\Models\Tarea;
use Illuminate\Database\Seeder;

class TareaSeeder extends Seeder
{
    public function run(): void
    {
        $tareas = [
            [
                'titulo'       => 'Configurar entorno de desarrollo',
                'descripcion'  => 'Instalar PHP 8.2, Composer, MySQL y Node.js en el equipo.',
                'prioridad'    => 'alta',
                'estado'       => 'completada',
                'fecha_limite' => now()->subDays(2),
            ],
            [
                'titulo'       => 'Diseñar el modelo de base de datos',
                'descripcion'  => 'Definir tablas, relaciones e índices para el módulo de tareas.',
                'prioridad'    => 'alta',
                'estado'       => 'en_progreso',
                'fecha_limite' => now()->addDays(3),
            ],
            [
                'titulo'       => 'Implementar endpoints CRUD',
                'descripcion'  => 'GET, POST, PUT y DELETE de tareas con validaciones.',
                'prioridad'    => 'media',
                'estado'       => 'pendiente',
                'fecha_limite' => now()->addDays(7),
            ],
            [
                'titulo'       => 'Conectar el frontend con la API',
                'descripcion'  => 'Reemplazar LocalStorage por llamadas fetch al backend Laravel.',
                'prioridad'    => 'media',
                'estado'       => 'pendiente',
                'fecha_limite' => now()->addDays(10),
            ],
            [
                'titulo'       => 'Escribir documentación del proyecto',
                'descripcion'  => 'README con instrucciones de instalación, ejecución y capturas.',
                'prioridad'    => 'baja',
                'estado'       => 'pendiente',
                'fecha_limite' => null,
            ],
        ];

        foreach ($tareas as $t) {
            Tarea::create($t);
        }
    }
}

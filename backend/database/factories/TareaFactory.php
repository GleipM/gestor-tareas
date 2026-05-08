<?php

namespace Database\Factories;

use App\Models\Tarea;
use Illuminate\Database\Eloquent\Factories\Factory;

class TareaFactory extends Factory
{
    protected $model = Tarea::class;

    public function definition(): array
    {
        return [
            'titulo'       => $this->faker->sentence(4),
            'descripcion'  => $this->faker->paragraph(),
            'prioridad'    => $this->faker->randomElement(Tarea::PRIORIDADES),
            'estado'       => $this->faker->randomElement(Tarea::ESTADOS),
            'fecha_limite' => $this->faker->optional()->dateTimeBetween('now', '+30 days'),
        ];
    }
}

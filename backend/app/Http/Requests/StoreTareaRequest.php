<?php

namespace App\Http\Requests;

use App\Models\Tarea;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreTareaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'titulo'       => ['required', 'string', 'min:3', 'max:150'],
            'descripcion'  => ['nullable', 'string', 'max:500'],
            'prioridad'    => ['required', Rule::in(Tarea::PRIORIDADES)],
            'estado'       => ['required', Rule::in(Tarea::ESTADOS)],
            'fecha_limite' => ['nullable', 'date'],
        ];
    }

    public function messages(): array
    {
        return [
            'titulo.required' => 'El título es obligatorio.',
            'titulo.min'      => 'El título debe tener al menos 3 caracteres.',
            'prioridad.in'    => 'La prioridad debe ser baja, media o alta.',
            'estado.in'       => 'El estado debe ser pendiente, en_progreso o completada.',
        ];
    }
}

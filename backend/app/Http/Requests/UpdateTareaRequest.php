<?php

namespace App\Http\Requests;

use App\Models\Tarea;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateTareaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'titulo'       => ['sometimes', 'required', 'string', 'min:3', 'max:150'],
            'descripcion'  => ['nullable', 'string', 'max:500'],
            'prioridad'    => ['sometimes', 'required', Rule::in(Tarea::PRIORIDADES)],
            'estado'       => ['sometimes', 'required', Rule::in(Tarea::ESTADOS)],
            'fecha_limite' => ['nullable', 'date'],
        ];
    }
}

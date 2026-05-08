<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class TareaResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id'           => $this->id,
            'titulo'       => $this->titulo,
            'descripcion'  => $this->descripcion,
            'prioridad'    => $this->prioridad,
            'estado'       => $this->estado,
            'fecha_limite' => optional($this->fecha_limite)->toIso8601String(),
            'created_at'   => optional($this->created_at)->toIso8601String(),
            'updated_at'   => optional($this->updated_at)->toIso8601String(),
        ];
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Experiencia extends Model
{
    protected $fillable = [
        'perfil_id',
        'cargo',
        'empresa',
        'fecha_inicio',
        'fecha_termino',
        'descripcion'
    ];

    public function perfil()
    {
        return $this->belongsTo(Perfil::class);
    }
}

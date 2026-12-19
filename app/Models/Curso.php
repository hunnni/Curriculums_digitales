<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Curso extends Model
{
    protected $fillable = [
    'perfil_id',
    'nombre',
    'anio',
    'semestre'
    ];

    public function perfil()
    {
        return $this->belongsTo(Perfil::class);
    }
}

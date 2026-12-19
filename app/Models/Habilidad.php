<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Habilidad extends Model
{
    protected $table = 'habilidades';
    
    protected $fillable = [
        'perfil_id',
        'nombre',
        'nivel',
        'descripcion'
    ];

    public function perfil()
    {
        return $this->belongsTo(Perfil::class);
    }
}
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Proyecto extends Model
{
    protected $fillable = [
        'perfil_id',
        'nombre',
        'descripcion',
        'tecnologias',
        'url_repositorio',
        'url_demo'
    ];

    public function perfil()
    {
        return $this->belongsTo(Perfil::class);
    }
}
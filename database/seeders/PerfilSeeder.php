<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Perfil;
use Illuminate\Support\Facades\Hash;

class PerfilSeeder extends Seeder
{
    public function run(): void
    {
        $integrantes = [
            [
                'nombre' => 'Ricardo Torrijos',
                'email' => 'ricardo@curriculums.test',
            ],
            [
                'nombre' => 'Constanza Espinoza',
                'email' => 'constanza@curriculums.test',
            ],
            [
                'nombre' => 'Fernanda Trigo',
                'email' => 'fernanda@curriculums.test',
            ],
        ];

        foreach ($integrantes as $integrante) {

            $usuario = User::firstOrCreate(
                ['email' => $integrante['email']],
                [
                    'name' => $integrante['nombre'],
                    'password' => Hash::make('12345678'),
                ]
            );

            Perfil::firstOrCreate(
                ['user_id' => $usuario->id],
                [
                    'nombre_completo' => $integrante['nombre'],
                ]
            );
        }
    }
}
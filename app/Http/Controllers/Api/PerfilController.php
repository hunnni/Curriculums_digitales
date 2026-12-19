<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Perfil;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\JsonResponse;

class PerfilController extends Controller
{
    // Consultar todos los perfiles
    public function index(): JsonResponse
    {
        $perfiles = Perfil::with([
            'cursos',
            'habilidades',
            'experiencias',
            'proyectos'
        ])->get();

        return response()->json([
            'success' => true,
            'data' => $perfiles
        ]);
    }

    // Consultar un perfil específico
    public function show($id): JsonResponse
    {
        $perfil = Perfil::with([
            'cursos',
            'habilidades',
            'experiencias',
            'proyectos'
        ])->find($id);

        if (!$perfil) {
            return response()->json([
                'success' => false,
                'message' => 'Perfil no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $perfil
        ]);
    }

    // Actualizar un perfil
    public function update(Request $request, $id)
    {
        $perfil = Perfil::find($id);

        if (!$perfil) {
            return response()->json([
                'success' => false,
                'message' => 'Perfil no encontrado'
            ], 404);
        }

        $usuario = Auth::guard('api')->user();

        if ($perfil->user_id !== $usuario->id) {
            return response()->json([
                'success' => false,
                'message' => 'No tienes permiso para editar este perfil'
            ], 403);
        }

        $datos = $request->validate([
            'nombre_completo' => 'sometimes|string|max:255',
            'fotografia' => 'sometimes|nullable|string',
            'presentacion' => 'sometimes|nullable|string',
            'formacion_academica' => 'sometimes|nullable|string'
        ]);

        $perfil->update($datos);

        return response()->json([
            'success' => true,
            'message' => 'Perfil actualizado correctamente',
            'data' => $perfil
        ]);
    }
}
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Experiencia;
use App\Models\Perfil;
use Illuminate\Support\Facades\Auth;

class ExperienciaController extends Controller
{
   // Consultar las experiencias de un perfil
public function index($perfilId)
{
    $perfil = Perfil::find($perfilId);

    if (!$perfil) {
        return response()->json([
            'success' => false,
            'message' => 'Perfil no encontrado'
        ], 404);
    }

    $experiencias = Experiencia::where('perfil_id', $perfilId)->get();

    return response()->json([
        'success' => true,
        'data' => $experiencias
    ]);
}
// Agregar una experiencia laboral
public function store(Request $request, $perfilId)
{
    $perfil = Perfil::find($perfilId);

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
            'message' => 'No tienes permiso para agregar experiencias a este perfil'
        ], 403);
    }

    $datos = $request->validate([
        'cargo' => 'required|string|max:255',
        'empresa' => 'required|string|max:255',
        'fecha_inicio' => 'required|date',
        'fecha_termino' => 'nullable|date|after_or_equal:fecha_inicio',
        'descripcion' => 'nullable|string'
    ]);

    $datos['perfil_id'] = $perfil->id;

    $experiencia = Experiencia::create($datos);

    return response()->json([
        'success' => true,
        'message' => 'Experiencia agregada correctamente',
        'data' => $experiencia
    ], 201);
}
// Actualizar una experiencia laboral
public function update(Request $request, $id)
{
    $experiencia = Experiencia::find($id);

    if (!$experiencia) {
        return response()->json([
            'success' => false,
            'message' => 'Experiencia no encontrada'
        ], 404);
    }

    $perfil = Perfil::find($experiencia->perfil_id);

    $usuario = Auth::guard('api')->user();

    if ($perfil->user_id !== $usuario->id) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para editar esta experiencia'
        ], 403);
    }

    $datos = $request->validate([
        'cargo' => 'sometimes|required|string|max:255',
        'empresa' => 'sometimes|required|string|max:255',
        'fecha_inicio' => 'sometimes|required|date',
        'fecha_termino' => 'sometimes|nullable|date|after_or_equal:fecha_inicio',
        'descripcion' => 'sometimes|nullable|string'
    ]);

    $experiencia->update($datos);

    return response()->json([
        'success' => true,
        'message' => 'Experiencia actualizada correctamente',
        'data' => $experiencia
    ]);
}
// Eliminar una experiencia laboral
public function destroy($id)
{
    $experiencia = Experiencia::find($id);

    if (!$experiencia) {
        return response()->json([
            'success' => false,
            'message' => 'Experiencia no encontrada'
        ], 404);
    }

    $perfil = Perfil::find($experiencia->perfil_id);

    $usuario = Auth::guard('api')->user();

    if ($perfil->user_id !== $usuario->id) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para eliminar esta experiencia'
        ], 403);
    }

    $experiencia->delete();

    return response()->json([
        'success' => true,
        'message' => 'Experiencia eliminada correctamente'
    ]);
}
}

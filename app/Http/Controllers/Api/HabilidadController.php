<?php

namespace App\Http\Controllers\Api;

use App\Models\Habilidad;
use App\Models\Perfil;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class HabilidadController extends Controller
{
    // Mostrar las habilidades de un perfil
public function index($perfilId)
{
    $perfil = Perfil::find($perfilId);

    if (!$perfil) {
        return response()->json([
            'success' => false,
            'message' => 'Perfil no encontrado'
        ], 404);
    }

    $habilidades = Habilidad::where('perfil_id', $perfilId)->get();

    return response()->json([
        'success' => true,
        'data' => $habilidades
    ]);
}
// Agregar una habilidad al perfil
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
            'message' => 'No tienes permiso para agregar habilidades a este perfil'
        ], 403);
    }

    $datos = $request->validate([
        'nombre' => 'required|string|max:255',
        'nivel' => 'nullable|string|max:100',
        'descripcion' => 'nullable|string'
    ]);

    $datos['perfil_id'] = $perfil->id;

    $habilidad = Habilidad::create($datos);

    return response()->json([
        'success' => true,
        'message' => 'Habilidad agregada correctamente',
        'data' => $habilidad
    ], 201);
}
// Actualizar una habilidad
public function update(Request $request, $id)
{
    $habilidad = Habilidad::find($id);

    if (!$habilidad) {
        return response()->json([
            'success' => false,
            'message' => 'Habilidad no encontrada'
        ], 404);
    }

    $perfil = Perfil::find($habilidad->perfil_id);

    $usuario = Auth::guard('api')->user();

    if ($perfil->user_id !== $usuario->id) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para editar esta habilidad'
        ], 403);
    }

    $datos = $request->validate([
        'nombre' => 'sometimes|required|string|max:255',
        'nivel' => 'sometimes|nullable|string|max:100',
        'descripcion' => 'sometimes|nullable|string'
    ]);

    $habilidad->update($datos);

    return response()->json([
        'success' => true,
        'message' => 'Habilidad actualizada correctamente',
        'data' => $habilidad
    ]);
}
// Eliminar una habilidad
public function destroy($id)
{
    $habilidad = Habilidad::find($id);

    if (!$habilidad) {
        return response()->json([
            'success' => false,
            'message' => 'Habilidad no encontrada'
        ], 404);
    }

    $perfil = Perfil::find($habilidad->perfil_id);

    $usuario = Auth::guard('api')->user();

    if ($perfil->user_id !== $usuario->id) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para eliminar esta habilidad'
        ], 403);
    }

    $habilidad->delete();

    return response()->json([
        'success' => true,
        'message' => 'Habilidad eliminada correctamente'
    ]);
}
}

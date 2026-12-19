<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Curso;
use App\Models\Perfil;
use Illuminate\Support\Facades\Auth;

class CursoController extends Controller
{
    // Mostrar los cursos de un perfil
public function index($perfilId)
{
    $perfil = Perfil::find($perfilId);

    if (!$perfil) {
        return response()->json([
            'success' => false,
            'message' => 'Perfil no encontrado'
        ], 404);
    }

    $cursos = Curso::where('perfil_id', $perfilId)->get();

    return response()->json([
        'success' => true,
        'data' => $cursos
    ]);
}
// Agregar un curso al perfil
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
            'message' => 'No tienes permiso para agregar cursos a este perfil'
        ], 403);
    }

   $datos = $request->validate([
    'nombre' => 'required|string|max:255',
    'anio' => 'required|integer|min:2000|max:2100',
    'semestre' => 'required|in:Primero,Segundo'
    ]);
    
    $datos['perfil_id'] = $perfil->id;

    $curso = Curso::create($datos);

    return response()->json([
        'success' => true,
        'message' => 'Curso agregado correctamente',
        'data' => $curso
    ], 201);
}
// Actualizar un curso
public function update(Request $request, $id)
{
    $curso = Curso::find($id);

    if (!$curso) {
        return response()->json([
            'success' => false,
            'message' => 'Curso no encontrado'
        ], 404);
    }

    $perfil = Perfil::find($curso->perfil_id);

    $usuario = Auth::guard('api')->user();

    if ($perfil->user_id !== $usuario->id) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para editar este curso'
        ], 403);
    }

    $datos = $request->validate([
    'nombre' => 'required|string|max:255',
    'anio' => 'required|integer|min:2000|max:2100',
    'semestre' => 'required|in:Primero,Segundo'
    ]);

    $curso->update($datos);

    return response()->json([
        'success' => true,
        'message' => 'Curso actualizado correctamente',
        'data' => $curso
    ]);
}
// Eliminar un curso
public function destroy($id)
{
    $curso = Curso::find($id);

    if (!$curso) {
        return response()->json([
            'success' => false,
            'message' => 'Curso no encontrado'
        ], 404);
    }

    $perfil = Perfil::find($curso->perfil_id);

    $usuario = Auth::guard('api')->user();

    if ($perfil->user_id !== $usuario->id) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para eliminar este curso'
        ], 403);
    }

    $curso->delete();

    return response()->json([
        'success' => true,
        'message' => 'Curso eliminado correctamente'
    ]);
}
}

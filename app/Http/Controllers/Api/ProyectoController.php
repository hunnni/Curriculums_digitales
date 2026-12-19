<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Proyecto;
use App\Models\Perfil;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProyectoController extends Controller
{
    // Consultar los proyectos de un perfil
public function index($perfilId)
{
    $perfil = Perfil::find($perfilId);

    if (!$perfil) {
        return response()->json([
            'success' => false,
            'message' => 'Perfil no encontrado'
        ], 404);
    }

    $proyectos = Proyecto::where('perfil_id', $perfilId)->get();

    return response()->json([
        'success' => true,
        'data' => $proyectos
    ]);
}
// Agregar un proyecto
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
            'message' => 'No tienes permiso para agregar proyectos a este perfil'
        ], 403);
    }

    $datos = $request->validate([
        'nombre' => 'required|string|max:255',
        'descripcion' => 'required|string',
        'tecnologias' => 'nullable|string|max:255',
        'url_repositorio' => 'nullable|url|max:255',
        'url_demo' => 'nullable|url|max:255'
    ]);

    $datos['perfil_id'] = $perfil->id;

    $proyecto = Proyecto::create($datos);

    return response()->json([
        'success' => true,
        'message' => 'Proyecto agregado correctamente',
        'data' => $proyecto
    ], 201);
}
// Actualizar un proyecto
public function update(Request $request, $id)
{
    $proyecto = Proyecto::find($id);

    if (!$proyecto) {
        return response()->json([
            'success' => false,
            'message' => 'Proyecto no encontrado'
        ], 404);
    }

    $perfil = Perfil::find($proyecto->perfil_id);

    $usuario = Auth::guard('api')->user();

    if ($perfil->user_id !== $usuario->id) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para editar este proyecto'
        ], 403);
    }

    $datos = $request->validate([
        'nombre' => 'sometimes|required|string|max:255',
        'descripcion' => 'sometimes|required|string',
        'tecnologias' => 'sometimes|nullable|string|max:255',
        'url_repositorio' => 'sometimes|nullable|url|max:255',
        'url_demo' => 'sometimes|nullable|url|max:255'
    ]);

    $proyecto->update($datos);

    return response()->json([
        'success' => true,
        'message' => 'Proyecto actualizado correctamente',
        'data' => $proyecto
    ]);
}
// Eliminar un proyecto
public function destroy($id)
{
    $proyecto = Proyecto::find($id);

    if (!$proyecto) {
        return response()->json([
            'success' => false,
            'message' => 'Proyecto no encontrado'
        ], 404);
    }

    $perfil = Perfil::find($proyecto->perfil_id);

    $usuario = Auth::guard('api')->user();

    if ($perfil->user_id !== $usuario->id) {
        return response()->json([
            'success' => false,
            'message' => 'No tienes permiso para eliminar este proyecto'
        ], 403);
    }

    $proyecto->delete();

    return response()->json([
        'success' => true,
        'message' => 'Proyecto eliminado correctamente'
    ]);
}
}

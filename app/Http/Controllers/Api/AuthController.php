<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    // Iniciar sesión
    public function login(Request $request)
    {
        $credenciales = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string'
        ]);

        if (!$token = Auth::guard('api')->attempt($credenciales)) {
            return response()->json([
                'success' => false,
                'message' => 'Correo o contraseña incorrectos'
            ], 401);
        }

        return response()->json([
            'success' => true,
            'message' => 'Inicio de sesión exitoso',
            'token' => $token,
            'token_type' => 'bearer'
        ]);
    }
    // Cerrar sesión
 public function logout()
{
    Auth::guard('api')->logout();

    return response()->json([
        'success' => true,
        'message' => 'Sesión cerrada correctamente'
    ]);
}    
        // Obtener información del usuario autenticado
    public function me()
{
    $usuario = Auth::guard('api')->user();

    return response()->json([
        'success' => true,
        'data' => $usuario
    ]);
}

}

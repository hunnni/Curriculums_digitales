<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\PerfilController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CursoController;
use App\Http\Controllers\Api\HabilidadController;
use App\Http\Controllers\Api\ExperienciaController;
use App\Http\Controllers\Api\ProyectoController;

Route::get('/perfiles', [PerfilController::class, 'index']);
Route::get('/perfiles/{id}', [PerfilController::class, 'show']);

Route::put('/perfiles/{id}', [PerfilController::class, 'update'])
    ->middleware('auth:api');

Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])
    ->middleware('auth:api');
Route::get('/me', [AuthController::class, 'me'])
    ->middleware('auth:api');
    // Rutas públicas de cursos
Route::get('/perfiles/{perfilId}/cursos', [CursoController::class, 'index']);

// Rutas protegidas de cursos
Route::post('/perfiles/{perfilId}/cursos', [CursoController::class, 'store'])
    ->middleware('auth:api');

Route::put('/cursos/{id}', [CursoController::class, 'update'])
    ->middleware('auth:api');

Route::delete('/cursos/{id}', [CursoController::class, 'destroy'])
    ->middleware('auth:api');

// Rutas públicas de habilidades
Route::get('/perfiles/{perfilId}/habilidades', [HabilidadController::class, 'index']);

// Rutas protegidas de habilidades
Route::post('/perfiles/{perfilId}/habilidades', [HabilidadController::class, 'store'])
    ->middleware('auth:api');

Route::put('/habilidades/{id}', [HabilidadController::class, 'update'])
    ->middleware('auth:api');

Route::delete('/habilidades/{id}', [HabilidadController::class, 'destroy'])
    ->middleware('auth:api');  

// Rutas públicas de experiencias
Route::get('/perfiles/{perfilId}/experiencias', [ExperienciaController::class, 'index']);

// Rutas protegidas de experiencias
Route::post('/perfiles/{perfilId}/experiencias', [ExperienciaController::class, 'store'])
    ->middleware('auth:api');

Route::put('/experiencias/{id}', [ExperienciaController::class, 'update'])
    ->middleware('auth:api');

Route::delete('/experiencias/{id}', [ExperienciaController::class, 'destroy'])
    ->middleware('auth:api');

 // Rutas públicas de proyectos
Route::get('/perfiles/{perfilId}/proyectos', [ProyectoController::class, 'index']);

// Rutas protegidas de proyectos
Route::post('/perfiles/{perfilId}/proyectos', [ProyectoController::class, 'store'])
    ->middleware('auth:api');

Route::put('/proyectos/{id}', [ProyectoController::class, 'update'])
    ->middleware('auth:api');

Route::delete('/proyectos/{id}', [ProyectoController::class, 'destroy'])
    ->middleware('auth:api');   
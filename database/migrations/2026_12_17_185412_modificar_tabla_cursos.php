<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('cursos', function (Blueprint $table) {
            $table->dropColumn([
                'institucion',
                'fecha_aprobacion',
                'descripcion'
            ]);

            $table->year('anio')->after('nombre');
            $table->enum('semestre', ['Primero', 'Segundo'])->after('anio');
        });
    }

    public function down(): void
    {
        Schema::table('cursos', function (Blueprint $table) {
            $table->string('institucion')->nullable();
            $table->date('fecha_aprobacion')->nullable();
            $table->text('descripcion')->nullable();

            $table->dropColumn(['anio', 'semestre']);
        });
    }
};
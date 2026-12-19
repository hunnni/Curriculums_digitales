<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    
public function up(): void
{
    Schema::create('proyectos', function (Blueprint $table) {
        $table->id();

        $table->foreignId('perfil_id')
              ->constrained('perfiles')
              ->cascadeOnDelete();

        $table->string('nombre');
        $table->text('descripcion');
        $table->string('tecnologias')->nullable();
        $table->string('url_repositorio')->nullable();
        $table->string('url_demo')->nullable();

        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('proyectos');
    }
};

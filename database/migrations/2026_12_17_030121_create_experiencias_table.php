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
    Schema::create('experiencias', function (Blueprint $table) {
        $table->id();

        $table->foreignId('perfil_id')
              ->constrained('perfiles')
              ->cascadeOnDelete();

        $table->string('cargo');
        $table->string('empresa');
        $table->date('fecha_inicio');
        $table->date('fecha_termino')->nullable();
        $table->text('descripcion')->nullable();

        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('experiencias');
    }
};

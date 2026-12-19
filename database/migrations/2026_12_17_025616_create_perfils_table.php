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
    Schema::create('perfiles', function (Blueprint $table) {
        $table->id();

        $table->foreignId('user_id')
              ->unique()
              ->constrained('users')
              ->cascadeOnDelete();

        $table->string('nombre_completo');
        $table->string('fotografia')->nullable();
        $table->text('presentacion')->nullable();
        $table->string('formacion_academica')->nullable();

        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('perfils');
    }
};

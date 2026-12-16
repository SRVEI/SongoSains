<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Progres belajar per akun: satu baris untuk satu materi.
// Data lengkapnya JSON agar mudah dikirim/diterima frontend apa adanya.
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('progres', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('materi_key'); // "smp/ipa/sistem-saraf" dst.
            $table->boolean('selesai')->default(false);
            $table->unsignedTinyInteger('skor')->nullable(); // skor kuis terbaik 0-100
            $table->json('data')->nullable(); // data tambahan (mini games, kartu, dst.)
            $table->timestamps();

            $table->unique(['user_id', 'materi_key']);
            $table->index('materi_key');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('progres');
    }
};

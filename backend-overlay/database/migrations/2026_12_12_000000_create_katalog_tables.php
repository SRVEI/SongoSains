<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('jenjangs', function (Blueprint $t) {
            $t->id();
            $t->enum('kode', ['smp', 'sma'])->unique();
            $t->string('nama');
            $t->text('deskripsi')->nullable();
            $t->timestamps();
        });

        Schema::create('mapels', function (Blueprint $t) {
            $t->id();
            $t->foreignId('jenjang_id')->constrained('jenjangs')->cascadeOnDelete();
            $t->string('slug');
            $t->string('nama');
            $t->timestamps();
            $t->unique(['jenjang_id', 'slug']);
        });

        Schema::create('kelas', function (Blueprint $t) {
            $t->id();
            $t->foreignId('mapel_id')->constrained('mapels')->cascadeOnDelete();
            $t->string('nama');
            $t->unsignedTinyInteger('urutan')->default(0);
            $t->timestamps();
        });

        Schema::create('materis', function (Blueprint $t) {
            $t->id();
            $t->foreignId('kelas_id')->constrained('kelas')->cascadeOnDelete();
            $t->string('slug');
            $t->string('judul');
            $t->text('ringkasan')->nullable();
            $t->string('video_url')->nullable();
            $t->string('model_url')->nullable();
            $t->timestamps();
            $t->unique(['kelas_id', 'slug']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('materis');
        Schema::dropIfExists('kelas');
        Schema::dropIfExists('mapels');
        Schema::dropIfExists('jenjangs');
    }
};

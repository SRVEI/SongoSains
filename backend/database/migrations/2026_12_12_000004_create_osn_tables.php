<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Konten silabus OSN per jenjang dan bidang. Isi modul (poin, rumus,
// tryout, video, preset AR/3D) disimpan sebagai JSON agar bentuknya sama
// persis dengan data frontend di src/data/osn-silabus.js.
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('osn_moduls', function (Blueprint $t) {
            $t->id();
            $t->enum('jenjang', ['smp', 'sma']);
            $t->string('bidang_slug'); // matematika, ipa, fisika, dst.
            $t->string('slug');
            $t->string('judul');
            $t->text('ringkas')->nullable();
            $t->json('isi'); // poin, rumus, tryout, video, ar, model3d
            $t->timestamps();

            $t->unique(['jenjang', 'bidang_slug', 'slug']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('osn_moduls');
    }
};

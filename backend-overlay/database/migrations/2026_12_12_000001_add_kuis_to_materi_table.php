<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Kolom kuis ditambahkan lewat migrasi terpisah agar database yang sudah
// menjalankan migrasi katalog sebelumnya tetap mendapat kolom ini.
return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasColumn('materis', 'kuis')) {
            Schema::table('materis', function (Blueprint $table) {
                $table->json('kuis')->nullable()->after('model_url');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('materis', 'kuis')) {
            Schema::table('materis', function (Blueprint $table) {
                $table->dropColumn('kuis');
            });
        }
    }
};

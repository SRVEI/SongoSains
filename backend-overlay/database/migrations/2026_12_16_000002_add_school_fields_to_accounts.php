<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Profil sekolah dan status peran akun. Akun baru dari pendaftaran publik
// berstatus pending sampai admin memberikan peran lewat kontak chat.
// Permintaan peran juga menyimpan data sekolah agar admin bisa memverifikasi.
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('school_name')->nullable()->after('role');
            $table->string('school_npsn', 20)->nullable()->after('school_name');
            $table->string('role_status', 20)->default('active')->after('school_npsn');
        });

        Schema::table('role_requests', function (Blueprint $table) {
            $table->string('school_name')->nullable()->after('role');
            $table->string('school_npsn', 20)->nullable()->after('school_name');
        });
    }

    public function down(): void
    {
        Schema::table('role_requests', function (Blueprint $table) {
            $table->dropColumn(['school_name', 'school_npsn']);
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['school_name', 'school_npsn', 'role_status']);
        });
    }
};

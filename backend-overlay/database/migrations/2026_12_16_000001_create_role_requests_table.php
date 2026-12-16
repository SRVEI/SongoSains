<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Permintaan akun dengan peran tertentu (mis. guru) yang diajukan pengguna
// ke admin beserta kontak chat agar admin dapat menghubungi pemohon.
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('role_requests', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('role', 20)->default('teacher');
            $table->string('chat_contact');
            $table->text('message')->nullable();
            $table->string('status', 20)->default('pending');
            $table->timestamps();

            $table->index(['email', 'role', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('role_requests');
    }
};

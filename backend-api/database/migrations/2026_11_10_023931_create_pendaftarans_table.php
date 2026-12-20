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
        Schema::create('pendaftarans', function (Blueprint $table) {
            $table->id('pendaftaran_id');
            $table->string('nomor_pendaftaran', 30)->unique();
            $table->string('nama_lengkap', 150);
            $table->string('nik', 16);
            $table->string('asal_sekolah', 150);
            $table->decimal('nilai_rapor', 5, 2);
            $table->string('status', 30)->default('Menunggu');
            $table->string('foto')->nullable();

            // Foreign Key One-to-Many ke program_studis
            $table->foreignId('prodi_id')
                  ->constrained('program_studis', 'prodi_id')
                  ->onDelete('cascade');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pendaftarans');
    }
};

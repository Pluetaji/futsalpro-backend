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
        Schema::create('courts', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100)->comment('Nama lapangan, contoh: Lapangan 1');
            $table->string('type', 50)->default('Sintetis')->comment('Jenis permukaan: Sintetis, Vinyl, dll');
            $table->text('description')->nullable()->comment('Deskripsi opsional lapangan');
            $table->decimal('price_per_hour', 10, 2)->comment('Harga sewa per jam dalam Rupiah');
            $table->enum('status', ['active', 'maintenance', 'inactive'])->default('active')->comment('Status ketersediaan lapangan');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('courts');
    }
};

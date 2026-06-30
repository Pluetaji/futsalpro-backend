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
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name', 150)->comment('Nama produk, contoh: Air Mineral, Shin Guard');
            $table->string('category', 100)->nullable()->comment('Kategori produk, contoh: Minuman, Perlengkapan');
            $table->decimal('price', 10, 2)->comment('Harga satuan produk dalam Rupiah');
            $table->unsignedInteger('stock')->default(0)->comment('Jumlah stok tersedia');
            $table->boolean('is_available')->default(true)->comment('Status ketersediaan: true = tersedia');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};

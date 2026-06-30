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
        Schema::create('transaction_details', function (Blueprint $table) {
            $table->id();
            $table->foreignId('reservation_id')->constrained('reservations')->cascadeOnDelete()->comment('FK ke reservations');
            $table->foreignId('product_id')->constrained('products')->comment('FK ke products');

            $table->unsignedInteger('quantity')->comment('Jumlah item yang dibeli');
            $table->decimal('unit_price', 10, 2)->comment('Snapshot harga satuan produk saat transaksi terjadi');
            $table->decimal('subtotal', 10, 2)->comment('quantity × unit_price');

            $table->timestamp('created_at')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaction_details');
    }
};

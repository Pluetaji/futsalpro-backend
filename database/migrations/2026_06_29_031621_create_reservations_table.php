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
        Schema::create('reservations', function (Blueprint $table) {
            $table->id();
            $table->string('invoice_number', 30)->unique()->comment('Nomor invoice unik, contoh: INV-00123');

            // Customer - nullable untuk mendukung guest/walk-in booking
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete()->comment('FK ke users, nullable untuk tamu/walk-in');
            $table->string('customer_name', 100)->nullable()->comment('Nama pelanggan untuk transaksi tamu/walk-in');
            $table->string('customer_phone', 20)->nullable()->comment('No. HP/WA pelanggan untuk transaksi tamu/walk-in');

            // Lapangan yang dipesan
            $table->foreignId('court_id')->constrained('courts')->comment('FK ke courts');
            $table->date('booking_date')->comment('Tanggal reservasi main');
            $table->tinyInteger('total_slots')->unsigned()->comment('Jumlah slot/jam yang dipesan');

            // Rincian biaya
            $table->decimal('subtotal_court', 10, 2)->default(0)->comment('Total biaya lapangan saja');
            $table->decimal('subtotal_products', 10, 2)->default(0)->comment('Total biaya produk tambahan');
            $table->decimal('grand_total', 10, 2)->comment('Total keseluruhan yang harus dibayar');

            // Fitur DP (Down Payment) - Revisi dari AdminOperation UI
            $table->decimal('down_payment', 10, 2)->nullable()->comment('Nominal DP yang dibayarkan, nullable jika full payment');
            $table->string('payment_proof')->nullable()->comment('Path file bukti transfer/struk, nullable');

            // Pembayaran & Status
            $table->enum('payment_method', ['qris', 'bank_transfer', 'ewallet', 'cash', 'unpaid'])->default('unpaid')->comment('Metode pembayaran yang dipilih');
            $table->enum('payment_status', ['pending', 'dp_paid', 'paid', 'failed', 'expired', 'refunded'])->default('pending')->comment('Status pembayaran');
            $table->enum('booking_status', ['pending', 'confirmed', 'cancelled', 'completed'])->default('pending')->comment('Status keseluruhan booking');

            $table->text('notes')->nullable()->comment('Catatan tambahan dari admin atau customer');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};

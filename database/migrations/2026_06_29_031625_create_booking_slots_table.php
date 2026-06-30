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
        Schema::create('booking_slots', function (Blueprint $table) {
            $table->id();
            $table->foreignId('reservation_id')->constrained('reservations')->cascadeOnDelete()->comment('FK ke reservations');

            // Denormalisasi court_id & booking_date untuk performa query ketersediaan
            $table->foreignId('court_id')->constrained('courts')->comment('FK ke courts (denormalisasi untuk query cepat)');
            $table->date('booking_date')->comment('Tanggal slot berlaku');

            $table->time('start_time')->comment('Waktu mulai slot, contoh: 17:00:00');
            $table->time('end_time')->comment('Waktu selesai slot, contoh: 18:00:00');
            $table->decimal('price_snapshot', 10, 2)->comment('Snapshot harga per slot saat booking terjadi');

            $table->timestamp('created_at')->useCurrent();

            // Unique constraint untuk mencegah double-booking pada level database
            $table->unique(['court_id', 'booking_date', 'start_time'], 'unique_court_slot');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('booking_slots');
    }
};

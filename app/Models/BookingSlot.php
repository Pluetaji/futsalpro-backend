<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BookingSlot extends Model
{
    use HasFactory;

    // Tabel ini hanya punya created_at (tidak ada updated_at)
    public $timestamps = false;

    protected $fillable = [
        'reservation_id',
        'court_id',
        'booking_date',
        'start_time',
        'end_time',
        'price_snapshot',
    ];

    protected $casts = [
        'booking_date'   => 'date',
        'price_snapshot' => 'decimal:2',
        'created_at'     => 'datetime',
    ];

    // ─── Relationships ────────────────────────────────────────────

    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    public function court(): BelongsTo
    {
        return $this->belongsTo(Court::class);
    }
}

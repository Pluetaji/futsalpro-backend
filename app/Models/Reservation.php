<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'invoice_number',
        // Customer
        'user_id',
        'customer_name',
        'customer_phone',
        // Booking Info
        'court_id',
        'booking_date',
        'total_slots',
        // Financials
        'subtotal_court',
        'subtotal_products',
        'grand_total',
        // Down Payment
        'down_payment',
        'payment_proof',
        // Status
        'payment_method',
        'payment_status',
        'booking_status',
        'notes',
    ];

    protected $casts = [
        'booking_date'       => 'date',
        'subtotal_court'     => 'decimal:2',
        'subtotal_products'  => 'decimal:2',
        'grand_total'        => 'decimal:2',
        'down_payment'       => 'decimal:2',
    ];

    // ─── Relationships ────────────────────────────────────────────

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function court(): BelongsTo
    {
        return $this->belongsTo(Court::class);
    }

    public function bookingSlots(): HasMany
    {
        return $this->hasMany(BookingSlot::class);
    }

    public function transactionDetails(): HasMany
    {
        return $this->hasMany(TransactionDetail::class);
    }

    // ─── Accessors ────────────────────────────────────────────────

    /**
     * Menghitung sisa tagihan setelah DP.
     */
    public function getRemainingPaymentAttribute(): float
    {
        return (float) $this->grand_total - (float) ($this->down_payment ?? 0);
    }
}

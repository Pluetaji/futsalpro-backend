<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TransactionDetail extends Model
{
    use HasFactory;

    // Tabel ini hanya punya created_at (tidak ada updated_at)
    public $timestamps = false;

    protected $fillable = [
        'reservation_id',
        'product_id',
        'quantity',
        'unit_price',
        'subtotal',
    ];

    protected $casts = [
        'unit_price'  => 'decimal:2',
        'subtotal'    => 'decimal:2',
        'created_at'  => 'datetime',
    ];

    // ─── Relationships ────────────────────────────────────────────

    public function reservation(): BelongsTo
    {
        return $this->belongsTo(Reservation::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}

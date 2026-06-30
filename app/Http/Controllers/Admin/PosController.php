<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\Reservation;
use App\Models\TransactionDetail;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PosController extends Controller
{
    /**
     * Ambil produk yang tersedia untuk ditampilkan di layar POS kasir.
     * GET /api/v1/admin/pos/products
     */
    public function getProducts(): JsonResponse
    {
        $products = Product::where('is_available', true)
            ->orderBy('category')
            ->orderBy('name')
            ->get(['id', 'name', 'category', 'price', 'stock']);

        return response()->json($products);
    }

    /**
     * Tambah satu atau lebih item produk ke reservasi.
     * POST /api/v1/admin/pos/reservations/{invoice}/items
     *
     * Body: { "items": [{ "product_id": 1, "quantity": 2 }, ...] }
     *
     * Operasi atomik dalam satu transaction:
     *  1. Validasi stok setiap produk
     *  2. Insert ke transaction_details
     *  3. Decrement stok produk
     *  4. Recalculate subtotal_products & grand_total di reservations
     */
    public function addItems(Request $request, string $invoice): JsonResponse
    {
        $request->validate([
            'items'               => ['required', 'array', 'min:1'],
            'items.*.product_id'  => ['required', 'integer', 'exists:products,id'],
            'items.*.quantity'    => ['required', 'integer', 'min:1'],
        ]);

        $reservation = Reservation::where('invoice_number', $invoice)->firstOrFail();

        if ($reservation->booking_status === 'cancelled') {
            return response()->json([
                'message' => 'Tidak dapat menambah item ke reservasi yang sudah dibatalkan.',
            ], 422);
        }

        // Pre-validasi stok semua item sebelum memulai transaksi DB
        foreach ($request->items as $item) {
            $product = Product::find($item['product_id']);
            if (! $product->is_available) {
                return response()->json([
                    'message' => "Produk \"{$product->name}\" saat ini tidak tersedia.",
                ], 422);
            }
            if ($product->stock < $item['quantity']) {
                return response()->json([
                    'message' => "Stok \"{$product->name}\" tidak mencukupi. Stok tersedia: {$product->stock}.",
                ], 422);
            }
        }

        try {
            DB::transaction(function () use ($request, $reservation) {
                foreach ($request->items as $item) {
                    $product  = Product::lockForUpdate()->find($item['product_id']);
                    $qty      = (int) $item['quantity'];
                    $unitPrice = (float) $product->price;
                    $subtotal  = $unitPrice * $qty;

                    // Insert ke transaction_details
                    TransactionDetail::create([
                        'reservation_id' => $reservation->id,
                        'product_id'     => $product->id,
                        'quantity'       => $qty,
                        'unit_price'     => $unitPrice,
                        'subtotal'       => $subtotal,
                        'created_at'     => now(),
                    ]);

                    // Potong stok produk
                    $product->decrement('stock', $qty);
                }

                // Recalculate subtotal_products dari semua baris transaction_details
                $subtotalProducts = TransactionDetail::where('reservation_id', $reservation->id)
                    ->sum('subtotal');

                $reservation->update([
                    'subtotal_products' => $subtotalProducts,
                    'grand_total'       => $reservation->subtotal_court + $subtotalProducts,
                ]);
            });
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Gagal menambah item. Silakan coba lagi.',
                'error'   => $e->getMessage(),
            ], 500);
        }

        // Reload dengan relasi untuk response lengkap
        $reservation->load('transactionDetails.product:id,name,category');
        $reservation->refresh();

        return response()->json([
            'message'           => 'Item berhasil ditambahkan ke tagihan.',
            'invoice'           => $reservation->invoice_number,
            'subtotal_products' => (float) $reservation->subtotal_products,
            'grand_total'       => (float) $reservation->grand_total,
            'items'             => $reservation->transactionDetails,
        ], 201);
    }

    /**
     * Hapus satu baris item dari transaction_details.
     * DELETE /api/v1/admin/pos/reservations/{invoice}/items/{itemId}
     *
     * Operasi atomik:
     *  1. Kembalikan stok produk
     *  2. Hapus baris transaction_detail
     *  3. Recalculate total
     */
    public function removeItem(string $invoice, int $itemId): JsonResponse
    {
        $reservation = Reservation::where('invoice_number', $invoice)->firstOrFail();

        $detail = TransactionDetail::where('id', $itemId)
            ->where('reservation_id', $reservation->id)
            ->firstOrFail();

        DB::transaction(function () use ($detail, $reservation) {
            // Kembalikan stok produk
            Product::where('id', $detail->product_id)
                ->increment('stock', $detail->quantity);

            // Hapus baris item
            $detail->delete();

            // Recalculate total
            $subtotalProducts = TransactionDetail::where('reservation_id', $reservation->id)
                ->sum('subtotal');

            $reservation->update([
                'subtotal_products' => $subtotalProducts,
                'grand_total'       => $reservation->subtotal_court + $subtotalProducts,
            ]);
        });

        $reservation->refresh();

        return response()->json([
            'message'           => 'Item berhasil dihapus dari tagihan.',
            'invoice'           => $reservation->invoice_number,
            'subtotal_products' => (float) $reservation->subtotal_products,
            'grand_total'       => (float) $reservation->grand_total,
        ]);
    }

    /**
     * Finalisasi transaksi POS oleh kasir.
     * POST /api/v1/admin/pos/reservations/{invoice}/checkout
     *
     * Body: { "payment_method": "cash" }
     */
    public function checkout(Request $request, string $invoice): JsonResponse
    {
        $request->validate([
            'payment_method' => ['required', 'in:cash,qris,bank_transfer,ewallet'],
        ]);

        $reservation = Reservation::where('invoice_number', $invoice)->firstOrFail();

        if ($reservation->payment_status === 'paid') {
            return response()->json([
                'message' => 'Reservasi ini sudah lunas.',
            ], 422);
        }

        if ($reservation->booking_status === 'cancelled') {
            return response()->json([
                'message' => 'Tidak dapat checkout reservasi yang sudah dibatalkan.',
            ], 422);
        }

        $reservation->update([
            'payment_method' => $request->payment_method,
            'payment_status' => 'paid',
            'booking_status' => 'confirmed',
        ]);

        return response()->json([
            'message'        => 'Checkout berhasil. Pembayaran lunas.',
            'invoice'        => $reservation->invoice_number,
            'payment_method' => $reservation->payment_method,
            'payment_status' => $reservation->payment_status,
            'booking_status' => $reservation->booking_status,
            'grand_total'    => (float) $reservation->grand_total,
        ]);
    }

    /**
     * Transaksi POS langsung (Walk-in F&B tanpa reservasi lapangan).
     * POST /api/v1/admin/pos/direct-sale
     *
     * Membuat "phantom reservation" (subtotal_court=0) khusus POS walk-in
     * agar data item tetap masuk ke laporan pendapatan.
     *
     * Body:
     *   - items           : array of { product_id, quantity }  [wajib]
     *   - payment_method  : cash|qris|bank_transfer|ewallet    [wajib]
     *   - customer_name   : string                             [opsional]
     */
    public function directSale(Request $request): JsonResponse
    {
        $request->validate([
            'items'              => ['required', 'array', 'min:1'],
            'items.*.product_id' => ['required', 'integer', 'exists:products,id'],
            'items.*.quantity'   => ['required', 'integer', 'min:1'],
            'payment_method'     => ['required', 'in:cash,qris,bank_transfer,ewallet'],
            'customer_name'      => ['nullable', 'string', 'max:100'],
        ]);

        // Pre-validasi stok
        foreach ($request->items as $item) {
            $product = Product::find($item['product_id']);
            if (! $product->is_available) {
                return response()->json(['message' => "Produk \"{$product->name}\" tidak tersedia."], 422);
            }
            if ($product->stock < $item['quantity']) {
                return response()->json(['message' => "Stok \"{$product->name}\" tidak mencukupi (tersedia: {$product->stock})."], 422);
            }
        }

        try {
            $result = DB::transaction(function () use ($request) {
                // Hitung subtotal produk terlebih dahulu
                $subtotalProducts = 0;
                foreach ($request->items as $item) {
                    $product = Product::find($item['product_id']);
                    $subtotalProducts += (float) $product->price * (int) $item['quantity'];
                }

                // Buat phantom reservation khusus walk-in (tanpa court_id = null tidak mungkin karena FK)
                // Kita gunakan court_id dari reservasi default — cari court pertama yang aktif
                $court = \App\Models\Court::where('status', 'active')->first();
                if (! $court) {
                    throw new \Exception('Tidak ada lapangan aktif. Pastikan minimal 1 lapangan terdaftar.');
                }

                $reservation = Reservation::create([
                    'invoice_number'    => 'WLK-' . strtoupper(\Illuminate\Support\Str::random(8)),
                    'user_id'           => null,
                    'customer_name'     => $request->customer_name ?? 'Walk-in Customer',
                    'customer_phone'    => null,
                    'court_id'          => $court->id,
                    'booking_date'      => now()->toDateString(),
                    'total_slots'       => 0,      // Tidak ada sewa lapangan
                    'subtotal_court'    => 0,
                    'subtotal_products' => $subtotalProducts,
                    'grand_total'       => $subtotalProducts,
                    'payment_method'    => $request->payment_method,
                    'payment_status'    => 'paid',
                    'booking_status'    => 'completed',
                    'notes'             => 'Transaksi POS Walk-in (F&B Only)',
                ]);

                // Insert transaction_details & potong stok
                foreach ($request->items as $item) {
                    $product  = Product::lockForUpdate()->find($item['product_id']);
                    $qty      = (int) $item['quantity'];
                    $unitPrice = (float) $product->price;

                    TransactionDetail::create([
                        'reservation_id' => $reservation->id,
                        'product_id'     => $product->id,
                        'quantity'       => $qty,
                        'unit_price'     => $unitPrice,
                        'subtotal'       => $unitPrice * $qty,
                        'created_at'     => now(),
                    ]);

                    $product->decrement('stock', $qty);
                }

                return $reservation;
            });
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Gagal memproses transaksi walk-in.',
                'error'   => $e->getMessage(),
            ], 500);
        }

        return response()->json([
            'message'        => 'Transaksi walk-in berhasil. Pembayaran diterima.',
            'invoice'        => $result->invoice_number,
            'grand_total'    => (float) $result->grand_total,
            'payment_method' => $result->payment_method,
        ], 201);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PaymentController extends Controller
{
    /**
     * Konfirmasi metode pembayaran yang dipilih.
     * POST /api/v1/reservations/{invoice}/payment
     */
    public function processPayment(Request $request, string $invoice): JsonResponse
    {
        $request->validate([
            'payment_method' => ['required', Rule::in(['qris', 'bank_transfer', 'ewallet'])],
        ]);

        $reservation = Reservation::where('invoice_number', $invoice)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if ($reservation->payment_status !== 'pending') {
            return response()->json([
                'message' => 'Pembayaran untuk reservasi ini sudah diproses.',
            ], 422);
        }

        $reservation->update([
            'payment_method' => $request->payment_method,
        ]);

        return response()->json([
            'message'        => 'Metode pembayaran berhasil dipilih.',
            'invoice'        => $reservation->invoice_number,
            'payment_method' => $reservation->payment_method,
            'grand_total'    => $reservation->grand_total,
        ]);
    }

    /**
     * Upload bukti transfer untuk verifikasi DP oleh admin.
     * POST /api/v1/reservations/{invoice}/payment/upload-proof
     *
     * Body: multipart/form-data
     *   - image: file gambar (jpg/png/webp, max 2MB)
     *   - down_payment: nominal DP yang dibayarkan
     */
    public function uploadProof(Request $request, string $invoice): JsonResponse
    {
        $request->validate([
            'image'        => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'down_payment' => ['required', 'numeric', 'min:1'],
        ]);

        $reservation = Reservation::where('invoice_number', $invoice)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if (! in_array($reservation->payment_status, ['pending'])) {
            return response()->json([
                'message' => 'Bukti bayar tidak dapat diunggah untuk status pembayaran: ' . $reservation->payment_status,
            ], 422);
        }

        // Validasi nominal DP tidak melebihi grand_total
        if ($request->down_payment > $reservation->grand_total) {
            return response()->json([
                'message' => 'Nominal DP tidak boleh melebihi total tagihan (Rp ' . number_format($reservation->grand_total, 0, ',', '.') . ').',
            ], 422);
        }

        // Simpan file ke storage/app/public/payment-proofs/
        $path = $request->file('image')->store('payment-proofs', 'public');

        $reservation->update([
            'down_payment'   => $request->down_payment,
            'payment_proof'  => $path,
            'payment_status' => 'pending', // Menunggu verifikasi admin
        ]);

        return response()->json([
            'message'      => 'Bukti transfer berhasil diunggah. Menunggu verifikasi admin.',
            'invoice'      => $reservation->invoice_number,
            'down_payment' => $reservation->down_payment,
            'proof_url'    => asset('storage/' . $path),
        ], 201);
    }
}

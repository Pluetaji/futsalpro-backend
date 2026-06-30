<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PublicPaymentController extends Controller
{
    /**
     * Upload bukti transfer DP oleh GUEST — tidak perlu login.
     * POST /api/v1/public/reservations/{invoice}/upload-proof
     *
     * Identitas diverifikasi hanya via invoice number (bukan user_id).
     * Body: multipart/form-data
     *   - image        : file gambar (jpg/png/webp, max 2MB) [wajib]
     *   - down_payment : nominal DP yang dibayarkan            [wajib]
     */
    public function uploadProof(Request $request, string $invoice): JsonResponse
    {
        $request->validate([
            'image'        => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'down_payment' => ['required', 'numeric', 'min:1'],
        ], [
            'image.required'      => 'File bukti pembayaran wajib diunggah.',
            'image.image'         => 'File harus berupa gambar.',
            'image.mimes'         => 'Format gambar yang didukung: JPG, PNG, WEBP.',
            'image.max'           => 'Ukuran file maksimal 2MB.',
            'down_payment.required' => 'Nominal DP wajib diisi.',
            'down_payment.numeric'  => 'Nominal DP harus berupa angka.',
            'down_payment.min'      => 'Nominal DP minimal Rp 1.',
        ]);

        // Cari reservasi hanya berdasarkan invoice_number (guest boleh akses)
        $reservation = Reservation::where('invoice_number', $invoice)->firstOrFail();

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
            'payment_status' => 'pending', // Tetap pending, menunggu verifikasi admin
        ]);

        return response()->json([
            'message'      => 'Bukti transfer berhasil diunggah. Menunggu verifikasi admin.',
            'invoice'      => $reservation->invoice_number,
            'down_payment' => $reservation->down_payment,
            'proof_url'    => asset('storage/' . $path),
        ], 201);
    }
}

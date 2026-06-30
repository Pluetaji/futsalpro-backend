<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DpVerificationController extends Controller
{
    /**
     * Daftar pengajuan DP yang menunggu verifikasi.
     * GET /api/v1/admin/verifications
     * Kriteria: ada payment_proof (sudah upload) dan payment_status = pending
     */
    public function index(): JsonResponse
    {
        $pending = Reservation::whereNotNull('payment_proof')
            ->where('payment_status', 'pending')
            ->with(['court:id,name', 'user:id,name,email'])
            ->orderByDesc('created_at')
            ->get([
                'id', 'invoice_number', 'court_id', 'user_id',
                'customer_name', 'booking_date', 'total_slots',
                'grand_total', 'down_payment', 'payment_proof',
                'payment_method', 'payment_status', 'booking_status',
                'created_at',
            ]);

        return response()->json($pending);
    }

    /**
     * Detail satu pengajuan DP.
     * GET /api/v1/admin/verifications/{invoice}
     */
    public function show(string $invoice): JsonResponse
    {
        $reservation = Reservation::where('invoice_number', $invoice)
            ->whereNotNull('payment_proof')
            ->with(['court', 'user:id,name,email', 'bookingSlots'])
            ->firstOrFail();

        return response()->json([
            ...$reservation->toArray(),
            'proof_url'          => $reservation->payment_proof
                ? asset('storage/' . $reservation->payment_proof)
                : null,
            'remaining_payment'  => $reservation->remaining_payment,
        ]);
    }

    /**
     * Setujui DP — ubah status ke dp_paid & confirmed.
     * PATCH /api/v1/admin/verifications/{invoice}/approve
     */
    public function approve(string $invoice): JsonResponse
    {
        $reservation = Reservation::where('invoice_number', $invoice)
            ->where('payment_status', 'pending')
            ->firstOrFail();

        if (! $reservation->payment_proof) {
            return response()->json([
                'message' => 'Tidak ada bukti pembayaran yang diunggah untuk reservasi ini.',
            ], 422);
        }

        $reservation->update([
            'payment_status' => 'dp_paid',
            'booking_status' => 'confirmed',
        ]);

        return response()->json([
            'message'        => 'Down Payment berhasil diverifikasi. Reservasi telah dikonfirmasi.',
            'invoice'        => $reservation->invoice_number,
            'payment_status' => $reservation->payment_status,
            'booking_status' => $reservation->booking_status,
        ]);
    }

    /**
     * Tolak DP — kembalikan status ke pending dan kosongkan bukti.
     * PATCH /api/v1/admin/verifications/{invoice}/reject
     */
    public function reject(Request $request, string $invoice): JsonResponse
    {
        $request->validate([
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $reservation = Reservation::where('invoice_number', $invoice)
            ->where('payment_status', 'pending')
            ->firstOrFail();

        $reservation->update([
            'payment_status' => 'pending',
            'payment_proof'  => null,  // Reset — customer harus upload ulang
            'down_payment'   => null,
            'notes'          => $request->notes ?? 'Bukti transfer ditolak oleh admin. Silakan upload ulang.',
        ]);

        return response()->json([
            'message' => 'Down Payment ditolak. Customer perlu mengupload ulang bukti transfer.',
            'invoice' => $reservation->invoice_number,
            'notes'   => $reservation->notes,
        ]);
    }
}

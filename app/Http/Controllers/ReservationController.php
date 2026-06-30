<?php

namespace App\Http\Controllers;

use App\Http\Requests\Reservation\StoreReservationRequest;
use App\Models\BookingSlot;
use App\Models\Court;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ReservationController extends Controller
{
    /**
     * Buat reservasi baru (checkout oleh customer).
     * POST /api/v1/reservations
     */
    public function store(StoreReservationRequest $request): JsonResponse
    {
        $court      = Court::findOrFail($request->court_id);
        $slotTimes  = $request->slot_times; // e.g. ["17:00", "18:00"]
        $totalSlots = count($slotTimes);
        $priceSnap  = $court->price_per_hour;
        $subtotalCourt = $priceSnap * $totalSlots;

        // Cek double-booking sebelum insert
        $conflictCount = BookingSlot::where('court_id', $court->id)
            ->where('booking_date', $request->booking_date)
            ->whereIn('start_time', array_map(fn($t) => $t . ':00', $slotTimes))
            ->count();

        if ($conflictCount > 0) {
            return response()->json([
                'message' => 'Satu atau lebih slot yang Anda pilih sudah terisi. Silakan pilih slot lain.',
            ], 422);
        }

        try {
            $reservation = DB::transaction(function () use ($request, $court, $slotTimes, $totalSlots, $priceSnap, $subtotalCourt) {
                // Buat reservasi induk
                $reservation = Reservation::create([
                    'invoice_number'    => 'INV-' . strtoupper(Str::random(8)),
                    'user_id'           => $request->user()->id,
                    'court_id'          => $court->id,
                    'booking_date'      => $request->booking_date,
                    'total_slots'       => $totalSlots,
                    'subtotal_court'    => $subtotalCourt,
                    'subtotal_products' => 0,
                    'grand_total'       => $subtotalCourt,
                    'payment_method'    => $request->payment_method,
                    'payment_status'    => 'pending',
                    'booking_status'    => 'pending',
                ]);

                // Buat baris booking_slots untuk setiap slot yang dipilih
                foreach ($slotTimes as $startTime) {
                    [$h] = explode(':', $startTime);
                    $endHour = (int) $h + 1;
                    $endTime = sprintf('%02d:00', $endHour);

                    BookingSlot::create([
                        'reservation_id' => $reservation->id,
                        'court_id'       => $court->id,
                        'booking_date'   => $request->booking_date,
                        'start_time'     => $startTime . ':00',
                        'end_time'       => $endTime . ':00',
                        'price_snapshot' => $priceSnap,
                    ]);
                }

                return $reservation;
            });
        } catch (\Illuminate\Database\QueryException $e) {
            // Tangkap jika unique constraint terpicu secara konkuren
            return response()->json([
                'message' => 'Slot sudah diambil oleh pengguna lain. Silakan coba lagi.',
            ], 409);
        }

        return response()->json([
            'message'     => 'Reservasi berhasil dibuat.',
            'invoice'     => $reservation->invoice_number,
            'grand_total' => $reservation->grand_total,
            'status'      => $reservation->payment_status,
        ], 201);
    }

    /**
     * Riwayat reservasi milik customer yang login.
     * GET /api/v1/reservations
     */
    public function index(Request $request): JsonResponse
    {
        $reservations = Reservation::where('user_id', $request->user()->id)
            ->with(['court:id,name,type'])
            ->when($request->status, fn($q) => $q->where('booking_status', $request->status))
            ->orderByDesc('created_at')
            ->get(['id', 'invoice_number', 'court_id', 'booking_date', 'total_slots',
                   'grand_total', 'payment_method', 'payment_status', 'booking_status', 'created_at']);

        return response()->json($reservations);
    }

    /**
     * Detail satu reservasi (E-Ticket) milik customer.
     * GET /api/v1/reservations/{invoice}
     */
    public function show(Request $request, string $invoice): JsonResponse
    {
        $reservation = Reservation::where('invoice_number', $invoice)
            ->where('user_id', $request->user()->id)
            ->with(['court:id,name,type', 'bookingSlots:id,reservation_id,start_time,end_time,booking_date'])
            ->firstOrFail();

        return response()->json($reservation);
    }

    /**
     * Customer membatalkan reservasinya sendiri.
     * POST /api/v1/reservations/{invoice}/cancel
     */
    public function cancel(Request $request, string $invoice): JsonResponse
    {
        $reservation = Reservation::where('invoice_number', $invoice)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        // Hanya boleh cancel jika status masih pending atau confirmed
        if (! in_array($reservation->booking_status, ['pending', 'confirmed'])) {
            return response()->json([
                'message' => 'Reservasi tidak dapat dibatalkan karena statusnya sudah ' . $reservation->booking_status . '.',
            ], 422);
        }

        $reservation->update([
            'booking_status' => 'cancelled',
            'payment_status' => 'failed',
        ]);

        return response()->json([
            'message' => 'Reservasi berhasil dibatalkan.',
            'invoice' => $reservation->invoice_number,
        ]);
    }
}

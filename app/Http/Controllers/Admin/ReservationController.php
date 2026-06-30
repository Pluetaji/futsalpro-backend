<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookingSlot;
use App\Models\Court;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ReservationController extends Controller
{
    /**
     * Daftar semua reservasi dengan filter.
     * GET /api/v1/admin/reservations
     * Query: ?date=Y-m-d  &court_id=  &status=  &type=online|walkin
     */
    public function index(Request $request): JsonResponse
    {
        $reservations = Reservation::with(['court:id,name', 'user:id,name,email', 'bookingSlots'])
            ->when($request->date,     fn($q) => $q->where('booking_date', $request->date))
            ->when($request->court_id, fn($q) => $q->where('court_id', $request->court_id))
            ->when($request->status,   fn($q) => $q->where('booking_status', $request->status))
            ->when($request->type, function ($q) use ($request) {
                if ($request->type === 'walkin') {
                    $q->whereNull('user_id');
                } elseif ($request->type === 'online') {
                    $q->whereNotNull('user_id');
                }
            })
            ->orderByDesc('created_at')
            ->paginate(100);

        return response()->json($reservations);
    }

    /**
     * Detail lengkap satu reservasi.
     * GET /api/v1/admin/reservations/{invoice}
     */
    public function show(string $invoice): JsonResponse
    {
        $reservation = Reservation::where('invoice_number', $invoice)
            ->with([
                'court',
                'user:id,name,email,role',
                'bookingSlots',
                'transactionDetails.product:id,name,category',
            ])
            ->firstOrFail();

        return response()->json($reservation);
    }

    /**
     * Buat pesanan manual Walk-in oleh kasir.
     * POST /api/v1/admin/reservations
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'customer_name'  => ['required', 'string', 'max:100'],
            'customer_phone' => ['nullable', 'string', 'max:20'],
            'court_id'       => ['required', 'integer', 'exists:courts,id'],
            'booking_date'   => ['required', 'date', 'date_format:Y-m-d', 'after_or_equal:today'],
            'slot_times'     => ['required', 'array', 'min:1', 'max:8'],
            'slot_times.*'   => ['required', 'string', 'regex:/^([0-9]{2}):00$/'],
            'payment_method' => ['required', Rule::in(['cash', 'qris', 'bank_transfer', 'ewallet'])],
            'is_paid'        => ['boolean'],
        ]);

        $court         = Court::findOrFail($request->court_id);
        $slotTimes     = $request->slot_times;
        $totalSlots    = count($slotTimes);
        $priceSnap     = $court->price_per_hour;
        $subtotalCourt = $priceSnap * $totalSlots;

        // Cek konflik slot
        $conflictCount = BookingSlot::where('court_id', $court->id)
            ->where('booking_date', $request->booking_date)
            ->whereIn('start_time', array_map(fn($t) => $t . ':00', $slotTimes))
            ->count();

        if ($conflictCount > 0) {
            return response()->json([
                'message' => 'Satu atau lebih slot yang dipilih sudah terisi.',
            ], 422);
        }

        $isPaid = (bool) ($request->is_paid ?? false);

        try {
            $reservation = DB::transaction(function () use ($request, $court, $slotTimes, $totalSlots, $priceSnap, $subtotalCourt, $isPaid) {
                $reservation = Reservation::create([
                    'invoice_number'    => 'INV-' . strtoupper(Str::random(8)),
                    'user_id'           => null, // Walk-in: tidak ada akun
                    'customer_name'     => $request->customer_name,
                    'customer_phone'    => $request->customer_phone,
                    'court_id'          => $court->id,
                    'booking_date'      => $request->booking_date,
                    'total_slots'       => $totalSlots,
                    'subtotal_court'    => $subtotalCourt,
                    'subtotal_products' => 0,
                    'grand_total'       => $subtotalCourt,
                    'payment_method'    => $request->payment_method,
                    'payment_status'    => $isPaid ? 'paid' : 'pending',
                    'booking_status'    => $isPaid ? 'confirmed' : 'pending',
                    'notes'             => $request->notes,
                ]);

                foreach ($slotTimes as $startTime) {
                    [$h]     = explode(':', $startTime);
                    $endTime = sprintf('%02d:00', (int) $h + 1);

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
            return response()->json([
                'message' => 'Slot sudah diambil. Silakan coba lagi.',
            ], 409);
        }

        return response()->json([
            'message'     => 'Pesanan walk-in berhasil dibuat.',
            'invoice'     => $reservation->invoice_number,
            'grand_total' => $reservation->grand_total,
            'status'      => $reservation->booking_status,
        ], 201);
    }

    /**
     * Update status booking oleh admin.
     * PATCH /api/v1/admin/reservations/{invoice}/status
     */
    public function updateStatus(Request $request, string $invoice): JsonResponse
    {
        $request->validate([
            'booking_status'  => ['required', Rule::in(['confirmed', 'completed', 'cancelled'])],
            'payment_status'  => ['sometimes', Rule::in(['pending', 'paid', 'dp_paid', 'failed'])],
        ]);

        $reservation = Reservation::where('invoice_number', $invoice)->firstOrFail();

        $data = ['booking_status' => $request->booking_status];
        if ($request->has('payment_status')) {
            $data['payment_status'] = $request->payment_status;
        }

        $reservation->update($data);

        return response()->json([
            'message'        => 'Status reservasi berhasil diperbarui.',
            'invoice'        => $reservation->invoice_number,
            'booking_status' => $reservation->booking_status,
            'payment_status' => $reservation->payment_status,
        ]);
    }

    /**
     * Pembatalan paksa reservasi oleh admin (soft cancel).
     * DELETE /api/v1/admin/reservations/{invoice}
     */
    public function destroy(string $invoice): JsonResponse
    {
        $reservation = Reservation::where('invoice_number', $invoice)->firstOrFail();

        if ($reservation->booking_status === 'completed') {
            return response()->json([
                'message' => 'Reservasi yang sudah selesai tidak dapat dibatalkan.',
            ], 422);
        }

        $reservation->update([
            'booking_status' => 'cancelled',
            'payment_status' => 'failed',
        ]);

        return response()->json([
            'message' => 'Reservasi berhasil dibatalkan oleh admin.',
            'invoice' => $reservation->invoice_number,
        ]);
    }
}

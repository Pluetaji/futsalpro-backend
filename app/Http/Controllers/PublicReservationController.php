<?php

namespace App\Http\Controllers;

use App\Models\BookingSlot;
use App\Models\Court;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class PublicReservationController extends Controller
{
    /**
     * Buat reservasi baru oleh GUEST (tidak perlu login).
     * POST /api/v1/public/reservations
     *
     * Body:
     *   - court_id        : integer (wajib)
     *   - booking_date    : date Y-m-d (wajib)
     *   - slot_times      : array of "HH:00" (wajib, min 1, max 8)
     *   - payment_method  : enum (wajib)
     *   - customer_name   : string (wajib untuk guest)
     *   - customer_phone  : string (wajib untuk guest)
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'court_id'       => ['required', 'integer', 'exists:courts,id'],
            'booking_date'   => ['required', 'date', 'date_format:Y-m-d', 'after_or_equal:today'],
            'slot_times'     => ['required', 'array', 'min:1', 'max:8'],
            'slot_times.*'   => ['required', 'string', 'date_format:H:i', 'regex:/^([0-9]{2}):00$/'],
            'payment_method' => ['required', Rule::in(['qris', 'bank_transfer', 'ewallet', 'cash', 'transfer'])],
            'customer_name'  => ['required', 'string', 'max:100'],
            'customer_phone' => ['required', 'string', 'max:20'],
        ], [
            'court_id.required'           => 'Lapangan wajib dipilih.',
            'court_id.exists'             => 'Lapangan tidak ditemukan.',
            'booking_date.required'       => 'Tanggal booking wajib diisi.',
            'booking_date.after_or_equal' => 'Tanggal booking tidak boleh di masa lalu.',
            'slot_times.required'         => 'Pilih minimal satu slot waktu.',
            'slot_times.*.date_format'    => 'Format waktu slot tidak valid. Gunakan HH:00.',
            'slot_times.*.regex'          => 'Slot waktu harus berupa jam penuh (contoh: 08:00, 17:00).',
            'payment_method.required'     => 'Metode pembayaran wajib dipilih.',
            'payment_method.in'           => 'Metode pembayaran tidak valid.',
            'customer_name.required'      => 'Nama pelanggan wajib diisi.',
            'customer_phone.required'     => 'No. HP/WA pelanggan wajib diisi.',
        ]);

        $court      = Court::findOrFail($validated['court_id']);
        $slotTimes  = $validated['slot_times'];
        $totalSlots = count($slotTimes);
        $priceSnap  = $court->price_per_hour;
        $subtotalCourt = $priceSnap * $totalSlots;

        // Normalize payment_method: 'transfer' -> 'bank_transfer'
        $paymentMethod = $validated['payment_method'] === 'transfer' ? 'bank_transfer' : $validated['payment_method'];

        // Cek double-booking sebelum insert
        $conflictCount = BookingSlot::where('court_id', $court->id)
            ->where('booking_date', $validated['booking_date'])
            ->whereIn('start_time', array_map(fn($t) => $t . ':00', $slotTimes))
            ->count();

        if ($conflictCount > 0) {
            return response()->json([
                'message' => 'Satu atau lebih slot yang Anda pilih sudah terisi. Silakan pilih slot lain.',
            ], 422);
        }

        try {
            $reservation = DB::transaction(function () use ($validated, $court, $slotTimes, $totalSlots, $priceSnap, $subtotalCourt, $paymentMethod) {
                // Buat reservasi induk (user_id = null untuk guest)
                $reservation = Reservation::create([
                    'invoice_number'    => 'INV-' . strtoupper(Str::random(8)),
                    'user_id'           => null, // Guest booking
                    'customer_name'     => $validated['customer_name'],
                    'customer_phone'    => $validated['customer_phone'],
                    'court_id'          => $court->id,
                    'booking_date'      => $validated['booking_date'],
                    'total_slots'       => $totalSlots,
                    'subtotal_court'    => $subtotalCourt,
                    'subtotal_products' => 0,
                    'grand_total'       => $subtotalCourt,
                    'payment_method'    => $paymentMethod,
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
                        'booking_date'   => $validated['booking_date'],
                        'start_time'     => $startTime . ':00',
                        'end_time'       => $endTime . ':00',
                        'price_snapshot' => $priceSnap,
                    ]);
                }

                return $reservation;
            });
        } catch (\Illuminate\Database\QueryException $e) {
            return response()->json([
                'message' => 'Slot sudah diambil oleh pengguna lain. Silakan coba lagi.',
            ], 409);
        }

        return response()->json([
            'message'        => 'Reservasi berhasil dibuat.',
            'invoice_number' => $reservation->invoice_number,
            'invoice'        => $reservation->invoice_number,
            'grand_total'    => $reservation->grand_total,
            'status'         => $reservation->payment_status,
        ], 201);
    }

    /**
     * Ambil detail reservasi oleh guest menggunakan invoice number.
     * GET /api/v1/public/reservations/{invoice}
     *
     * Tidak memerlukan auth — hanya perlu mengetahui invoice number.
     */
    public function show(string $invoice): JsonResponse
    {
        $reservation = Reservation::where('invoice_number', $invoice)
            ->with([
                'court:id,name,type,price_per_hour',
                'bookingSlots:id,reservation_id,start_time,end_time,booking_date',
            ])
            ->firstOrFail();

        return response()->json($reservation);
    }
}

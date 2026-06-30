<?php

namespace App\Http\Controllers;

use App\Models\BookingSlot;
use App\Models\Court;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CourtController extends Controller
{
    /**
     * Daftar semua lapangan yang aktif.
     * GET /api/v1/courts
     */
    public function index(): JsonResponse
    {
        $courts = Court::where('status', 'active')
            ->select('id', 'name', 'type', 'description', 'price_per_hour', 'status')
            ->orderBy('id')
            ->get();

        return response()->json($courts);
    }

    /**
     * Detail satu lapangan.
     * GET /api/v1/courts/{id}
     */
    public function show(Court $court): JsonResponse
    {
        if ($court->status !== 'active') {
            return response()->json(['message' => 'Lapangan tidak tersedia.'], 404);
        }

        return response()->json($court);
    }

    /**
     * Cek ketersediaan slot jam untuk lapangan & tanggal tertentu.
     * GET /api/v1/courts/{id}/availability?date=2024-10-24
     *
     * Response: array of slot objects dengan status available/booked.
     */
    public function availability(Request $request, Court $court): JsonResponse
    {
        $request->validate([
            'date' => ['required', 'date', 'date_format:Y-m-d', 'after_or_equal:today'],
        ]);

        $date = $request->date;

        // Ambil semua start_time yang sudah terisi pada tanggal & lapangan tersebut
        $bookedTimes = BookingSlot::where('court_id', $court->id)
            ->where('booking_date', $date)
            ->pluck('start_time')
            ->map(fn($t) => substr($t, 0, 5)) // Normalisasi ke format HH:MM
            ->toArray();

        // Generate slot jam operasional: 08:00 s/d 21:00
        $slots = [];
        for ($hour = 8; $hour <= 21; $hour++) {
            $startTime = sprintf('%02d:00', $hour);
            $endTime   = sprintf('%02d:00', $hour + 1);

            $slots[] = [
                'start_time' => $startTime,
                'end_time'   => $endTime,
                'status'     => in_array($startTime, $bookedTimes) ? 'booked' : 'available',
            ];
        }

        return response()->json([
            'court_id'   => $court->id,
            'court_name' => $court->name,
            'date'       => $date,
            'slots'      => $slots,
        ]);
    }
}

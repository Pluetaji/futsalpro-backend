<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Court;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Statistik ringkasan untuk halaman Dashboard Admin.
     * GET /api/v1/admin/dashboard
     */
    public function index(): JsonResponse
    {
        $today = Carbon::today()->toDateString();

        // ── Pendapatan Hari Ini ───────────────────────────────────
        $revenueToday = Reservation::whereDate('created_at', $today)
            ->whereIn('payment_status', ['paid', 'dp_paid'])
            ->selectRaw('
                SUM(subtotal_court)    AS court_revenue,
                SUM(subtotal_products) AS product_revenue,
                SUM(grand_total)       AS total_revenue
            ')
            ->first();

        // ── Jumlah Booking Per Status ─────────────────────────────
        $bookingCounts = Reservation::selectRaw('booking_status, COUNT(*) as count')
            ->groupBy('booking_status')
            ->pluck('count', 'booking_status');

        // ── Total Booking Hari Ini ────────────────────────────────
        $bookingToday = Reservation::whereDate('booking_date', $today)->count();

        // ── Lapangan Tersibuk Hari Ini ────────────────────────────
        $busiestCourt = Reservation::whereDate('booking_date', $today)
            ->select('court_id', DB::raw('SUM(total_slots) as total_slots'))
            ->groupBy('court_id')
            ->orderByDesc('total_slots')
            ->with('court:id,name')
            ->first();

        // ── Pendapatan 7 Hari Terakhir (untuk grafik) ────────────
        $weeklyRevenue = Reservation::whereIn('payment_status', ['paid', 'dp_paid'])
            ->where('created_at', '>=', Carbon::now()->subDays(6)->startOfDay())
            ->selectRaw('DATE(created_at) as date, SUM(grand_total) as revenue')
            ->groupBy(DB::raw('DATE(created_at)'))
            ->orderBy('date')
            ->get();

        return response()->json([
            'today' => [
                'date'            => $today,
                'court_revenue'   => (float) ($revenueToday->court_revenue   ?? 0),
                'product_revenue' => (float) ($revenueToday->product_revenue ?? 0),
                'total_revenue'   => (float) ($revenueToday->total_revenue   ?? 0),
                'total_bookings'  => $bookingToday,
            ],
            'booking_summary' => [
                'pending'    => (int) ($bookingCounts['pending']    ?? 0),
                'confirmed'  => (int) ($bookingCounts['confirmed']  ?? 0),
                'completed'  => (int) ($bookingCounts['completed']  ?? 0),
                'cancelled'  => (int) ($bookingCounts['cancelled']  ?? 0),
            ],
            'busiest_court_today' => $busiestCourt ? [
                'court_id'    => $busiestCourt->court_id,
                'court_name'  => $busiestCourt->court->name ?? '-',
                'total_slots' => (int) $busiestCourt->total_slots,
            ] : null,
            'weekly_revenue' => $weeklyRevenue,
        ]);
    }
}

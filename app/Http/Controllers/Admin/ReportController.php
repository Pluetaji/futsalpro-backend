<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    /**
     * Daftar riwayat transaksi detail untuk tabel laporan keuangan.
     * GET /api/v1/admin/reports/transactions
     *
     * Query params:
     *   - start_date (Y-m-d)
     *   - end_date   (Y-m-d)
     *   - type       (online | walkin)
     *   - per_page   (default: 20)
     */
    public function transactions(Request $request): JsonResponse
    {
        $request->validate([
            'start_date' => ['nullable', 'date', 'date_format:Y-m-d'],
            'end_date'   => ['nullable', 'date', 'date_format:Y-m-d', 'after_or_equal:start_date'],
            'type'       => ['nullable', 'in:online,walkin'],
            'per_page'   => ['nullable', 'integer', 'min:5', 'max:100'],
        ]);

        $perPage = $request->input('per_page', 20);

        $transactions = Reservation::with(['court:id,name', 'user:id,name'])
            // Filter tanggal berdasarkan booking_date
            ->when($request->start_date, fn($q) => $q->where('booking_date', '>=', $request->start_date))
            ->when($request->end_date,   fn($q) => $q->where('booking_date', '<=', $request->end_date))
            // Filter tipe: online (punya user_id) atau walkin (tidak punya user_id)
            ->when($request->type, function ($q) use ($request) {
                if ($request->type === 'walkin') {
                    $q->whereNull('user_id');
                } elseif ($request->type === 'online') {
                    $q->whereNotNull('user_id');
                }
            })
            ->whereIn('payment_status', ['paid', 'dp_paid'])
            ->orderByDesc('booking_date')
            ->orderByDesc('created_at')
            ->paginate($perPage, [
                'id', 'invoice_number', 'court_id', 'user_id',
                'customer_name', 'booking_date', 'total_slots',
                'subtotal_court', 'subtotal_products', 'grand_total',
                'payment_method', 'payment_status', 'booking_status',
                'created_at',
            ]);

        // Tambah kolom tipe (online/walkin) pada tiap baris
        $transactions->through(function ($item) {
            $item->type = $item->user_id ? 'online' : 'walkin';
            return $item;
        });

        return response()->json($transactions);
    }

    /**
     * Ringkasan keuangan (omzet lapangan vs F&B) untuk rentang waktu tertentu.
     * GET /api/v1/admin/reports/summary
     *
     * Query params:
     *   - start_date (Y-m-d) — default: awal bulan ini
     *   - end_date   (Y-m-d) — default: hari ini
     */
    public function summary(Request $request): JsonResponse
    {
        $request->validate([
            'start_date' => ['nullable', 'date', 'date_format:Y-m-d'],
            'end_date'   => ['nullable', 'date', 'date_format:Y-m-d', 'after_or_equal:start_date'],
        ]);

        $startDate = $request->input('start_date', now()->startOfMonth()->toDateString());
        $endDate   = $request->input('end_date',   now()->toDateString());

        // ── Agregasi utama ──────────────────────────────────────────
        $totals = Reservation::whereIn('payment_status', ['paid', 'dp_paid'])
            ->whereBetween('booking_date', [$startDate, $endDate])
            ->selectRaw('
                COUNT(*)                       AS total_transactions,
                SUM(total_slots)               AS total_slots_booked,
                SUM(subtotal_court)            AS total_court_revenue,
                SUM(subtotal_products)         AS total_product_revenue,
                SUM(grand_total)               AS grand_total_revenue,
                COUNT(CASE WHEN user_id IS NULL THEN 1 END) AS walkin_count,
                COUNT(CASE WHEN user_id IS NOT NULL THEN 1 END) AS online_count
            ')
            ->first();

        // ── Breakdown per lapangan ─────────────────────────────────
        $courtBreakdown = Reservation::whereIn('payment_status', ['paid', 'dp_paid'])
            ->whereBetween('booking_date', [$startDate, $endDate])
            ->select('court_id', DB::raw('SUM(subtotal_court) AS revenue, SUM(total_slots) AS slots'))
            ->groupBy('court_id')
            ->with('court:id,name')
            ->get()
            ->map(fn($r) => [
                'court_id'   => $r->court_id,
                'court_name' => $r->court->name ?? '-',
                'revenue'    => (float) $r->revenue,
                'slots'      => (int)   $r->slots,
            ]);

        // ── Breakdown per metode pembayaran ───────────────────────
        $paymentBreakdown = Reservation::whereIn('payment_status', ['paid', 'dp_paid'])
            ->whereBetween('booking_date', [$startDate, $endDate])
            ->select('payment_method', DB::raw('COUNT(*) as count, SUM(grand_total) as revenue'))
            ->groupBy('payment_method')
            ->get()
            ->map(fn($r) => [
                'method'  => $r->payment_method,
                'count'   => (int)   $r->count,
                'revenue' => (float) $r->revenue,
            ]);

        return response()->json([
            'period' => [
                'start_date' => $startDate,
                'end_date'   => $endDate,
            ],
            'summary' => [
                'total_transactions'   => (int)   ($totals->total_transactions   ?? 0),
                'total_slots_booked'   => (int)   ($totals->total_slots_booked   ?? 0),
                'total_court_revenue'  => (float) ($totals->total_court_revenue  ?? 0),
                'total_product_revenue'=> (float) ($totals->total_product_revenue ?? 0),
                'grand_total_revenue'  => (float) ($totals->grand_total_revenue  ?? 0),
                'walkin_count'         => (int)   ($totals->walkin_count         ?? 0),
                'online_count'         => (int)   ($totals->online_count         ?? 0),
            ],
            'court_breakdown'   => $courtBreakdown,
            'payment_breakdown' => $paymentBreakdown,
        ]);
    }
}

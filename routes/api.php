<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourtController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\PublicReservationController;
use App\Http\Controllers\PublicPaymentController;
use App\Http\Controllers\Admin;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — FutsalPro v1
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {

    // ═══════════════════════════════════════════════════════════════
    // 🔐 AUTH (Public — tidak butuh token)
    // ═══════════════════════════════════════════════════════════════
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register'])->name('auth.register');
        Route::post('/login',    [AuthController::class, 'login'])->name('auth.login');

        // Butuh token untuk logout & me
        Route::middleware('auth:sanctum')->group(function () {
            Route::post('/logout', [AuthController::class, 'logout'])->name('auth.logout');
            Route::get('/me',     [AuthController::class, 'me'])->name('auth.me');
        });
    });

    // ═══════════════════════════════════════════════════════════════
    // 🏟️ COURTS — Customer (Public read, no auth required)
    // ═══════════════════════════════════════════════════════════════
    Route::prefix('courts')->group(function () {
        Route::get('/',                    [CourtController::class, 'index'])->name('courts.index');
        Route::get('/{court}',             [CourtController::class, 'show'])->name('courts.show');
        Route::get('/{court}/availability',[CourtController::class, 'availability'])->name('courts.availability');
    });

    // ═══════════════════════════════════════════════════════════════
    // 🌍 PUBLIC — Rute untuk GUEST tanpa autentikasi
    // ═══════════════════════════════════════════════════════════════
    Route::prefix('public')->group(function () {
        // 📅 Booking oleh guest
        Route::post('/reservations',                              [PublicReservationController::class, 'store'])->name('public.reservations.store');
        Route::get('/reservations/{invoice}',                    [PublicReservationController::class, 'show'])->name('public.reservations.show');

        // 💳 Upload bukti bayar DP oleh guest
        Route::post('/reservations/{invoice}/upload-proof',      [PublicPaymentController::class, 'uploadProof'])->name('public.payment.upload-proof');
    });

    // ═══════════════════════════════════════════════════════════════
    // 👤 CUSTOMER — Protected routes (butuh login)
    // ═══════════════════════════════════════════════════════════════
    Route::middleware('auth:sanctum')->group(function () {

        // 📅 Reservations (Booking)
        Route::prefix('reservations')->group(function () {
            Route::post('/',                         [ReservationController::class, 'store'])->name('reservations.store');
            Route::get('/',                          [ReservationController::class, 'index'])->name('reservations.index');
            Route::get('/{invoice}',                 [ReservationController::class, 'show'])->name('reservations.show');
            Route::post('/{invoice}/cancel',         [ReservationController::class, 'cancel'])->name('reservations.cancel');

            // 💳 Payment
            Route::post('/{invoice}/payment',        [PaymentController::class, 'processPayment'])->name('payment.process');
            Route::post('/{invoice}/payment/upload-proof', [PaymentController::class, 'uploadProof'])->name('payment.upload-proof');
        });
    });

    // ═══════════════════════════════════════════════════════════════
    // 🛡️ ADMIN — Protected routes (auth:sanctum + is_admin)
    // ═══════════════════════════════════════════════════════════════
    Route::middleware(['auth:sanctum', 'is_admin'])->prefix('admin')->group(function () {

        // 📊 Dashboard
        Route::get('/dashboard', [Admin\DashboardController::class, 'index'])->name('admin.dashboard');

        // 📆 Manajemen Reservasi
        Route::prefix('reservations')->group(function () {
            Route::get('/',                        [Admin\ReservationController::class, 'index'])->name('admin.reservations.index');
            Route::post('/',                       [Admin\ReservationController::class, 'store'])->name('admin.reservations.store');
            Route::get('/{invoice}',               [Admin\ReservationController::class, 'show'])->name('admin.reservations.show');
            Route::patch('/{invoice}/status',      [Admin\ReservationController::class, 'updateStatus'])->name('admin.reservations.status');
            Route::delete('/{invoice}',            [Admin\ReservationController::class, 'destroy'])->name('admin.reservations.destroy');
        });

        // ✅ Verifikasi DP
        Route::prefix('verifications')->group(function () {
            Route::get('/',                        [Admin\DpVerificationController::class, 'index'])->name('admin.verifications.index');
            Route::get('/{invoice}',               [Admin\DpVerificationController::class, 'show'])->name('admin.verifications.show');
            Route::patch('/{invoice}/approve',     [Admin\DpVerificationController::class, 'approve'])->name('admin.verifications.approve');
            Route::patch('/{invoice}/reject',      [Admin\DpVerificationController::class, 'reject'])->name('admin.verifications.reject');
        });

        // 🏟️ Manajemen Lapangan
        Route::prefix('courts')->group(function () {
            Route::get('/',                        [Admin\CourtController::class, 'index'])->name('admin.courts.index');
            Route::post('/',                       [Admin\CourtController::class, 'store'])->name('admin.courts.store');
            Route::put('/{court}',                 [Admin\CourtController::class, 'update'])->name('admin.courts.update');
            Route::patch('/{court}/status',        [Admin\CourtController::class, 'updateStatus'])->name('admin.courts.status');
        });

        // 🧾 POS Kasir
        Route::prefix('pos')->group(function () {
            Route::get('/products',                                  [Admin\PosController::class, 'getProducts'])->name('admin.pos.products');
            Route::post('/reservations/{invoice}/items',             [Admin\PosController::class, 'addItems'])->name('admin.pos.items.add');
            Route::delete('/reservations/{invoice}/items/{itemId}',  [Admin\PosController::class, 'removeItem'])->name('admin.pos.items.remove');
            Route::post('/reservations/{invoice}/checkout',          [Admin\PosController::class, 'checkout'])->name('admin.pos.checkout');
            // 🚶 Walk-in langsung (F&B tanpa reservasi lapangan)
            Route::post('/direct-sale',                              [Admin\PosController::class, 'directSale'])->name('admin.pos.direct-sale');
        });

        // 📦 Inventaris F&B
        Route::prefix('products')->group(function () {
            Route::get('/',           [Admin\ProductController::class, 'index'])->name('admin.products.index');
            Route::post('/',          [Admin\ProductController::class, 'store'])->name('admin.products.store');
            Route::get('/{product}',  [Admin\ProductController::class, 'show'])->name('admin.products.show');
            Route::put('/{product}',  [Admin\ProductController::class, 'update'])->name('admin.products.update');
            Route::delete('/{product}',[Admin\ProductController::class, 'destroy'])->name('admin.products.destroy');
        });

        // 📈 Laporan Keuangan
        Route::prefix('reports')->group(function () {
            Route::get('/transactions', [Admin\ReportController::class, 'transactions'])->name('admin.reports.transactions');
            Route::get('/summary',      [Admin\ReportController::class, 'summary'])->name('admin.reports.summary');
        });
    });
});

<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Court;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CourtController extends Controller
{
    /**
     * Daftar semua lapangan (semua status).
     * GET /api/v1/admin/courts
     */
    public function index(): JsonResponse
    {
        $courts = Court::orderBy('id')->get();
        return response()->json($courts);
    }

    /**
     * Tambah lapangan baru.
     * POST /api/v1/admin/courts
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name'           => ['required', 'string', 'max:100', 'unique:courts,name'],
            'type'           => ['required', 'string', 'max:50'],
            'description'    => ['nullable', 'string'],
            'price_per_hour' => ['required', 'numeric', 'min:0'],
            'status'         => ['sometimes', Rule::in(['active', 'maintenance', 'inactive'])],
        ]);

        $court = Court::create([
            'name'           => $request->name,
            'type'           => $request->type,
            'description'    => $request->description,
            'price_per_hour' => $request->price_per_hour,
            'status'         => $request->status ?? 'active',
        ]);

        return response()->json([
            'message' => 'Lapangan baru berhasil ditambahkan.',
            'court'   => $court,
        ], 201);
    }

    /**
     * Update data lapangan (nama, harga, tipe, status).
     * PUT /api/v1/admin/courts/{id}
     */
    public function update(Request $request, Court $court): JsonResponse
    {
        $request->validate([
            'name'           => ['sometimes', 'string', 'max:100', Rule::unique('courts', 'name')->ignore($court->id)],
            'type'           => ['sometimes', 'string', 'max:50'],
            'description'    => ['nullable', 'string'],
            'price_per_hour' => ['sometimes', 'numeric', 'min:0'],
            'status'         => ['sometimes', Rule::in(['active', 'maintenance', 'inactive'])],
        ]);

        $court->update($request->only(['name', 'type', 'description', 'price_per_hour', 'status']));

        return response()->json([
            'message' => 'Data lapangan berhasil diperbarui.',
            'court'   => $court->fresh(),
        ]);
    }

    /**
     * Update status lapangan saja (toggle aktif/maintenance/nonaktif).
     * PATCH /api/v1/admin/courts/{id}/status
     */
    public function updateStatus(Request $request, Court $court): JsonResponse
    {
        $request->validate([
            'status' => ['required', Rule::in(['active', 'maintenance', 'inactive'])],
        ]);

        $court->update(['status' => $request->status]);

        return response()->json([
            'message' => 'Status lapangan berhasil diubah menjadi "' . $court->status . '".',
            'court'   => [
                'id'     => $court->id,
                'name'   => $court->name,
                'status' => $court->status,
            ],
        ]);
    }
}

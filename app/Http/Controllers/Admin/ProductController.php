<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ProductController extends Controller
{
    /**
     * Daftar semua produk inventaris (termasuk yang tidak tersedia).
     * GET /api/v1/admin/products
     */
    public function index(): JsonResponse
    {
        $products = Product::orderBy('category')->orderBy('name')->get();

        // Tambahkan flag peringatan stok menipis (stok ≤ 5)
        $products->transform(function ($product) {
            $product->low_stock = $product->stock <= 5;
            return $product;
        });

        return response()->json($products);
    }

    /**
     * Tambah produk baru ke inventaris.
     * POST /api/v1/admin/products
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name'         => ['required', 'string', 'max:150', 'unique:products,name'],
            'category'     => ['required', 'string', 'max:50'],
            'price'        => ['required', 'numeric', 'min:0'],
            'stock'        => ['required', 'integer', 'min:0'],
            'is_available' => ['boolean'],
        ]);

        $product = Product::create([
            'name'         => $request->name,
            'category'     => $request->category,
            'price'        => $request->price,
            'stock'        => $request->stock,
            'is_available' => $request->boolean('is_available', true),
        ]);

        return response()->json([
            'message' => 'Produk berhasil ditambahkan ke inventaris.',
            'product' => $product,
        ], 201);
    }

    /**
     * Detail satu produk.
     * GET /api/v1/admin/products/{id}
     */
    public function show(Product $product): JsonResponse
    {
        return response()->json($product);
    }

    /**
     * Update data produk (nama, harga, stok, ketersediaan).
     * PUT /api/v1/admin/products/{id}
     */
    public function update(Request $request, Product $product): JsonResponse
    {
        $request->validate([
            'name'         => ['sometimes', 'string', 'max:150', Rule::unique('products', 'name')->ignore($product->id)],
            'category'     => ['sometimes', 'string', 'max:50'],
            'price'        => ['sometimes', 'numeric', 'min:0'],
            'stock'        => ['sometimes', 'integer', 'min:0'],
            'is_available' => ['sometimes', 'boolean'],
        ]);

        $product->update($request->only(['name', 'category', 'price', 'stock', 'is_available']));

        return response()->json([
            'message' => 'Produk berhasil diperbarui.',
            'product' => $product->fresh(),
        ]);
    }

    /**
     * Hapus produk dari inventaris.
     * DELETE /api/v1/admin/products/{id}
     *
     * Dilindungi: tidak bisa hapus produk yang sudah masuk transaction_details
     * agar integritas riwayat keuangan tetap terjaga.
     */
    public function destroy(Product $product): JsonResponse
    {
        if ($product->transactionDetails()->exists()) {
            return response()->json([
                'message' => 'Produk tidak dapat dihapus karena sudah tercatat dalam riwayat transaksi. ' .
                             'Nonaktifkan produk dengan mengatur is_available = false.',
            ], 422);
        }

        $product->delete();

        return response()->json([
            'message' => 'Produk "' . $product->name . '" berhasil dihapus dari inventaris.',
        ]);
    }
}

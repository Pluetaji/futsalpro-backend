<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name'         => 'Air Mineral (600ml)',
                'category'     => 'Minuman',
                'price'        => 5000.00,
                'stock'        => 100,
                'is_available' => true,
            ],
            [
                'name'         => 'Minuman Isotonik',
                'category'     => 'Minuman',
                'price'        => 8000.00,
                'stock'        => 60,
                'is_available' => true,
            ],
            [
                'name'         => 'Kopi Sachet',
                'category'     => 'Minuman',
                'price'        => 12000.00,
                'stock'        => 50,
                'is_available' => true,
            ],
            [
                'name'         => 'Sewa Bola Futsal',
                'category'     => 'Perlengkapan',
                'price'        => 15000.00,
                'stock'        => 10,
                'is_available' => true,
            ],
            [
                'name'         => 'Sewa Rompi (per set)',
                'category'     => 'Perlengkapan',
                'price'        => 50000.00,
                'stock'        => 8,
                'is_available' => true,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }

        $this->command->info('✅ ProductSeeder: 5 produk F&B & perlengkapan berhasil dibuat.');
    }
}

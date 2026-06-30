<?php

namespace Database\Seeders;

use App\Models\Court;
use Illuminate\Database\Seeder;

class CourtSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $courts = [
            [
                'name'           => 'Lapangan 1',
                'type'           => 'Sintetis',
                'description'    => 'Lapangan futsal indoor dengan rumput sintetis premium. Kapasitas 10 pemain.',
                'price_per_hour' => 150000.00,
                'status'         => 'active',
            ],
            [
                'name'           => 'Lapangan 2',
                'type'           => 'Sintetis',
                'description'    => 'Lapangan futsal indoor dengan pencahayaan LED penuh. Kapasitas 10 pemain.',
                'price_per_hour' => 150000.00,
                'status'         => 'active',
            ],
            [
                'name'           => 'Lapangan 3',
                'type'           => 'Vinyl',
                'description'    => 'Lapangan futsal dengan lantai vinyl anti-slip. Cocok untuk latihan teknik.',
                'price_per_hour' => 150000.00,
                'status'         => 'active',
            ],
            [
                'name'           => 'Lapangan 4',
                'type'           => 'Vinyl',
                'description'    => 'Lapangan futsal premium dengan tribun penonton. Ideal untuk turnamen.',
                'price_per_hour' => 150000.00,
                'status'         => 'active',
            ],
        ];

        foreach ($courts as $court) {
            Court::create($court);
        }

        $this->command->info('✅ CourtSeeder: 4 lapangan berhasil dibuat.');
    }
}

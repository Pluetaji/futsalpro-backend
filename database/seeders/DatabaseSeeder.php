<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * Urutan pemanggilan penting:
     * 1. UserSeeder    — tidak bergantung FK manapun
     * 2. CourtSeeder   — tidak bergantung FK manapun
     * 3. ProductSeeder — tidak bergantung FK manapun
     */
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            CourtSeeder::class,
            ProductSeeder::class,
        ]);
    }
}

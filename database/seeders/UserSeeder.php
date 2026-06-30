<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // ── Admin Account ──────────────────────────────────────────
        User::updateOrCreate(
            ['email' => 'admin@futsalpro.id'],
            [
                'name'              => 'Budi Santoso',
                'email'             => 'admin@futsalpro.id',
                'password'          => Hash::make('admin123'),
                'role'              => 'admin',
                'email_verified_at' => now(),
            ]
        );

        // ── Customer Account ───────────────────────────────────────
        User::updateOrCreate(
            ['email' => 'customer@futsalpro.id'],
            [
                'name'              => 'Dheka Ananda',
                'email'             => 'customer@futsalpro.id',
                'password'          => Hash::make('customer123'),
                'role'              => 'customer',
                'email_verified_at' => now(),
            ]
        );

        $this->command->info('✅ UserSeeder: 1 Admin & 1 Customer berhasil dibuat.');
        $this->command->table(
            ['Role', 'Nama', 'Email', 'Password (plain)'],
            [
                ['Admin',    'Budi Santoso', 'admin@futsalpro.id',    'admin123'],
                ['Customer', 'Dheka Ananda', 'customer@futsalpro.id', 'customer123'],
            ]
        );
    }
}

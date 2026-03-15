<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Create basic admin account for system management
        User::create([
            'name' => 'System Admin',
            'email' => 'admin@hospital.com',
            'password' => Hash::make('admin123'),
            'role' => User::ROLE_ADMIN,
        ]);

        // Create a sample doctor account
        User::create([
            'name' => 'Dr. John Smith',
            'email' => 'doctor@hospital.com',
            'password' => Hash::make('doctor123'),
            'role' => User::ROLE_DOCTOR,
            'specialization' => 'General Medicine',
            'license_number' => 'DOC001',
            'phone' => '+1234567890',
        ]);

        // Create a sample patient account
        User::create([
            'name' => 'Jane Doe',
            'email' => 'patient@hospital.com',
            'password' => Hash::make('patient123'),
            'role' => User::ROLE_PATIENT,
            'phone' => '+1234567891',
            'date_of_birth' => '1990-01-01',
            'gender' => 'female',
        ]);

        // Create another patient account - Marge
        User::create([
            'name' => 'marge',
            'email' => 'marge@hospital.com',
            'password' => Hash::make('password'),
            'role' => User::ROLE_PATIENT,
            'phone' => '+1234567894',
            'date_of_birth' => '1985-05-15',
            'gender' => 'female',
        ]);

        // Create a sample staff account
        User::create([
            'name' => 'Staff Member',
            'email' => 'staff@hospital.com',
            'password' => Hash::make('staff123'),
            'role' => User::ROLE_STAFF,
            'phone' => '+1234567892',
        ]);

        // Create a sample EHO account
        User::create([
            'name' => 'EHO Officer',
            'email' => 'eho@hospital.com',
            'password' => Hash::make('eho123'),
            'role' => User::ROLE_EHO,
            'phone' => '+1234567893',
        ]);
    }
}
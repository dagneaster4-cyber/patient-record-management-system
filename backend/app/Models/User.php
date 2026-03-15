<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'phone',
        'address',
        'date_of_birth',
        'gender',
        'specialization', // for doctors
        'license_number', // for doctors and EHOs
        'experience_years', // for doctors
        'department', // for staff and admin
        'position', // for staff
        'employee_id', // for staff
        'certification', // for EHO
        'region', // for EHO
        'admin_level', // for admin
        'access_code', // for admin
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'date_of_birth' => 'date',
    ];

    // Role constants
    const ROLE_ADMIN = 'admin';
    const ROLE_DOCTOR = 'doctor';
    const ROLE_PATIENT = 'patient';
    const ROLE_STAFF = 'staff';
    const ROLE_EHO = 'eho';

    public function isAdmin()
    {
        return $this->role === self::ROLE_ADMIN;
    }

    public function isDoctor()
    {
        return $this->role === self::ROLE_DOCTOR;
    }

    public function isPatient()
    {
        return $this->role === self::ROLE_PATIENT;
    }

    public function isStaff()
    {
        return $this->role === self::ROLE_STAFF;
    }

    public function isEHO()
    {
        return $this->role === self::ROLE_EHO;
    }

    // Relationships
    public function appointments()
    {
        if ($this->isPatient()) {
            return $this->hasMany(Appointment::class, 'patient_id');
        }
        if ($this->isDoctor()) {
            return $this->hasMany(Appointment::class, 'doctor_id');
        }
        return null;
    }

    public function medicalRecords()
    {
        return $this->hasMany(MedicalRecord::class, 'patient_id');
    }

    public function payments()
    {
        return $this->hasMany(Payment::class, 'patient_id');
    }
}
<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\EHOController;
use App\Http\Controllers\PatientController;
use App\Http\Controllers\StaffController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

// Test route for debugging
Route::get('/test-auth', function() {
    $user = User::where('email', 'patient@hospital.com')->first();
    if (!$user) {
        return response()->json(['error' => 'User not found']);
    }
    
    $passwordCheck = Hash::check('patient123', $user->password);
    
    return response()->json([
        'user_exists' => true,
        'email' => $user->email,
        'role' => $user->role,
        'password_correct' => $passwordCheck,
        'stored_hash' => substr($user->password, 0, 20) . '...',
    ]);
});

// Test CORS and connectivity
Route::get('/test-cors', function() {
    return response()->json([
        'message' => 'CORS test successful',
        'timestamp' => now(),
        'server' => 'Laravel'
    ]);
});

// Public routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Admin routes (accessible to all authenticated users)
    Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
        Route::post('/register-doctor', [AdminController::class, 'registerDoctor']);
        Route::post('/register-staff', [AdminController::class, 'registerStaff']);
        Route::get('/doctors', [AdminController::class, 'getDoctors']);
        Route::get('/staff', [AdminController::class, 'getStaff']);
        Route::delete('/staff/{id}', [AdminController::class, 'deleteStaff']);
        Route::delete('/doctor/{id}', [AdminController::class, 'deleteDoctor']);
    });

    // Doctor routes
    Route::middleware('role:doctor')->prefix('doctor')->group(function () {
        Route::get('/schedule', [DoctorController::class, 'getSchedule']);
        Route::get('/patient/{patientId}/history', [DoctorController::class, 'getPatientHistory']);
        Route::post('/medical-record', [DoctorController::class, 'createMedicalRecord']);
        Route::put('/medical-record/{recordId}', [DoctorController::class, 'updateMedicalRecord']);
    });

    // Patient routes
    Route::middleware('role:patient')->prefix('patient')->group(function () {
        Route::get('/doctors', [PatientController::class, 'getDoctors']);
        Route::post('/appointment', [PatientController::class, 'bookAppointment']);
        Route::get('/appointments', [PatientController::class, 'getAppointments']);
        Route::put('/appointment/{id}/cancel', [PatientController::class, 'cancelAppointment']);
        Route::get('/medical-history', [PatientController::class, 'getMedicalHistory']);
        Route::get('/prescriptions', [PatientController::class, 'getPrescriptions']);
        Route::post('/payment', [PatientController::class, 'makePayment']);
        Route::get('/payments', [PatientController::class, 'getPayments']);
    });

    // Staff routes
    Route::middleware('role:staff')->prefix('staff')->group(function () {
        Route::get('/payments/pending', [StaffController::class, 'getPendingPayments']);
        Route::put('/payment/{paymentId}/process', [StaffController::class, 'processPayment']);
        Route::get('/payments', [StaffController::class, 'getAllPayments']);
        Route::get('/payments/stats', [StaffController::class, 'getPaymentStats']);
    });

    // EHO routes
    Route::middleware('role:eho')->prefix('eho')->group(function () {
        Route::get('/dashboard', [EHOController::class, 'getDashboard']);
        Route::get('/patients', [EHOController::class, 'getPatients']);
        Route::get('/chat/{patientId}', [EHOController::class, 'getChatHistory']);
        Route::post('/chat/{patientId}', [EHOController::class, 'sendMessage']);
        Route::get('/chats', [EHOController::class, 'getActiveChats']);
        Route::get('/appointments', [EHOController::class, 'getAppointments']);
        Route::put('/appointment/{id}/cancel', [EHOController::class, 'cancelAppointment']);
        Route::get('/patient/{patientId}/medical-history', [EHOController::class, 'getPatientMedicalHistory']);
        Route::get('/referrals', [EHOController::class, 'getReferrals']);
        Route::post('/referrals', [EHOController::class, 'createReferral']);
        Route::get('/patient/{patientId}/records', [EHOController::class, 'getPatientRecords']);
    });
});
<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\Payment;
use App\Models\User;
use Illuminate\Http\Request;

class PatientController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    public function bookAppointment(Request $request)
    {
        $request->validate([
            'doctor_id' => 'required|exists:users,id',
            'appointment_date' => 'required|date|after:today',
            'appointment_time' => 'required|date_format:H:i',
            'reason' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        // Check if doctor exists and has doctor role
        $doctor = User::where('id', $request->doctor_id)
            ->where('role', User::ROLE_DOCTOR)
            ->firstOrFail();

        $appointment = Appointment::create([
            'patient_id' => $request->user()->id,
            'doctor_id' => $request->doctor_id,
            'appointment_date' => $request->appointment_date,
            'appointment_time' => $request->appointment_time,
            'reason' => $request->reason,
            'notes' => $request->notes,
        ]);

        return response()->json([
            'message' => 'Appointment booked successfully',
            'appointment' => $appointment->load('doctor')
        ], 201);
    }

    public function getAppointments(Request $request)
    {
        $appointments = Appointment::with(['doctor'])
            ->where('patient_id', $request->user()->id)
            ->orderBy('appointment_date', 'desc')
            ->get();

        return response()->json($appointments);
    }

    public function makePayment(Request $request)
    {
        $request->validate([
            'appointment_id' => 'nullable|exists:appointments,id',
            'amount' => 'required|numeric|min:0',
            'payment_method' => 'required|in:cash,card,bank_transfer,insurance',
            'transaction_id' => 'nullable|string',
        ]);

        $payment = Payment::create([
            'patient_id' => $request->user()->id,
            'appointment_id' => $request->appointment_id,
            'amount' => $request->amount,
            'payment_method' => $request->payment_method,
            'transaction_id' => $request->transaction_id,
            'status' => Payment::STATUS_PENDING,
        ]);

        return response()->json([
            'message' => 'Payment initiated successfully',
            'payment' => $payment
        ], 201);
    }

    public function getPayments(Request $request)
    {
        $payments = Payment::with(['appointment.doctor'])
            ->where('patient_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($payments);
    }

    public function getDoctors()
    {
        $doctors = User::where('role', User::ROLE_DOCTOR)
            ->select('id', 'name', 'specialization', 'email')
            ->get();

        return response()->json($doctors);
    }

    public function cancelAppointment(Request $request, $id)
    {
        $appointment = Appointment::where('id', $id)
            ->where('patient_id', $request->user()->id)
            ->firstOrFail();

        // Only allow cancellation of pending appointments
        if ($appointment->status !== 'pending') {
            return response()->json([
                'message' => 'Only pending appointments can be cancelled'
            ], 400);
        }

        $appointment->update(['status' => 'cancelled']);

        return response()->json([
            'message' => 'Appointment cancelled successfully',
            'appointment' => $appointment->load('doctor')
        ]);
    }

    public function getMedicalHistory(Request $request)
    {
        // This would typically fetch from a medical_records table
        // For now, return empty array - implement when medical records table is ready
        return response()->json([]);
    }

    public function getPrescriptions(Request $request)
    {
        // This would typically fetch from a prescriptions table
        // For now, return empty array - implement when prescriptions table is ready
        return response()->json([]);
    }
}
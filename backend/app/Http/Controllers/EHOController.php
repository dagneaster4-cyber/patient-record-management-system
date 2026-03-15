<?php

namespace App\Http\Controllers;

use App\Models\Chat;
use App\Models\User;
use Illuminate\Http\Request;

class EHOController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    public function getDashboard()
    {
        $stats = [
            'total_patients' => User::where('role', User::ROLE_PATIENT)->count(),
            'active_chats' => Chat::where('eho_id', auth()->id())
                ->distinct('patient_id')
                ->count(),
            'unread_messages' => Chat::where('eho_id', auth()->id())
                ->where('sender_type', Chat::SENDER_PATIENT)
                ->where('is_read', false)
                ->count(),
        ];

        return response()->json($stats);
    }

    public function getPatients()
    {
        $patients = User::where('role', User::ROLE_PATIENT)
            ->select('id', 'name', 'email', 'phone', 'created_at')
            ->get();

        return response()->json($patients);
    }

    public function getChatHistory($patientId)
    {
        $chats = Chat::with(['patient', 'eho'])
            ->where('patient_id', $patientId)
            ->where('eho_id', auth()->id())
            ->orderBy('created_at', 'asc')
            ->get();

        // Mark messages as read
        Chat::where('patient_id', $patientId)
            ->where('eho_id', auth()->id())
            ->where('sender_type', Chat::SENDER_PATIENT)
            ->where('is_read', false)
            ->update(['is_read' => true]);

        return response()->json($chats);
    }

    public function sendMessage(Request $request, $patientId)
    {
        $request->validate([
            'message' => 'required|string',
        ]);

        // Verify patient exists
        User::where('id', $patientId)
            ->where('role', User::ROLE_PATIENT)
            ->firstOrFail();

        $chat = Chat::create([
            'patient_id' => $patientId,
            'eho_id' => auth()->id(),
            'message' => $request->message,
            'sender_type' => Chat::SENDER_EHO,
        ]);

        return response()->json([
            'message' => 'Message sent successfully',
            'chat' => $chat->load(['patient', 'eho'])
        ], 201);
    }

    public function getActiveChats()
    {
        $chats = Chat::with(['patient'])
            ->where('eho_id', auth()->id())
            ->select('patient_id')
            ->distinct()
            ->get()
            ->map(function ($chat) {
                $lastMessage = Chat::where('patient_id', $chat->patient_id)
                    ->where('eho_id', auth()->id())
                    ->latest()
                    ->first();
                
                $unreadCount = Chat::where('patient_id', $chat->patient_id)
                    ->where('eho_id', auth()->id())
                    ->where('sender_type', Chat::SENDER_PATIENT)
                    ->where('is_read', false)
                    ->count();

                return [
                    'patient' => $chat->patient,
                    'last_message' => $lastMessage,
                    'unread_count' => $unreadCount,
                ];
            });

        return response()->json($chats);
    }

    public function getAppointments()
    {
        $appointments = \App\Models\Appointment::with(['patient', 'doctor'])
            ->orderBy('appointment_date', 'desc')
            ->get();

        return response()->json($appointments);
    }

    public function cancelAppointment(Request $request, $id)
    {
        $appointment = \App\Models\Appointment::findOrFail($id);

        // Only allow cancellation of pending appointments
        if ($appointment->status !== 'pending') {
            return response()->json([
                'message' => 'Only pending appointments can be cancelled'
            ], 400);
        }

        $appointment->update(['status' => 'cancelled']);

        return response()->json([
            'message' => 'Appointment cancelled successfully',
            'appointment' => $appointment->load(['patient', 'doctor'])
        ]);
    }

    public function getPatientMedicalHistory($patientId)
    {
        // Verify patient exists
        User::where('id', $patientId)
            ->where('role', User::ROLE_PATIENT)
            ->firstOrFail();

        // This would typically fetch from a medical_records table
        // For now, return empty array - implement when medical records table is ready
        return response()->json([]);
    }

    public function getReferrals()
    {
        // This would fetch from a referrals table
        // For now, return empty array
        return response()->json([]);
    }

    public function createReferral(Request $request)
    {
        $request->validate([
            'patient_id' => 'required|exists:users,id',
            'doctor_id' => 'required|exists:users,id',
            'reason' => 'required|string',
            'notes' => 'nullable|string',
        ]);

        // This would create a referral in the database
        // For now, just return success
        return response()->json([
            'message' => 'Referral created successfully'
        ], 201);
    }

    public function getPatientRecords($patientId)
    {
        // Verify patient exists
        User::where('id', $patientId)
            ->where('role', User::ROLE_PATIENT)
            ->firstOrFail();

        // This would fetch patient records from database
        // For now, return empty array
        return response()->json([]);
    }
}
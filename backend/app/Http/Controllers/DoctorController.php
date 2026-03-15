<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use App\Models\MedicalRecord;
use App\Models\User;
use Illuminate\Http\Request;

class DoctorController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    public function getSchedule(Request $request)
    {
        $appointments = Appointment::with(['patient'])
            ->where('doctor_id', $request->user()->id)
            ->orderBy('appointment_date')
            ->orderBy('appointment_time')
            ->get();

        return response()->json($appointments);
    }

    public function getPatientHistory($patientId)
    {
        $patient = User::with(['medicalRecords.doctor', 'appointments.doctor'])
            ->where('role', User::ROLE_PATIENT)
            ->findOrFail($patientId);

        return response()->json($patient);
    }

    public function updateMedicalRecord(Request $request, $recordId)
    {
        $request->validate([
            'diagnosis' => 'nullable|string',
            'treatment' => 'nullable|string',
            'prescription' => 'nullable|string',
            'notes' => 'nullable|string',
            'vital_signs' => 'nullable|array',
            'allergies' => 'nullable|array',
            'medical_history' => 'nullable|array',
        ]);

        $record = MedicalRecord::where('doctor_id', $request->user()->id)
            ->findOrFail($recordId);

        $record->update($request->all());

        return response()->json([
            'message' => 'Medical record updated successfully',
            'record' => $record
        ]);
    }

    public function createMedicalRecord(Request $request)
    {
        $request->validate([
            'patient_id' => 'required|exists:users,id',
            'appointment_id' => 'nullable|exists:appointments,id',
            'diagnosis' => 'nullable|string',
            'treatment' => 'nullable|string',
            'prescription' => 'nullable|string',
            'notes' => 'nullable|string',
            'vital_signs' => 'nullable|array',
            'allergies' => 'nullable|array',
            'medical_history' => 'nullable|array',
        ]);

        $record = MedicalRecord::create([
            'patient_id' => $request->patient_id,
            'doctor_id' => $request->user()->id,
            'appointment_id' => $request->appointment_id,
            'diagnosis' => $request->diagnosis,
            'treatment' => $request->treatment,
            'prescription' => $request->prescription,
            'notes' => $request->notes,
            'vital_signs' => $request->vital_signs,
            'allergies' => $request->allergies,
            'medical_history' => $request->medical_history,
        ]);

        return response()->json([
            'message' => 'Medical record created successfully',
            'record' => $record
        ], 201);
    }
}
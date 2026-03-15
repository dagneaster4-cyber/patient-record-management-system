<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    public function registerDoctor(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'phone' => 'nullable|string',
            'specialization' => 'required|string',
            'license_number' => 'required|string|unique:users',
        ]);

        $doctor = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => User::ROLE_DOCTOR,
            'phone' => $request->phone,
            'specialization' => $request->specialization,
            'license_number' => $request->license_number,
        ]);

        return response()->json([
            'message' => 'Doctor registered successfully',
            'doctor' => $doctor
        ], 201);
    }

    public function registerStaff(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'phone' => 'nullable|string',
        ]);

        $staff = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => User::ROLE_STAFF,
            'phone' => $request->phone,
        ]);

        return response()->json([
            'message' => 'Staff registered successfully',
            'staff' => $staff
        ], 201);
    }

    public function getDoctors()
    {
        $doctors = User::where('role', User::ROLE_DOCTOR)->get();
        return response()->json($doctors);
    }

    public function getStaff()
    {
        $staff = User::where('role', User::ROLE_STAFF)->get();
        return response()->json($staff);
    }

    public function deleteStaff($id)
    {
        $staff = User::where('id', $id)
            ->where('role', User::ROLE_STAFF)
            ->first();

        if (!$staff) {
            return response()->json(['message' => 'Staff member not found'], 404);
        }

        $staff->delete();

        return response()->json(['message' => 'Staff member deleted successfully']);
    }

    public function deleteDoctor($id)
    {
        $doctor = User::where('id', $id)
            ->where('role', User::ROLE_DOCTOR)
            ->first();

        if (!$doctor) {
            return response()->json(['message' => 'Doctor not found'], 404);
        }

        $doctor->delete();

        return response()->json(['message' => 'Doctor deleted successfully']);
    }
}
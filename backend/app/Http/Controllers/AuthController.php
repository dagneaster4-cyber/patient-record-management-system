<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $credentials = $request->only('email', 'password');
        
        // Debug logging
        \Log::info('Login attempt', ['email' => $credentials['email']]);
        
        if (!Auth::attempt($credentials)) {
            \Log::warning('Login failed', ['email' => $credentials['email']]);
            return response()->json([
                'message' => 'The provided credentials are incorrect.',
                'errors' => [
                    'email' => ['The provided credentials are incorrect.']
                ]
            ], 422);
        }

        $user = Auth::user();
        $token = $user->createToken('auth-token')->plainTextToken;

        \Log::info('Login successful', ['user_id' => $user->id, 'email' => $user->email]);

        return response()->json([
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'role' => 'required|in:patient,doctor,staff,eho,admin',
            'phone' => 'nullable|string',
            'address' => 'nullable|string',
            'date_of_birth' => 'nullable|date',
            'gender' => 'nullable|in:male,female,other',
            // Doctor specific fields
            'specialization' => 'nullable|string',
            'license_number' => 'nullable|string',
            'experience_years' => 'nullable|integer',
            // Staff specific fields
            'department' => 'nullable|string',
            'position' => 'nullable|string',
            'employee_id' => 'nullable|string',
            // EHO specific fields
            'certification' => 'nullable|string',
            'region' => 'nullable|string',
            // Admin specific fields
            'admin_level' => 'nullable|string',
            'access_code' => 'nullable|string',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => $request->role,
            'phone' => $request->phone,
            'address' => $request->address,
            'date_of_birth' => $request->date_of_birth,
            'gender' => $request->gender,
            'specialization' => $request->specialization,
            'license_number' => $request->license_number,
            'experience_years' => $request->experience_years,
            'department' => $request->department,
            'position' => $request->position,
            'employee_id' => $request->employee_id,
            'certification' => $request->certification,
            'region' => $request->region,
            'admin_level' => $request->admin_level,
            'access_code' => $request->access_code,
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Logged out successfully']);
    }

    public function me(Request $request)
    {
        return response()->json($request->user());
    }
}
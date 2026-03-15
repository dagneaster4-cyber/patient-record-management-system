<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use Illuminate\Http\Request;

class StaffController extends Controller
{
    public function __construct()
    {
        $this->middleware('auth:sanctum');
    }

    public function getPendingPayments()
    {
        $payments = Payment::with(['patient', 'appointment.doctor'])
            ->where('status', Payment::STATUS_PENDING)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($payments);
    }

    public function processPayment(Request $request, $paymentId)
    {
        $request->validate([
            'status' => 'required|in:completed,failed',
            'notes' => 'nullable|string',
        ]);

        $payment = Payment::findOrFail($paymentId);

        $payment->update([
            'status' => $request->status,
            'processed_by' => $request->user()->id,
            'notes' => $request->notes,
        ]);

        return response()->json([
            'message' => 'Payment processed successfully',
            'payment' => $payment->load(['patient', 'appointment.doctor'])
        ]);
    }

    public function getAllPayments()
    {
        $payments = Payment::with(['patient', 'appointment.doctor', 'processedBy'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($payments);
    }

    public function getPaymentStats()
    {
        $stats = [
            'total_payments' => Payment::count(),
            'pending_payments' => Payment::where('status', Payment::STATUS_PENDING)->count(),
            'completed_payments' => Payment::where('status', Payment::STATUS_COMPLETED)->count(),
            'failed_payments' => Payment::where('status', Payment::STATUS_FAILED)->count(),
            'total_amount' => Payment::where('status', Payment::STATUS_COMPLETED)->sum('amount'),
        ];

        return response()->json($stats);
    }
}
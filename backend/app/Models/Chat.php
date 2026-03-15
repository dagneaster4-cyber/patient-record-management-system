<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Chat extends Model
{
    use HasFactory;

    protected $fillable = [
        'patient_id',
        'eho_id',
        'message',
        'sender_type',
        'is_read',
    ];

    protected $casts = [
        'is_read' => 'boolean',
    ];

    // Sender type constants
    const SENDER_PATIENT = 'patient';
    const SENDER_EHO = 'eho';

    public function patient()
    {
        return $this->belongsTo(User::class, 'patient_id');
    }

    public function eho()
    {
        return $this->belongsTo(User::class, 'eho_id');
    }
}
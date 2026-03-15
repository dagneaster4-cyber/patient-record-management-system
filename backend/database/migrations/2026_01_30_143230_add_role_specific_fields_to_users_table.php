<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Doctor specific fields
            $table->integer('experience_years')->nullable();
            
            // Staff specific fields
            $table->string('department')->nullable();
            $table->string('position')->nullable();
            $table->string('employee_id')->nullable();
            
            // EHO specific fields
            $table->string('certification')->nullable();
            $table->string('region')->nullable();
            
            // Admin specific fields
            $table->string('admin_level')->nullable();
            $table->string('access_code')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'experience_years',
                'department',
                'position',
                'employee_id',
                'certification',
                'region',
                'admin_level',
                'access_code'
            ]);
        });
    }
};

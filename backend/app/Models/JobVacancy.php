<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class JobVacancy extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'department',
        'location',
        'employment_type',
        'description',
        'requirements',
        'responsibilities',
        'application_deadline',
        'status',
        'display_order',
    ];

    protected $casts = [
        'application_deadline' => 'date',
    ];
}

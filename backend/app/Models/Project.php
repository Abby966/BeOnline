<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'title',
        'client',
        'year',
        'category',
        'description',
        'status',
        'completed_at',
        'status_started_at',
    ];

    protected $casts = [
        'year' => 'integer',
        'completed_at' => 'datetime',
        'status_started_at' => 'datetime',
    ];
}
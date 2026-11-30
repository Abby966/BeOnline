<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Testimonial extends Model
{
    protected $fillable = [
        'organization',
        'company_logo_path',
        'sector',
        'text',
        'is_published',
        'sort_order',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'sort_order' => 'integer',
    ];

    protected $appends = ['company_logo_url'];

    public function getCompanyLogoUrlAttribute(): ?string
    {
        return $this->company_logo_path
            ? Storage::disk('public')->url($this->company_logo_path)
            : null;
    }
}
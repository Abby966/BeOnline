<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PartnerInquiry extends Model
{
    use HasFactory;

    protected $table = 'partner_inquiries';

    protected $fillable = [
        'company_name',
        'website',
        'country_city',
        'address',
        'business_email',
        'contact_name',
        'contact_title',
        'business_phone',
        'industry',
        'category',
        'technologies',
        'value',
        'certifications',
        'document_path',
        'consent',
    ];

    protected $casts = [
        'consent' => 'boolean',
    ];
}
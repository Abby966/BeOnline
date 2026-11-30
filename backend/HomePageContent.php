<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class HomepageContent extends Model
{
    protected $fillable = [
        'hero_eyebrow',
        'hero_title',
        'hero_subtitle',
        'hero_description',

        'primary_cta_text',
        'primary_cta_url',
        'secondary_cta_text',
        'secondary_cta_url',

        'video_path',

        'stat_projects',
        'stat_years',
        'stat_partners',
        'stats_heading',

        'services_title',
        'services_subtitle',

        'global_presence_title',
        'global_presence_description',

        'customers_title',

        'partners_title',
        'partners_subtitle',

        'about_eyebrow',
        'about_title',
        'about_description',

        'final_cta_title',
        'final_cta_button_text',
        'final_cta_button_url',
    ];

    protected $appends = ['video_url'];

    public function getVideoUrlAttribute(): ?string
    {
        return $this->video_path
            ? Storage::disk('public')->url($this->video_path)
            : null;
    }
}

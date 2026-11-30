<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Client extends Model
{
    protected $fillable = [
        'client_sector_id',
        'name',
        'detail',
        'is_published',
        'sort_order',
    ];

    protected $casts = [
        'is_published' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function sector(): BelongsTo
    {
        return $this->belongsTo(ClientSector::class, 'client_sector_id');
    }
}
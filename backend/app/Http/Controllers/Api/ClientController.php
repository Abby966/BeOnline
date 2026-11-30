<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ClientSector;

class ClientController extends Controller
{
    public function index()
    {
        $sectors = ClientSector::where('is_published', true)
            ->with(['clients' => function ($query) {
                $query->where('is_published', true)
                    ->orderBy('sort_order')
                    ->orderBy('id');
            }])
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->filter(fn ($sector) => $sector->clients->isNotEmpty())
            ->values();

        return response()->json([
            'success' => true,
            'data' => $sectors,
        ]);
    }
}
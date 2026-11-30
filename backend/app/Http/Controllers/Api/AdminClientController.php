<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;

class AdminClientController extends Controller
{

    public function adminIndex(Request $request)
    {
        $query = Client::with('sector');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'LIKE', "%{$search}%")
                  ->orWhere('detail', 'LIKE', "%{$search}%")
                  ->orWhereHas('sector', function ($sector) use ($search) {
                      $sector->where('name', 'LIKE', "%{$search}%");
                  });
            });
        }

        if ($request->filled('sector_id')) {
            $query->where('client_sector_id', $request->input('sector_id'));
        }

        if ($request->has('is_published') && $request->input('is_published') !== '') {
            $query->where('is_published', filter_var(
                $request->input('is_published'), FILTER_VALIDATE_BOOLEAN
            ));
        }

        $allowed = ['name', 'detail', 'sort_order', 'created_at'];
        $sort = in_array($request->input('sort_by'), $allowed, true)
            ? $request->input('sort_by') : null;
        $direction = $request->input('sort_dir') === 'desc' ? 'desc' : 'asc';

        $query->orderBy('client_sector_id')
              ->orderBy($sort ?? 'sort_order', $direction);

        $page = $query->paginate(min(max((int) $request->input('per_page', 20), 1), 100));

        return response()->json([
            'success' => true,
            'data' => $page->items(),
            'meta' => [
                'current_page' => $page->currentPage(),
                'last_page' => $page->lastPage(),
                'per_page' => $page->perPage(),
                'total' => $page->total(),
            ],
        ]);
    }

    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => Client::with('sector')
                ->orderBy('client_sector_id')
                ->orderBy('sort_order')
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_sector_id' => 'required|exists:client_sectors,id',
            'name' => 'required|string|max:255',
            'detail' => 'nullable|string|max:255',
            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $client = Client::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Organization created successfully.',
            'data' => $client->load('sector'),
        ], 201);
    }

    public function update(Request $request, Client $client)
    {
        $validated = $request->validate([
            'client_sector_id' => 'required|exists:client_sectors,id',
            'name' => 'required|string|max:255',
            'detail' => 'nullable|string|max:255',
            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $client->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Organization updated successfully.',
            'data' => $client->fresh()->load('sector'),
        ]);
    }

    public function destroy(Client $client)
    {
        $client->delete();

        return response()->json([
            'success' => true,
            'message' => 'Organization deleted successfully.',
        ]);
    }
}
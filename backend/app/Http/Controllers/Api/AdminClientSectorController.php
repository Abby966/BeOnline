<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ClientSector;
use Illuminate\Http\Request;

class AdminClientSectorController extends Controller
{

    public function adminIndex(Request $request)
    {
        $query = ClientSector::withCount('clients');

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'LIKE', "%{$search}%")
                  ->orWhere('description', 'LIKE', "%{$search}%");
            });
        }

        if ($request->has('is_published') && $request->input('is_published') !== '') {
            $query->where('is_published', filter_var(
                $request->input('is_published'), FILTER_VALIDATE_BOOLEAN
            ));
        }

        if ($request->has('has_clients') && $request->input('has_clients') !== '') {
            $hasClients = filter_var($request->input('has_clients'), FILTER_VALIDATE_BOOLEAN);
            $query->has('clients', $hasClients ? '>=' : '=', $hasClients ? 1 : 0);
        }

        $allowed = ['name', 'sort_order', 'created_at'];
        $sort = in_array($request->input('sort_by'), $allowed, true)
            ? $request->input('sort_by') : null;
        $direction = $request->input('sort_dir') === 'desc' ? 'desc' : 'asc';

        $query->orderBy($sort ?? 'sort_order', $direction)
              ->orderBy('id');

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
            'data' => ClientSector::withCount('clients')
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:client_sectors,name',
            'description' => 'nullable|string',
            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $sector = ClientSector::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Sector created successfully.',
            'data' => $sector,
        ], 201);
    }

    public function update(Request $request, ClientSector $clientSector)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:client_sectors,name,' . $clientSector->id,
            'description' => 'nullable|string',
            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $clientSector->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Sector updated successfully.',
            'data' => $clientSector->fresh(),
        ]);
    }

    public function destroy(ClientSector $clientSector)
    {
        $clientSector->delete();

        return response()->json([
            'success' => true,
            'message' => 'Sector and its organizations deleted successfully.',
        ]);
    }
}
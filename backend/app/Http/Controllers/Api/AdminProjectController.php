<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;

class AdminProjectController extends Controller
{

    public function adminIndex(Request $request)
    {
        $query = Project::query();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'LIKE', "%{$search}%")
                  ->orWhere('client', 'LIKE', "%{$search}%")
                  ->orWhere('description', 'LIKE', "%{$search}%");
            });
        }

        foreach (['category', 'status', 'year'] as $field) {
            if ($request->filled($field)) {
                $query->where($field, $request->input($field));
            }
        }

        $allowed = ['title', 'client', 'category', 'year', 'status', 'created_at'];
        $sort = in_array($request->input('sort_by'), $allowed, true)
            ? $request->input('sort_by') : null;
        $direction = $request->input('sort_dir') === 'asc' ? 'asc' : 'desc';

        if ($sort) {
            $query->orderBy($sort, $direction);
        } else {
            $query->orderByRaw("CASE WHEN status = 'ongoing' THEN 0 ELSE 1 END")
                  ->latest();
        }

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
        $projects = Project::orderByRaw(
            "CASE WHEN status = 'ongoing' THEN 0 ELSE 1 END"
        )->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $projects,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'client' => 'required|string|max:255',
            'year' => 'nullable|integer|min:2000|max:2100',
            'category' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'nullable|in:ongoing,completed',
        ]);

        $status = $validated['status'] ?? 'ongoing';

        $project = Project::create([
            ...$validated,
            'status' => $status,
            'status_started_at' => now(),
            'completed_at' => $status === 'completed' ? now() : null,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Project created successfully.',
            'data' => $project,
        ], 201);
    }

    public function update(Request $request, Project $project)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'client' => 'required|string|max:255',
            'year' => 'nullable|integer|min:2000|max:2100',
            'category' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|in:ongoing,completed',
        ]);

        // Admin manually completes a project
        if (
            $validated['status'] === 'completed' &&
            $project->status !== 'completed'
        ) {
            $validated['completed_at'] = now();
        }

        // Admin reopens a completed project.
        // Restart its six-month countdown.
        if (
            $validated['status'] === 'ongoing' &&
            $project->status !== 'ongoing'
        ) {
            $validated['status_started_at'] = now();
            $validated['completed_at'] = null;
        }

        $project->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Project updated successfully.',
            'data' => $project->fresh(),
        ]);
    }

    public function destroy(Project $project)
    {
        $project->delete();

        return response()->json([
            'success' => true,
            'message' => 'Project deleted successfully.',
        ]);
    }
}

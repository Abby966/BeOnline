<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JobVacancy;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class AdminJobVacancyController extends Controller
{    // List published vacancies for the public website
public function publicIndex()
{
    return response()->json([
        'success' => true,
        'data' => JobVacancy::where('status', 'published')
            ->where(function ($query) {
                $query->whereNull('application_deadline')
                    ->orWhereDate('application_deadline', '>=', now()->toDateString());
            })
            ->orderBy('display_order')
            ->latest()
            ->get(),
    ]);
}
    // List all vacancies for admin
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => JobVacancy::orderBy('display_order')
                ->latest()

                ->get(),
        ]);
    }

    // Create a vacancy
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:job_vacancies,slug',
            'department' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'employment_type' => 'nullable|string|max:100',
            'description' => 'required|string',
            'requirements' => 'nullable|string',
            'responsibilities' => 'nullable|string',
            'application_deadline' => 'nullable|date',
            'status' => 'nullable|in:draft,published',
            'display_order' => 'nullable|integer|min:0',
        ]);

        $validated['slug'] = Str::slug(
            $validated['slug'] ?? $validated['title']
        );

        if (JobVacancy::where('slug', $validated['slug'])->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'A vacancy with this URL slug already exists.',
            ], 422);
        }

        $vacancy = JobVacancy::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Job vacancy created successfully.',
            'data' => $vacancy,
        ], 201);
    }

    // Update a vacancy
    public function update(Request $request, JobVacancy $jobVacancy)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'slug' => [
                'sometimes',
                'nullable',
                'string',
                'max:255',
                Rule::unique('job_vacancies', 'slug')->ignore($jobVacancy->id),
            ],
            'department' => 'sometimes|nullable|string|max:255',
            'location' => 'sometimes|nullable|string|max:255',
            'employment_type' => 'sometimes|nullable|string|max:100',
            'description' => 'sometimes|required|string',
            'requirements' => 'sometimes|nullable|string',
            'responsibilities' => 'sometimes|nullable|string',
            'application_deadline' => 'sometimes|nullable|date',
            'status' => 'sometimes|required|in:draft,published',
            'display_order' => 'sometimes|integer|min:0',
        ]);

        if (isset($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['slug']);
        }

        $jobVacancy->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Job vacancy updated successfully.',
            'data' => $jobVacancy->fresh(),
        ]);
    }

    // Delete a vacancy
    public function destroy(JobVacancy $jobVacancy)
    {
        $jobVacancy->delete();

        return response()->json([
            'success' => true,
            'message' => 'Job vacancy deleted successfully.',
        ]);
    }
}

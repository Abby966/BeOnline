<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AdminTestimonialController extends Controller
{
    /**
     * Admin: View all testimonials, including unpublished ones.
     */
    public function adminIndex(Request $request)
    {
        $query = Testimonial::query();

        if ($request->filled('search')) {
            $search = $request->input('search');

            $query->where(function ($q) use ($search) {
                $q->where('organization', 'LIKE', "%{$search}%")
                  ->orWhere('text', 'LIKE', "%{$search}%");
            });
        }

        if ($request->filled('sector')) {
            $query->where('sector', $request->input('sector'));
        }

        if (
            $request->has('is_published') &&
            $request->input('is_published') !== ''
        ) {
            $query->where(
                'is_published',
                filter_var(
                    $request->input('is_published'),
                    FILTER_VALIDATE_BOOLEAN
                )
            );
        }

        $allowed = [
            'organization',
            'sector',
            'sort_order',
            'created_at'
        ];

        $sort = in_array($request->input('sort_by'), $allowed, true)
            ? $request->input('sort_by')
            : 'sort_order';

        $direction = $request->input('sort_dir') === 'desc'
            ? 'desc'
            : 'asc';

        $query->orderBy($sort, $direction)
              ->orderBy('id');

        $page = $query->paginate(
            min(max((int) $request->input('per_page', 20), 1), 100)
        );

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

    /**
     * Create a testimonial.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'organization' => 'required|string|max:255',
            'sector' => 'required|string|max:255',
            'text' => 'required|string',
            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
            'logo' => 'nullable|file|mimes:jpg,jpeg,png,webp,svg|max:2048',
        ]);

        $logoPath = null;

        try {
            if ($request->hasFile('logo')) {
                $logoPath = $request->file('logo')
                    ->store('testimonials', 'public');

                if (!$logoPath) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Logo upload failed.',
                    ], 500);
                }

                $validated['company_logo_path'] = $logoPath;
            }

            unset($validated['logo']);

            $testimonial = Testimonial::create($validated);

            return response()->json([
                'success' => true,
                'message' => 'Testimonial created successfully.',
                'data' => $testimonial->fresh(),
            ], 201);

        } catch (\Throwable $e) {
            if ($logoPath) {
                Storage::disk('public')->delete($logoPath);
            }

            report($e);

            return response()->json([
                'success' => false,
                'message' => 'Could not create testimonial.',
            ], 500);
        }
    }

    /**
     * Update a testimonial.
     */
    public function update(Request $request, Testimonial $testimonial)
    {
        $validated = $request->validate([
            'organization' => 'required|string|max:255',
            'sector' => 'required|string|max:255',
            'text' => 'required|string',
            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
            'logo' => 'nullable|file|mimes:jpg,jpeg,png,webp,svg|max:2048',
            'remove_logo' => 'sometimes|boolean',
        ]);

        $oldLogoPath = $testimonial->company_logo_path;
        $newLogoPath = null;

        try {
            if ($request->hasFile('logo')) {
                $newLogoPath = $request->file('logo')
                    ->store('testimonials', 'public');

                if (!$newLogoPath) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Logo upload failed.',
                    ], 500);
                }

                $validated['company_logo_path'] = $newLogoPath;

            } elseif ($request->boolean('remove_logo')) {
                $validated['company_logo_path'] = null;
            }

            unset($validated['logo'], $validated['remove_logo']);

            $testimonial->update($validated);

            // Delete old logo only after the database update succeeds.
            if (
                $oldLogoPath &&
                $oldLogoPath !== $testimonial->company_logo_path
            ) {
                Storage::disk('public')->delete($oldLogoPath);
            }

            return response()->json([
                'success' => true,
                'message' => 'Testimonial updated successfully.',
                'data' => $testimonial->fresh(),
            ]);

        } catch (\Throwable $e) {
            if ($newLogoPath) {
                Storage::disk('public')->delete($newLogoPath);
            }

            report($e);

            return response()->json([
                'success' => false,
                'message' => 'Could not update testimonial.',
            ], 500);
        }
    }

    /**
     * Delete a testimonial and its logo.
     */
    public function destroy(Testimonial $testimonial)
    {
        try {
            $logoPath = $testimonial->company_logo_path;

            $testimonial->delete();

            if ($logoPath) {
                Storage::disk('public')->delete($logoPath);
            }

            return response()->json([
                'success' => true,
                'message' => 'Testimonial deleted successfully.',
            ]);

        } catch (\Throwable $e) {
            report($e);

            return response()->json([
                'success' => false,
                'message' => 'Could not delete testimonial.',
            ], 500);
        }
    }
}

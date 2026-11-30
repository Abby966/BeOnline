<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class AdminServiceController extends Controller
{
    private function normalizeListFields(Request $request): void
    {
        foreach (['benefits', 'features'] as $field) {
            $value = $request->input($field);

            if (is_string($value)) {
                $value = preg_split('/\r\n|\r|\n/', $value);
            }

            if (is_array($value)) {
                $value = array_values(array_filter(
                    array_map(
                        fn ($item) => trim((string) $item),
                        $value
                    ),
                    fn ($item) => $item !== ''
                ));
            }

            if ($value !== null) {
                $request->merge([$field => $value]);
            }
        }
    }

    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => Service::orderBy('sort_order')
                ->latest()
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $this->normalizeListFields($request);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:services,slug',

            'short_description' => 'nullable|string',
            'description' => 'nullable|string',
            'content' => 'nullable|string',

            'benefits' => 'nullable|array',
            'benefits.*' => 'string|max:2000',

            'features' => 'nullable|array',
            'features.*' => 'string|max:2000',

            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $validated['slug'] = !empty($validated['slug'])
            ? Str::slug($validated['slug'])
            : Str::slug($validated['title']);

        if (Service::where('slug', $validated['slug'])->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'This service URL slug already exists.',
            ], 422);
        }

        $service = Service::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Service created successfully.',
            'data' => $service,
        ], 201);
    }

    public function update(Request $request, Service $service)
    {
        $this->normalizeListFields($request);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('services', 'slug')->ignore($service->id),
            ],

            'short_description' => 'nullable|string',
            'description' => 'nullable|string',
            'content' => 'nullable|string',

            'benefits' => 'nullable|array',
            'benefits.*' => 'string|max:2000',

            'features' => 'nullable|array',
            'features.*' => 'string|max:2000',

            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $validated['slug'] = !empty($validated['slug'])
            ? Str::slug($validated['slug'])
            : Str::slug($validated['title']);

        $existingSlug = Service::where('slug', $validated['slug'])
            ->where('id', '!=', $service->id)
            ->exists();

        if ($existingSlug) {
            return response()->json([
                'success' => false,
                'message' => 'This service URL slug already exists.',
            ], 422);
        }

        $service->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Service updated successfully.',
            'data' => $service->fresh(),
        ]);
    }

    public function uploadImage(Request $request, Service $service)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);

        if ($service->image_path) {
            Storage::disk('public')->delete($service->image_path);
        }

        $service->image_path = $request->file('image')
            ->store('services', 'public');

        $service->save();

        return response()->json([
            'success' => true,
            'message' => 'Service image uploaded successfully.',
            'data' => $service->fresh(),
        ]);
    }

    public function destroy(Service $service)
    {
        if ($service->image_path) {
            Storage::disk('public')->delete($service->image_path);
        }

        $service->delete();

        return response()->json([
            'success' => true,
            'message' => 'Service deleted successfully.',
        ]);
    }
}


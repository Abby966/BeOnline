<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\News;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class AdminNewsController extends Controller
{
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => News::orderBy('sort_order')
                ->latest()
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:news,slug',
            'category' => 'nullable|string|max:255',
            'excerpt' => 'nullable|string',
            'content' => 'required|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'status' => 'sometimes|in:draft,published',
            'is_featured' => 'sometimes|boolean',
            'published_at' => 'nullable|date',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $validated['slug'] = $validated['slug']
            ?: Str::slug($validated['title']);

        if (News::where('slug', $validated['slug'])->exists()) {
            return response()->json([
                'success' => false,
                'message' => 'This URL slug already exists. Please choose another.',
            ], 422);
        }

        if ($request->hasFile('image')) {
            $validated['image_path'] = $request->file('image')
                ->store('news', 'public');
        }

        unset($validated['image']);

        $news = News::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'News article created successfully.',
            'data' => $news,
        ], 201);
    }

    public function update(Request $request, News $news)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('news', 'slug')->ignore($news->id),
            ],
            'category' => 'nullable|string|max:255',
            'excerpt' => 'nullable|string',
            'content' => 'required|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'remove_image' => 'sometimes|boolean',
            'status' => 'required|in:draft,published',
            'is_featured' => 'sometimes|boolean',
            'published_at' => 'nullable|date',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $validated['slug'] = $validated['slug']
            ?: Str::slug($validated['title']);

        if (
            $validated['status'] === 'published' &&
            empty($validated['published_at']) &&
            !$news->published_at
        ) {
            $validated['published_at'] = now();
        }

        if ($request->hasFile('image')) {
            if ($news->image_path) {
                Storage::disk('public')->delete($news->image_path);
            }

            $validated['image_path'] = $request->file('image')
                ->store('news', 'public');
        } elseif ($request->boolean('remove_image')) {
            if ($news->image_path) {
                Storage::disk('public')->delete($news->image_path);
            }

            $validated['image_path'] = null;
        }

        unset($validated['image'], $validated['remove_image']);

        $news->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'News article updated successfully.',
            'data' => $news->fresh(),
        ]);
    }

    public function destroy(News $news)
    {
        if ($news->image_path) {
            Storage::disk('public')->delete($news->image_path);
        }

        $news->delete();

        return response()->json([
            'success' => true,
            'message' => 'News article deleted successfully.',
        ]);
    }
}
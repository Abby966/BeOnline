<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class AdminGalleryController extends Controller
{
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => GalleryItem::orderBy('display_order')
                ->latest()
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'caption' => ['nullable', 'string'],
            'category' => ['nullable', 'string', 'max:100'],
            'alt_text' => ['nullable', 'string', 'max:255'],
            'status' => ['sometimes', Rule::in(['draft', 'published'])],
            'display_order' => ['sometimes', 'integer', 'min:0'],
            'published_at' => ['nullable', 'date'],
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $validated['image_path'] = $request->file('image')
            ->store('gallery', 'public');

        unset($validated['image']);

        if (($validated['status'] ?? 'draft') === 'published'
            && empty($validated['published_at'])) {
            $validated['published_at'] = now();
        }

        $item = GalleryItem::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Gallery item created successfully.',
            'data' => $item,
        ], 201);
    }

    public function update(Request $request, GalleryItem $galleryItem)
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'caption' => ['nullable', 'string'],
            'category' => ['nullable', 'string', 'max:100'],
            'alt_text' => ['nullable', 'string', 'max:255'],
            'status' => ['sometimes', Rule::in(['draft', 'published'])],
            'display_order' => ['sometimes', 'integer', 'min:0'],
            'published_at' => ['nullable', 'date'],
        ]);

        if (($validated['status'] ?? $galleryItem->status) === 'published'
            && empty($validated['published_at'])
            && !$galleryItem->published_at) {
            $validated['published_at'] = now();
        }

        $galleryItem->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Gallery item updated successfully.',
            'data' => $galleryItem->fresh(),
        ]);
    }

    public function uploadImage(Request $request, GalleryItem $galleryItem)
    {
        $request->validate([
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        if ($galleryItem->image_path) {
            Storage::disk('public')->delete($galleryItem->image_path);
        }

        $galleryItem->image_path = $request->file('image')
            ->store('gallery', 'public');

        $galleryItem->save();

        return response()->json([
            'success' => true,
            'message' => 'Gallery image uploaded successfully.',
            'data' => $galleryItem->fresh(),
        ]);
    }

    public function destroy(GalleryItem $galleryItem)
    {
        if ($galleryItem->image_path) {
            Storage::disk('public')->delete($galleryItem->image_path);
        }

        $galleryItem->delete();

        return response()->json([
            'success' => true,
            'message' => 'Gallery item deleted successfully.',
        ]);
    }
}

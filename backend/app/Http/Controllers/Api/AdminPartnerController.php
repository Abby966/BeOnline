<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Partner;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AdminPartnerController extends Controller
{
    // List all partners for admin
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => Partner::orderBy('sort_order')
                ->latest()
                ->get(),
        ]);
    }

    // Create partner
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'website_url' => 'nullable|url|max:2048',
            'description' => 'nullable|string',
            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $partner = Partner::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Partner created successfully.',
            'data' => $partner,
        ], 201);
    }

    // Update partner
    public function update(Request $request, Partner $partner)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'website_url' => 'nullable|url|max:2048',
            'description' => 'nullable|string',
            'is_published' => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer|min:0',
        ]);

        $partner->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Partner updated successfully.',
            'data' => $partner->fresh(),
        ]);
    }

    // Upload or replace partner logo
    public function uploadLogo(Request $request, Partner $partner)
    {
        $request->validate([
            'logo' => 'required|image|mimes:jpg,jpeg,png,webp,svg|max:5120',
        ]);

        if ($partner->logo_path) {
            Storage::disk('public')->delete($partner->logo_path);
        }

        $partner->logo_path = $request->file('logo')
            ->store('partners', 'public');

        $partner->save();

        return response()->json([
            'success' => true,
            'message' => 'Partner logo uploaded successfully.',
            'data' => $partner->fresh(),
        ]);
    }

    // Delete partner
    public function destroy(Partner $partner)
    {
        if ($partner->logo_path) {
            Storage::disk('public')->delete($partner->logo_path);
        }

        $partner->delete();

        return response()->json([
            'success' => true,
            'message' => 'Partner deleted successfully.',
        ]);
    }
}

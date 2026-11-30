<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\HomepageContent;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class HomeContentController extends Controller
{
    /**
     * Get or create the single homepage content record.
     */
    private function getContent(): HomepageContent
    {
        return HomepageContent::firstOrCreate(
            ['id' => 1],
            []
        );
    }

    /**
     * Public: retrieve homepage content.
     */
    public function publicIndex()
    {
        return response()->json([
            'success' => true,
            'data' => $this->getContent(),
        ]);
    }

    /**
     * Admin: retrieve homepage content.
     */
    public function index()
    {
        return response()->json([
            'success' => true,
            'data' => $this->getContent(),
        ]);
    }

    /**
     * Admin: update homepage content.
     */
    public function update(Request $request)
    {
        $validated = $request->validate([

            // Hero section
            'hero_eyebrow' => 'nullable|string|max:255',
            'hero_title' => 'nullable|string|max:255',
            'hero_subtitle' => 'nullable|string|max:255',
            'hero_description' => 'nullable|string',

            // Hero buttons
            'primary_cta_text' => 'nullable|string|max:255',
            'primary_cta_url' => 'nullable|string|max:2048',
            'secondary_cta_text' => 'nullable|string|max:255',
            'secondary_cta_url' => 'nullable|string|max:2048',

            // Statistics
            'stat_projects' => 'nullable|string|max:255',
            'stat_years' => 'nullable|string|max:255',
            'stat_partners' => 'nullable|string|max:255',
            'stats_heading' => 'nullable|string|max:255',

            // Services section
            'services_title' => 'nullable|string|max:255',
            'services_subtitle' => 'nullable|string',

            // Global presence section
            'global_presence_title' => 'nullable|string|max:255',
            'global_presence_description' => 'nullable|string',

            // Customer showcase
            'customers_title' => 'nullable|string|max:255',

            // Technology partners section
            'partners_title' => 'nullable|string|max:255',
            'partners_subtitle' => 'nullable|string',

            // About section
            'about_eyebrow' => 'nullable|string|max:255',
            'about_title' => 'nullable|string|max:255',
            'about_description' => 'nullable|string',

            // Final CTA section
            'final_cta_title' => 'nullable|string|max:255',
            'final_cta_button_text' => 'nullable|string|max:255',
            'final_cta_button_url' => 'nullable|string|max:2048',
        ]);

        $content = $this->getContent();

        $content->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Homepage content updated successfully.',
            'data' => $content->fresh(),
        ]);
    }

    /**
     * Admin: upload homepage video.
     */
    public function uploadVideo(Request $request)
    {
        $request->validate([
            'video' => 'required|file|mimes:mp4,webm,mov|max:51200',
        ]);

        $content = $this->getContent();

        // Delete the previous video if one exists.
        if ($content->video_path) {
            Storage::disk('public')->delete($content->video_path);
        }

        $content->video_path = $request->file('video')
            ->store('homepage', 'public');

        $content->save();

        return response()->json([
            'success' => true,
            'message' => 'Homepage video uploaded successfully.',
            'data' => $content->fresh(),
        ]);
    }

    /**
     * Admin: delete homepage video.
     */
    public function deleteVideo()
    {
        $content = $this->getContent();

        if ($content->video_path) {
            Storage::disk('public')->delete($content->video_path);
        }

        $content->video_path = null;
        $content->save();

        return response()->json([
            'success' => true,
            'message' => 'Homepage video removed successfully.',
            'data' => $content->fresh(),
        ]);
    }
}


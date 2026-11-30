<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('homepage_contents', function (Blueprint $table) {
            // Hero
            $table->string('hero_eyebrow')->nullable();
            $table->string('hero_title')->nullable();
            $table->string('hero_subtitle')->nullable();
            $table->text('hero_description')->nullable();

            // Hero buttons
            $table->string('primary_cta_text')->nullable();
            $table->string('primary_cta_url', 2048)->nullable();
            $table->string('secondary_cta_text')->nullable();
            $table->string('secondary_cta_url', 2048)->nullable();

            // Homepage video
            $table->string('video_path')->nullable();

            // Statistics
            $table->string('stat_projects')->nullable();
            $table->string('stat_years')->nullable();
            $table->string('stat_partners')->nullable();
            $table->string('stats_heading')->nullable();

            // Services
            $table->string('services_title')->nullable();
            $table->text('services_subtitle')->nullable();

            // Global presence
            $table->string('global_presence_title')->nullable();
            $table->text('global_presence_description')->nullable();

            // Customers
            $table->string('customers_title')->nullable();

            // Technology partners
            $table->string('partners_title')->nullable();
            $table->text('partners_subtitle')->nullable();

            // About
            $table->string('about_eyebrow')->nullable();
            $table->string('about_title')->nullable();
            $table->text('about_description')->nullable();

            // Final CTA
            $table->string('final_cta_title')->nullable();
            $table->string('final_cta_button_text')->nullable();
            $table->string('final_cta_button_url', 2048)->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('homepage_contents', function (Blueprint $table) {
            $table->dropColumn([
                'hero_eyebrow',
                'hero_title',
                'hero_subtitle',
                'hero_description',
                'primary_cta_text',
                'primary_cta_url',
                'secondary_cta_text',
                'secondary_cta_url',
                'video_path',
                'stat_projects',
                'stat_years',
                'stat_partners',
                'stats_heading',
                'services_title',
                'services_subtitle',
                'global_presence_title',
                'global_presence_description',
                'customers_title',
                'partners_title',
                'partners_subtitle',
                'about_eyebrow',
                'about_title',
                'about_description',
                'final_cta_title',
                'final_cta_button_text',
                'final_cta_button_url',
            ]);
        });
    }
};

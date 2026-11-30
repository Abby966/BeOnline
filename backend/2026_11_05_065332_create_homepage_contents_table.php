<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('homepage_contents', function (Blueprint $table) {
            $table->id();

            $table->string('hero_title')->nullable();
            $table->string('hero_subtitle')->nullable();
            $table->text('hero_description')->nullable();

            $table->string('primary_cta_text')->nullable();
            $table->string('primary_cta_url')->nullable();
            $table->string('secondary_cta_text')->nullable();
            $table->string('secondary_cta_url')->nullable();

            $table->string('video_path')->nullable();

            $table->string('stat_projects')->nullable();
            $table->string('stat_years')->nullable();
            $table->string('stat_partners')->nullable();
            $table->string('stats_heading')->nullable();

            $table->string('about_title')->nullable();
            $table->text('about_description')->nullable();

            $table->string('services_title')->nullable();
            $table->text('services_subtitle')->nullable();

            $table->string('partners_title')->nullable();
            $table->text('partners_subtitle')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('homepage_contents');
    }
};

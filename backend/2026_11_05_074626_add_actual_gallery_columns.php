<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('gallery_items', function (Blueprint $table) {
            $table->string('title')->nullable();
            $table->text('caption')->nullable();
            $table->string('category')->nullable();
            $table->string('alt_text')->nullable();
            $table->string('image_path')->nullable();
            $table->enum('status', ['draft', 'published'])->default('draft');
            $table->unsignedInteger('display_order')->default(0);
            $table->timestamp('published_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('gallery_items', function (Blueprint $table) {
            $table->dropColumn([
                'title',
                'caption',
                'category',
                'alt_text',
                'image_path',
                'status',
                'display_order',
                'published_at',
            ]);
        });
    }
};


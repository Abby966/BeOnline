<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $columns = [
            'title' => fn (Blueprint $table) => $table->string('title')->nullable(),
            'caption' => fn (Blueprint $table) => $table->text('caption')->nullable(),
            'category' => fn (Blueprint $table) => $table->string('category')->nullable(),
            'alt_text' => fn (Blueprint $table) => $table->string('alt_text')->nullable(),
            'image_path' => fn (Blueprint $table) => $table->string('image_path')->nullable(),
            'status' => fn (Blueprint $table) => $table->enum('status', ['draft', 'published'])->default('draft'),
            'display_order' => fn (Blueprint $table) => $table->unsignedInteger('display_order')->default(0),
            'published_at' => fn (Blueprint $table) => $table->timestamp('published_at')->nullable(),
        ];

        foreach ($columns as $column => $definition) {
            if (!Schema::hasColumn('gallery_items', $column)) {
                Schema::table('gallery_items', function (Blueprint $table) use ($definition) {
                    $definition($table);
                });
            }
        }
    }

    public function down(): void
    {
        // Intentionally left empty to protect production data.
    }
};

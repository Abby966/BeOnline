<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('partner_inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('company_name');
            $table->string('website')->nullable();
            $table->string('country_city');
            $table->text('address');
            $table->string('business_email');
            $table->string('contact_name');
            $table->string('contact_title');
            $table->string('business_phone');
            $table->string('industry');
            $table->string('category');
            $table->text('technologies');
            $table->text('value');
            $table->text('certifications')->nullable();
            $table->string('document_path')->nullable();
            $table->boolean('consent')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('partner_inquiries');
    }
};
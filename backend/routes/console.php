<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;
use App\Models\Project;

Schedule::call(function () {
    Project::where('status', 'ongoing')
        ->where('created_at', '<=', now()->subMonths(6))
        ->update([
            'status' => 'completed',
            'completed_at' => now(),
        ]);
})->dailyAt('00:05');

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

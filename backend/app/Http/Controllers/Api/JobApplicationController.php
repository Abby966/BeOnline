<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\JobApplication;
use App\Mail\JobApplicationSubmitted;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class JobApplicationController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'fullName' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:50',
            'position' => 'required|string|max:255',
            'cv' => 'required|file|mimes:pdf|max:5120',
            'coverLetter' => 'required|file|mimes:pdf|max:5120',
            'consent' => 'required|in:Yes',
        ]);

        $cvPath = $request->file('cv')
            ->store('job-applications', 'local');

        $coverLetterPath = $request->file('coverLetter')
            ->store('job-applications', 'local');

        $application = JobApplication::create([
            'full_name' => $validated['fullName'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'position' => $validated['position'],
            'cv_path' => $cvPath,
            'cover_letter_path' => $coverLetterPath,
            'consent' => true,
        ]);

        $emailSent = true;

        try {
            Mail::to('contact@beonlineict.com')
                ->send(new JobApplicationSubmitted($application));
        } catch (\Throwable $e) {
            $emailSent = false;

            Log::error('Job application email failed', [
                'application_id' => $application->id,
                'error' => $e->getMessage(),
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Your job application has been submitted successfully.',
            'email_notification_sent' => $emailSent,
            'data' => [
                'id' => $application->id,
            ],
        ], 201);
    }
}
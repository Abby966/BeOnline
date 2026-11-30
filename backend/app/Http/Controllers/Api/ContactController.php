<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Mail\ContactFormSubmitted;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Throwable;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:50',
            'company' => 'required|string|max:255',
            'focusField' => 'required|string|max:255',
            'message' => 'required|string|max:5000',
            'consent' => 'required|in:Yes,No',
        ]);

        // Save the submission in MySQL
        $contact = ContactMessage::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'company' => $validated['company'],
            'focus_field' => $validated['focusField'],
            'message' => $validated['message'],
            'consent' => $validated['consent'] === 'Yes',
        ]);

        // Send email notification
        try {
            Mail::to('contact@beonlineict.com')
                ->send(new ContactFormSubmitted($validated));

            $emailSent = true;

        } catch (Throwable $e) {
            Log::error('Contact notification email failed', [
                'contact_id' => $contact->id,
                'error' => $e->getMessage(),
            ]);

            $emailSent = false;
        }

        return response()->json([
            'success' => true,
            'message' => 'Your message has been submitted successfully.',
            'email_notification_sent' => $emailSent,
            'data' => [
                'id' => $contact->id,
            ],
        ], 201);
    }
}
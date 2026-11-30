<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PartnerInquiry;
use App\Mail\PartnerInquirySubmitted;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class PartnerController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'companyName' => 'required|string|max:255',
            'website' => 'nullable|url|max:255',
            'countryCity' => 'required|string|max:255',
            'address' => 'required|string',
            'businessEmail' => 'required|email|max:255',
            'contactName' => 'required|string|max:255',
            'contactTitle' => 'required|string|max:255',
            'businessPhone' => 'required|string|max:50',
            'industry' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'technologies' => 'required|string',
            'value' => 'required|string',
            'certifications' => 'nullable|string',
            'partnerDocument' => 'nullable|file|mimes:pdf|max:5120',
            'consent' => 'required|in:Yes,No',
        ]);

        $documentPath = null;

        if ($request->hasFile('partnerDocument')) {
            $documentPath = $request->file('partnerDocument')
                ->store('partner-documents', 'local');
        }

        $partner = PartnerInquiry::create([
            'company_name' => $validated['companyName'],
            'website' => $validated['website'] ?? null,
            'country_city' => $validated['countryCity'],
            'address' => $validated['address'],
            'business_email' => $validated['businessEmail'],
            'contact_name' => $validated['contactName'],
            'contact_title' => $validated['contactTitle'],
            'business_phone' => $validated['businessPhone'],
            'industry' => $validated['industry'],
            'category' => $validated['category'],
            'technologies' => $validated['technologies'],
            'value' => $validated['value'],
            'certifications' => $validated['certifications'] ?? null,
            'document_path' => $documentPath,
            'consent' => $validated['consent'] === 'Yes',
        ]);

        $emailSent = true;

        try {
            Mail::to('contact@beonlineict.com')
                ->send(new PartnerInquirySubmitted($partner));
        } catch (\Throwable $e) {
            $emailSent = false;
            Log::error('Partner inquiry email failed', [
                'partner_inquiry_id' => $partner->id,
                'error' => $e->getMessage(),
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Your partnership enquiry has been submitted successfully.',
            'email_notification_sent' => $emailSent,
            'data' => [
                'id' => $partner->id,
            ],
        ], 201);
    }
}
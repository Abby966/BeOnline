<?php

namespace App\Mail;

use App\Models\PartnerInquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PartnerInquirySubmitted extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public PartnerInquiry $partner
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New Partnership Enquiry - BeOnline ICT',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.partner-inquiry',
            with: [
                'partner' => $this->partner,
            ],
        );
    }

    public function attachments(): array
    {
        if (!$this->partner->document_path) {
            return [];
        }

        return [
            Attachment::fromStorageDisk(
                'local',
                $this->partner->document_path
            )
            ->as('partner-company-profile.pdf')
            ->withMime('application/pdf'),
        ];
    }
}
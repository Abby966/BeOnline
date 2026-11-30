<?php

namespace App\Mail;

use App\Models\JobApplication;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class JobApplicationSubmitted extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public JobApplication $application
    ) {}

    public function build()
    {
        return $this->subject(
            'New Job Application - ' . $this->application->position
        )
        ->view('emails.job-application')
        ->attachFromStorageDisk(
            'local',
            $this->application->cv_path,
            'CV.pdf',
            ['mime' => 'application/pdf']
        )
        ->attachFromStorageDisk(
            'local',
            $this->application->cover_letter_path,
            'Cover-Letter.pdf',
            ['mime' => 'application/pdf']
        );
    }
}
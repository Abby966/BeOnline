<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Testimonial;

class ExistingTestimonialsSeeder extends Seeder
{
    public function run(): void
    {
        $testimonials = [
            [
                'organization' => 'MOENCO S.C.',
                'sector' => 'Automotive & engineering',
                'text' => 'Based on our experience, MOENCO S.C. considers BeOnline ICT Solutions PLC a dependable and capable technology partner and would not hesitate to recommend their services to other organizations.',
                'sort_order' => 1,
            ],
            [
                'organization' => 'Zemen Bank S.C.',
                'sector' => 'Financial services',
                'text' => 'BeOnline ICT Solutions PLC has successfully supplied Cisco Smart Net Router License Renewal in accordance with the terms and conditions of the contract agreement.',
                'sort_order' => 2,
            ],
            [
                'organization' => 'Enat Bank S.C.',
                'sector' => 'Financial services',
                'text' => 'BeOnline ICT Solution Plc. has successfully delivered the above-stated Network Monitoring Software Subscription License Renewal Service.',
                'sort_order' => 3,
            ],
            [
                'organization' => 'EthSwitch S.C.',
                'sector' => 'Payment infrastructure',
                'text' => 'BeOnline ICT Solution PLC has successfully delivered the requested service as per our requirement and contractual agreement.',
                'sort_order' => 4,
            ],
            [
                'organization' => 'Ministry of Health, Ethiopia',
                'sector' => 'Public sector',
                'text' => 'The systems were implemented efficiently and are currently operating reliably, meeting the intended functional and operational objectives.',
                'sort_order' => 5,
            ],
            [
                'organization' => 'National Bank of Ethiopia',
                'sector' => 'Financial services',
                'text' => 'It is in our strong conviction that the company has fully delivered the Kaspersky Antivirus License in accordance with the Bank’s requirements and terms and conditions of the agreement.',
                'sort_order' => 6,
            ],
        ];

        foreach ($testimonials as $testimonial) {
            Testimonial::firstOrCreate(
                ['organization' => $testimonial['organization']],
                [
                    'sector' => $testimonial['sector'],
                    'text' => $testimonial['text'],
                    'is_published' => true,
                    'sort_order' => $testimonial['sort_order'],
                ]
            );
        }
    }
}
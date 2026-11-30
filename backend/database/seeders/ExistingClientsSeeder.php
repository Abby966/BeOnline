<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Client;
use App\Models\ClientSector;

class ExistingClientsSeeder extends Seeder
{
    public function run(): void
    {
        $groups = [
            [
                'name' => 'International Organizations',
                'description' => 'International development and cooperation',
                'clients' => [
                    ['UNICEF', 'International organization'],
                    ['DAAD', 'Academic exchange and international education'],
                ],
            ],
            [
                'name' => 'Government & Public Institutions',
                'description' => 'Public sector and national institutions',
                'clients' => [
                    ['National Bank of Ethiopia', 'National financial institution'],
                    ['Ministry of Health', 'Government institution'],
                    ['Ministry of Urban Development', 'Government institution'],
                    ['Development Bank of Ethiopia', 'Development finance'],
                    ['Ethiopian Insurance Corporation', 'Insurance and financial services'],
                    ['EthioPost', 'Postal and logistics services'],
                    ['Federal Housing Corporation', 'Public housing institution'],
                    ['Berhanena Selam Printing Enterprise', 'Printing and publishing'],
                    ['Industrial Projects Service', 'Industrial and technical services'],
                ],
            ],
            [
                'name' => 'Banking & Financial Services',
                'description' => 'Banking, investment, and financial services',
                'clients' => [
                    ['Hibret Bank S.C.', 'Banking and financial services'],
                    ['Enat Bank S.C.', 'Banking and financial services'],
                    ['Gadaa Bank S.C.', 'Banking and financial services'],
                    ['Ahadu Bank S.C.', 'Banking and financial services'],
                    ['Goh Betoch Bank S.C.', 'Banking and financial services'],
                    ['CBE Capital S.C.', 'Capital markets and financial services'],
                ],
            ],
            [
                'name' => 'Enterprise & Corporate Groups',
                'description' => 'Corporate, trading, and enterprise organizations',
                'clients' => [
                    ['MOENCO S.C.', 'Automotive and enterprise services'],
                    ['Horra Trading PLC', 'Trading and corporate services'],
                    ['Horra Real Estate', 'Real estate'],
                    ['Ethio Gabana PLC', 'Business and enterprise'],
                    ['Volcafe Ltd.', 'Coffee and global trade'],
                    ['Myungsung International Development PLC', 'International development'],
                ],
            ],
            [
                'name' => 'Businesses & Nonprofit Organizations',
                'description' => 'Businesses, associations, and development organizations',
                'clients' => [
                    ['First Consult PLC', 'Business and development consulting'],
                    ['Nigist Towers', 'Commercial property'],
                    ['Guraghe Development & Cultural Association', 'Development and cultural association'],
                    ['Infinite Business Solutions (IBS)', 'Business solutions'],
                ],
            ],
            [
                'name' => 'Education & Local Businesses',
                'description' => 'Education and specialized business services',
                'clients' => [
                    ['Bingham Academy', 'Education'],
                    ['Abyot Kirs Preparatory School', 'Education'],
                    ['Yam Pest Control PLC', 'Pest control services'],
                    ['Bethlehem Cleaning Service', 'Cleaning services'],
                    ['Fabio Marrone', 'Business client'],
                ],
            ],
        ];

        foreach ($groups as $sectorIndex => $group) {
            $sector = ClientSector::firstOrCreate(
                ['name' => $group['name']],
                [
                    'description' => $group['description'],
                    'is_published' => true,
                    'sort_order' => $sectorIndex + 1,
                ]
            );

            foreach ($group['clients'] as $clientIndex => $clientData) {
                Client::firstOrCreate(
                    [
                        'client_sector_id' => $sector->id,
                        'name' => $clientData[0],
                    ],
                    [
                        'detail' => $clientData[1],
                        'is_published' => true,
                        'sort_order' => $clientIndex + 1,
                    ]
                );
            }
        }
    }
}
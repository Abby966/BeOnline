<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Project;

class ExistingOngoingProjectsSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'client' => 'BGI',
                'title' => 'Network Equipment Supply',
                'description' => 'Supply of enterprise network equipment.',
                'category' => 'Network infrastructure',
            ],
            [
                'client' => 'Heineken Breweries',
                'title' => 'Cisco Catalyst 9500 Switching',
                'description' => 'Enterprise core switching infrastructure based on Cisco Catalyst 9500.',
                'category' => 'Enterprise networking',
            ],
            [
                'client' => 'Goh Betoch Bank',
                'title' => 'Microsoft & VMware Enterprise Platforms',
                'description' => 'Microsoft and VMware enterprise platform licensing.',
                'category' => 'Cloud & virtualization',
            ],
            [
                'client' => 'BGI',
                'title' => 'HPE Enterprise Server Infrastructure',
                'description' => 'Supply of HPE enterprise server infrastructure.',
                'category' => 'Server infrastructure',
            ],
            [
                'client' => 'Heineken',
                'title' => 'PCL Server & SAN Switching',
                'description' => 'PCL server and storage area network switching infrastructure.',
                'category' => 'Server & storage',
            ],
            [
                'client' => 'Amhara Bank',
                'title' => 'VMware Cloud Foundation (VCF)',
                'description' => 'VMware Cloud Foundation enterprise licensing.',
                'category' => 'Cloud infrastructure',
            ],
        ];

        foreach ($projects as $item) {
            Project::firstOrCreate(
                [
                    'title' => $item['title'],
                    'client' => $item['client'],
                ],
                [
                    'year' => now()->year,
                    'category' => $item['category'],
                    'description' => $item['description'],
                    'status' => 'ongoing',
                ]
            );
        }
    }
}
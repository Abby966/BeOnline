import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import TechnologyPartnersPage from "@/views/technology-partners";

export const metadata: Metadata = {
  title: "Technology Providers | BeOnline ICT Solutions Ethiopia",
  description:
    "See technology providers relevant to BeOnline services in Ethiopia. Vendor authorization, certifications, and specific capabilities require confirmation.",
  openGraph: {
    type: "website",
    title: "Technology Providers | BeOnline ICT Solutions Ethiopia",
    description:
      "See technology providers relevant to BeOnline services in Ethiopia. Vendor authorization, certifications, and specific capabilities require confirmation.",
    url: "/technology-partners",
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology Providers | BeOnline ICT Solutions Ethiopia",
    description:
      "See technology providers relevant to BeOnline services in Ethiopia. Vendor authorization, certifications, and specific capabilities require confirmation.",
  },
  alternates: {
    canonical: "/technology-partners",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <TechnologyPartnersPage />
    </CorporateLayout>
  );
}

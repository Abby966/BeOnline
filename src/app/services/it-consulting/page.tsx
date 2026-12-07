import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesItConsultingPage from "@/views/services-it-consulting";

export const metadata: Metadata = {
  title: "IT Consulting & Solution Implementation Ethiopia | BeOnline",
  description:
    "Assess requirements, design agreed technology changes, implement and integrate solutions, and document handover for organizations in Ethiopia.",
  openGraph: {
    type: "website",
    title: "IT Consulting & Solution Implementation Ethiopia | BeOnline",
    description:
      "Assess requirements, design agreed technology changes, implement and integrate solutions, and document handover for organizations in Ethiopia.",
    url: "/services/it-consulting",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Consulting & Solution Implementation Ethiopia | BeOnline",
    description:
      "Assess requirements, design agreed technology changes, implement and integrate solutions, and document handover for organizations in Ethiopia.",
  },
  alternates: {
    canonical: "/services/it-consulting",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesItConsultingPage />
    </CorporateLayout>
  );
}

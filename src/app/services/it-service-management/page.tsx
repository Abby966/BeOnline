import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesItServiceManagementPage from "@/views/services-it-service-management";

export const metadata: Metadata = {
  title: "IT Service Management Ethiopia | BeOnline ICT",
  description:
    "Organize service desk workflows for incidents, problems, changes, requests, and assets to improve accountability for Ethiopian IT teams.",
  openGraph: {
    type: "website",
    title: "IT Service Management Ethiopia | BeOnline ICT",
    description:
      "Organize service desk workflows for incidents, problems, changes, requests, and assets to improve accountability for Ethiopian IT teams.",
    url: "/services/it-service-management",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Service Management Ethiopia | BeOnline ICT",
    description:
      "Organize service desk workflows for incidents, problems, changes, requests, and assets to improve accountability for Ethiopian IT teams.",
  },
  alternates: {
    canonical: "/services/it-service-management",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesItServiceManagementPage />
    </CorporateLayout>
  );
}

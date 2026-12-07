import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesDataProtectionPage from "@/views/services-data-protection";

export const metadata: Metadata = {
  title: "Data Protection Planning Ethiopia | BeOnline ICT",
  description:
    "Plan data protection and continuity around business systems, information, and recovery needs, within confirmed BeOnline service scope.",
  openGraph: {
    type: "website",
    title: "Data Protection Planning Ethiopia | BeOnline ICT",
    description:
      "Plan data protection and continuity around business systems, information, and recovery needs, within confirmed BeOnline service scope.",
    url: "/services/data-protection",
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Protection Planning Ethiopia | BeOnline ICT",
    description:
      "Plan data protection and continuity around business systems, information, and recovery needs, within confirmed BeOnline service scope.",
  },
  alternates: {
    canonical: "/services/data-protection",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesDataProtectionPage />
    </CorporateLayout>
  );
}

import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesCybersecurityPage from "@/views/services-cybersecurity";

export const metadata: Metadata = {
  title: "Cybersecurity Services Ethiopia | BeOnline ICT Solutions",
  description:
    "Assess and improve endpoint, network, email, and web security with agreed configuration, visibility, and support for businesses in Ethiopia.",
  openGraph: {
    type: "website",
    title: "Cybersecurity Services Ethiopia | BeOnline ICT Solutions",
    description:
      "Assess and improve endpoint, network, email, and web security with agreed configuration, visibility, and support for businesses in Ethiopia.",
    url: "/services/cybersecurity",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cybersecurity Services Ethiopia | BeOnline ICT Solutions",
    description:
      "Assess and improve endpoint, network, email, and web security with agreed configuration, visibility, and support for businesses in Ethiopia.",
  },
  alternates: {
    canonical: "/services/cybersecurity",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesCybersecurityPage />
    </CorporateLayout>
  );
}

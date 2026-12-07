import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesPage from "@/views/services";

export const metadata: Metadata = {
  title: "IT Services in Ethiopia | BeOnline ICT Solutions",
  description:
    "Explore BeOnline services for network infrastructure, cloud and collaboration, cybersecurity, IT management, managed IT, identity, monitoring, data protection, and consulting.",
  openGraph: {
    type: "website",
    title: "IT Services in Ethiopia | BeOnline ICT Solutions",
    description:
      "Explore BeOnline services for network infrastructure, cloud and collaboration, cybersecurity, IT management, managed IT, identity, monitoring, data protection, and consulting.",
    url: "/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Services in Ethiopia | BeOnline ICT Solutions",
    description:
      "Explore BeOnline services for network infrastructure, cloud and collaboration, cybersecurity, IT management, managed IT, identity, monitoring, data protection, and consulting.",
  },
  alternates: {
    canonical: "/services",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesPage />
    </CorporateLayout>
  );
}

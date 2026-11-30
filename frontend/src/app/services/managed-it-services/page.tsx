import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesManagedItServicesPage from "@/views/services-managed-it-services";

export const metadata: Metadata = {
  title: "Managed IT Support Addis Ababa | BeOnline ICT",
  description:
    "Get scoped infrastructure administration, troubleshooting, maintenance, patch planning, and IT support for business operations in Addis Ababa.",
  openGraph: {
    type: "website",
    title: "Managed IT Support Addis Ababa | BeOnline ICT",
    description:
      "Get scoped infrastructure administration, troubleshooting, maintenance, patch planning, and IT support for business operations in Addis Ababa.",
    url: "/services/managed-it-services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Managed IT Support Addis Ababa | BeOnline ICT",
    description:
      "Get scoped infrastructure administration, troubleshooting, maintenance, patch planning, and IT support for business operations in Addis Ababa.",
  },
  alternates: {
    canonical: "/services/managed-it-services",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesManagedItServicesPage />
    </CorporateLayout>
  );
}

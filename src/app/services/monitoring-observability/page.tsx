import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesMonitoringObservabilityPage from "@/views/services-monitoring-observability";

export const metadata: Metadata = {
  title: "IT Monitoring & Observability Ethiopia | BeOnline",
  description:
    "Configure monitoring and alerting for networks, servers, and infrastructure to help IT teams investigate performance and availability.",
  openGraph: {
    type: "website",
    title: "IT Monitoring & Observability Ethiopia | BeOnline",
    description:
      "Configure monitoring and alerting for networks, servers, and infrastructure to help IT teams investigate performance and availability.",
    url: "/services/monitoring-observability",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Monitoring & Observability Ethiopia | BeOnline",
    description:
      "Configure monitoring and alerting for networks, servers, and infrastructure to help IT teams investigate performance and availability.",
  },
  alternates: {
    canonical: "/services/monitoring-observability",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesMonitoringObservabilityPage />
    </CorporateLayout>
  );
}

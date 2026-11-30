import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesNetworkInfrastructurePage from "@/views/services-network-infrastructure";

export const metadata: Metadata = {
  title: "Network Infrastructure Services Ethiopia | BeOnline",
  description:
    "Plan LAN/WAN, cabling, Wi-Fi, routing, switching, compute, virtualization, and storage foundations for connected organizations in Ethiopia.",
  openGraph: {
    type: "website",
    title: "Network Infrastructure Services Ethiopia | BeOnline",
    description:
      "Plan LAN/WAN, cabling, Wi-Fi, routing, switching, compute, virtualization, and storage foundations for connected organizations in Ethiopia.",
    url: "/services/network-infrastructure",
  },
  twitter: {
    card: "summary_large_image",
    title: "Network Infrastructure Services Ethiopia | BeOnline",
    description:
      "Plan LAN/WAN, cabling, Wi-Fi, routing, switching, compute, virtualization, and storage foundations for connected organizations in Ethiopia.",
  },
  alternates: {
    canonical: "/services/network-infrastructure",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesNetworkInfrastructurePage />
    </CorporateLayout>
  );
}

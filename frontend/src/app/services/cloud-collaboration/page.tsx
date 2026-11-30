import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesCloudCollaborationPage from "@/views/services-cloud-collaboration";

export const metadata: Metadata = {
  title: "Cloud & Collaboration Solutions Ethiopia | BeOnline",
  description:
    "Microsoft 365 and Azure setup, migration, Teams, Exchange Online, SharePoint, OneDrive, and hybrid services, scoped to organizations in Ethiopia.",
  openGraph: {
    type: "website",
    title: "Cloud & Collaboration Solutions Ethiopia | BeOnline",
    description:
      "Microsoft 365 and Azure setup, migration, Teams, Exchange Online, SharePoint, OneDrive, and hybrid services, scoped to organizations in Ethiopia.",
    url: "/services/cloud-collaboration",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloud & Collaboration Solutions Ethiopia | BeOnline",
    description:
      "Microsoft 365 and Azure setup, migration, Teams, Exchange Online, SharePoint, OneDrive, and hybrid services, scoped to organizations in Ethiopia.",
  },
  alternates: {
    canonical: "/services/cloud-collaboration",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesCloudCollaborationPage />
    </CorporateLayout>
  );
}

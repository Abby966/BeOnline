import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import PrivacyPage from "@/views/privacy";

export const metadata: Metadata = {
  robots: "noindex",
  openGraph: {
    type: "website",
    title: "BeOnline ICT Solutions PLC",
    description:
      "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
    url: "/privacy",
  },
  alternates: {
    canonical: "/privacy",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <PrivacyPage />
    </CorporateLayout>
  );
}

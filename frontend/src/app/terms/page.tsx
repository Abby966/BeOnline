import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import TermsPage from "@/views/terms";

export const metadata: Metadata = {
  robots: "noindex",
  openGraph: {
    type: "website",
    title: "BeOnline ICT Solutions PLC",
    description:
      "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
    url: "/terms",
  },
  alternates: {
    canonical: "/terms",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <TermsPage />
    </CorporateLayout>
  );
}

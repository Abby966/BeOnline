import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import CareersPage from "@/views/careers";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    title: "BeOnline ICT Solutions PLC",
    description:
      "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
    url: "/careers",
  },
  alternates: {
    canonical: "/careers",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <CareersPage />
    </CorporateLayout>
  );
}

import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import BecomeAPartnerPage from "@/views/become-a-partner";

export const metadata: Metadata = {
  title: "Become a Technology Partner | BeOnline Ethiopia",
  description:
    "Company and organization partnership enquiries for BeOnline ICT Solutions PLC. Partnership submissions require an approved, connected submission service.",
  openGraph: {
    type: "website",
    title: "Become a Technology Partner | BeOnline Ethiopia",
    description:
      "Company and organization partnership enquiries for BeOnline ICT Solutions PLC. Partnership submissions require an approved, connected submission service.",
    url: "/become-a-partner",
  },
  twitter: {
    card: "summary_large_image",
    title: "Become a Technology Partner | BeOnline Ethiopia",
    description:
      "Company and organization partnership enquiries for BeOnline ICT Solutions PLC. Partnership submissions require an approved, connected submission service.",
  },
  alternates: {
    canonical: "/become-a-partner",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <BecomeAPartnerPage />
    </CorporateLayout>
  );
}

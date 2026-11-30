import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ContactPage from "@/views/contact";

export const metadata: Metadata = {
  title: "Contact BeOnline ICT Solutions | Addis Ababa",
  description:
    "Contact BeOnline ICT Solutions PLC in Addis Ababa about network infrastructure, cloud, cybersecurity, managed IT or technology support.",
  openGraph: {
    type: "website",
    title: "Contact BeOnline ICT Solutions | Addis Ababa",
    description:
      "Contact BeOnline ICT Solutions PLC in Addis Ababa about network infrastructure, cloud, cybersecurity, managed IT or technology support.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact BeOnline ICT Solutions | Addis Ababa",
    description:
      "Contact BeOnline ICT Solutions PLC in Addis Ababa about network infrastructure, cloud, cybersecurity, managed IT or technology support.",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ContactPage />
    </CorporateLayout>
  );
}

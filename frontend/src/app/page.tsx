import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import HomePage from "@/views/home";

export const metadata: Metadata = {
  title: "Your Value Co-Creation Partner. | BeOnline ICT",
  description:
    "BeOnline ICT Solutions PLC helps Ethiopian organizations with network and IT infrastructure, cloud and collaboration, cybersecurity, managed IT services, and support.",
  openGraph: {
    type: "website",
    title: "Your Value Co-Creation Partner. | BeOnline ICT",
    description:
      "BeOnline ICT Solutions PLC helps Ethiopian organizations with network and IT infrastructure, cloud and collaboration, cybersecurity, managed IT services, and support.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Infrastructure & Cybersecurity Ethiopia | BeOnline ICT",
    description:
      "BeOnline ICT Solutions PLC helps Ethiopian organizations with network and IT infrastructure, cloud and collaboration, cybersecurity, managed IT services, and support.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <HomePage />
    </CorporateLayout>
  );
}

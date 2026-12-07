import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import HomePage from "@/views/home";

export const metadata: Metadata = {
  title: " BeOnline ICT Solution | Creating Value Together",
  description:
    "At BeOnline, we believe that true business value is created through collaboration. We work alongside our customers to understand their business objectives, address their challenges, and jointly develop secure, innovative, and sustainable technology solutions that deliver measurable business outcomes. Headquartered in Ethiopia, with a presence in the United Arab Emirates and the United States, we bring together technology expertise and global partnerships to support our customers’ evolving business needs",
  openGraph: {
    type: "website",
    title: "BeOnline ICT Solution | Creating Value Together",
    description:
      "At BeOnline, we believe that true business value is created through collaboration. We work alongside our customers to understand their business objectives, address their challenges, and jointly develop secure, innovative, and sustainable technology solutions that deliver measurable business outcomes. Headquartered in Ethiopia, with a presence in the United Arab Emirates and the United States, we bring together technology expertise and global partnerships to support our customers’ evolving business needs",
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

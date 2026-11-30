import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import AboutPage from "@/views/about";

export const metadata: Metadata = {
  title: "About BeOnline ICT Solutions PLC | Ethiopia",
  description:
    "Learn about BeOnline ICT Solutions PLC, an Ethiopian technology company established in 2010, and its work across infrastructure, cloud, cybersecurity, and IT support.",
  openGraph: {
    type: "website",
    title: "About BeOnline ICT Solutions PLC | Ethiopia",
    description:
      "Learn about BeOnline ICT Solutions PLC, an Ethiopian technology company established in 2010, and its work across infrastructure, cloud, cybersecurity, and IT support.",
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About BeOnline ICT Solutions PLC | Ethiopia",
    description:
      "Learn about BeOnline ICT Solutions PLC, an Ethiopian technology company established in 2010, and its work across infrastructure, cloud, cybersecurity, and IT support.",
  },
  alternates: {
    canonical: "/about",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <AboutPage />
    </CorporateLayout>
  );
}

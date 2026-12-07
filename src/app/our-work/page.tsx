import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import OurWorkPage from "@/views/our-work";

export const metadata: Metadata = {
  title: "IT Solutions Gallery | BeOnline ICT Ethiopia",
  description:
    "Explore solution examples from BeOnline ICT Solutions. Gallery imagery is illustrative and does not depict confirmed customer projects.",
  openGraph: {
    type: "website",
    title: "IT Solutions Gallery | BeOnline ICT Ethiopia",
    description:
      "Explore solution examples from BeOnline ICT Solutions. Gallery imagery is illustrative and does not depict confirmed customer projects.",
    url: "/our-work",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Solutions Gallery | BeOnline ICT Ethiopia",
    description:
      "Explore solution examples from BeOnline ICT Solutions. Gallery imagery is illustrative and does not depict confirmed customer projects.",
  },
  alternates: {
    canonical: "/our-work",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <OurWorkPage />
    </CorporateLayout>
  );
}

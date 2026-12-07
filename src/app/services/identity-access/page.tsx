import type { Metadata } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import ServicesIdentityAccessPage from "@/views/services-identity-access";

export const metadata: Metadata = {
  title: "Identity & Access Management Ethiopia | BeOnline",
  description:
    "Plan identity lifecycle, authentication, permissions, and privileged access around your systems, with scope aligned to confirmed capabilities.",
  openGraph: {
    type: "website",
    title: "Identity & Access Management Ethiopia | BeOnline",
    description:
      "Plan identity lifecycle, authentication, permissions, and privileged access around your systems, with scope aligned to confirmed capabilities.",
    url: "/services/identity-access",
  },
  twitter: {
    card: "summary_large_image",
    title: "Identity & Access Management Ethiopia | BeOnline",
    description:
      "Plan identity lifecycle, authentication, permissions, and privileged access around your systems, with scope aligned to confirmed capabilities.",
  },
  alternates: {
    canonical: "/services/identity-access",
  },
};

export default function Page() {
  return (
    <CorporateLayout>
      <ServicesIdentityAccessPage />
    </CorporateLayout>
  );
}

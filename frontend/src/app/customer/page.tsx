import type { Metadata, Viewport } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import CustomerPage from "@/views/customer";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    title: "BeOnline ICT Solutions PLC",
    description:
      "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
    url: "/customer",
  },
  alternates: {
    canonical: "/customer",
  },
};

// The page's viewport setting (site settings). `initialScale: undefined` drops the initial-scale=1 Next adds by default.
export const viewport: Viewport = { width: 1200, initialScale: undefined };

export default function Page() {
  return (
    <CorporateLayout>
      <CustomerPage />
    </CorporateLayout>
  );
}

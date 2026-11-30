import type { Metadata, Viewport } from "next";
import CorporateLayout from "@/layouts/corporate-layout";
import NewsPage from "@/views/news";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    title: "BeOnline ICT Solutions PLC",
    description:
      "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
    url: "/news",
  },
  alternates: {
    canonical: "/news",
  },
};

// The page's viewport setting (site settings). `initialScale: undefined` drops the initial-scale=1 Next adds by default.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};
export default function Page() {
  return (
    <CorporateLayout>
      <NewsPage />
    </CorporateLayout>
  );
}

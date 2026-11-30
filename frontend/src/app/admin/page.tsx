import type { Metadata, Viewport } from "next";
import AdminPage from "@/views/admin";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    title: "BeOnline ICT Solutions PLC",
    description:
      "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
    url: "/admin",
  },
  alternates: {
    canonical: "/admin",
  },
};

// The page's viewport setting (site settings). `initialScale: undefined` drops the initial-scale=1 Next adds by default.
export const viewport: Viewport = { width: 1440, initialScale: undefined };

export default function Page() {
  return <AdminPage />;
}

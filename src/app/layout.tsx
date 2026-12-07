// Converted with Deframer · https://deframer.co

import type { Metadata, Viewport } from "next";
import { SiteStyles } from "@/deframer/styles";
import { SVGTemplates } from "@/deframer/content";
import { SiteRouter } from "@/deframer/route";
import { designTokens } from "@/styles/tokens";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://top-trip-833983.framer.app"),
  title: "BeOnline ICT Solutions PLC",
  description:
    "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
  robots: "max-image-preview:large",
  openGraph: {
    type: "website",
    title: "BeOnline ICT Solutions PLC",
    description:
      "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BeOnline ICT Solutions PLC",
    description:
      "Reliable IT infrastructure, cloud, cybersecurity and technology support for organizations in Ethiopia.",
  },
  icons: {
    icon: "/images/favicon.ico",
    shortcut: "/images/favicon.ico",
    apple: "/images/favicon.ico",
  },
  other: {
    "df-search-index":
      "https://framerusercontent.com/sites/6YX20xEBbceddPXiHLSAfx/searchIndex-IZtfe6VxIQpY.json",
    "df-search-index-fallback":
      "https://framerusercontent.com/sites/6YX20xEBbceddPXiHLSAfx/searchIndex-gcCTHVfIzSMC.json",
  },
};

// FIX: initialScale was `undefined`, which makes mobile browsers zoom out
// to fit wide content. It must be 1 for responsive layouts to work.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// FIX: built with JSON.stringify so it is always valid JSON
// (the hand-written string was missing a quote before "email").
const organizationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.beonlineict.com/#organization",
  name: "BeOnline ICT Solutions PLC",
  url: "https://www.beonlineict.com/",
  logo: "https://www.beonlineict.com/images/favicon.ico",
  email: "contact@beonlineict.com",
  telephone: "+251 91 121 9614",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Gabon Street, Merkeb Plaza, 4th Floor, Office No. 402",
    addressLocality: "Addis Ababa",
    addressCountry: "ET",
  },
  sameAs: ["https://www.linkedin.com/company/beonline-ict-solutions-plc/"],
}).replace(/</g, "\\u003c");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // <html> and <body> attributes may change before hydration (the site's custom code).
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Fonts and images load from the asset CDN: connect early, as the published site does */}
        <link rel="preconnect" href="https://framerusercontent.com" />
        <link rel="preconnect" href="https://framerusercontent.com" crossOrigin="" />
        <SiteStyles siteCSS={designTokens} />
      </head>
      <body suppressHydrationWarning>
        {/* Body-start custom code (site settings → Custom Code) */}
        <div
          style={{ display: "contents" }}
          dangerouslySetInnerHTML={{
            __html: `<script type="application/ld+json">${organizationJsonLd}</script>`,
          }}
        />
        <div id="main">
          <SiteRouter>{children}</SiteRouter>
          <SVGTemplates />
        </div>
      </body>
    </html>
  );
}
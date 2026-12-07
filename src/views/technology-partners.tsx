"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cormorant_Garamond, Jost } from "next/font/google";
import styles from "./technology-partners.module.css";

/* Elegant type pairing (same as the Services and Our Work pages) */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const API_URL = "https://api.beonlineict.com/api";
const API_ORIGIN = "https://api.beonlineict.com";

interface Partner {
  id: number;
  name: string;
  category?: string | null;
  website_url?: string | null;
  description?: string | null;
  logo_path?: string | null;
  logo_url?: string | null;
  is_published?: boolean | number;
  sort_order?: number;
}

const serviceLinks: Record<string, { label: string; href: string }> = {
  cisco: {
    label: "Networking & Infrastructure",
    href: "/services/network-infrastructure",
  },
  microsoft: {
    label: "Cloud & Collaboration",
    href: "/services/cloud-collaboration",
  },
  kaspersky: {
    label: "Cybersecurity",
    href: "/services/cybersecurity",
  },
  fortinet: {
    label: "Cybersecurity",
    href: "/services/cybersecurity",
  },
  manageengine: {
    label: "IT Service Management",
    href: "/services/it-service-management",
  },
  solarwinds: {
    label: "Monitoring & Observability",
    href: "/services/monitoring-observability",
  },
  hpe: {
    label: "Networking & Infrastructure",
    href: "/services/network-infrastructure",
  },
  broadcom: {
    label: "Networking & Infrastructure",
    href: "/services/network-infrastructure",
  },
  vmware: {
    label: "Networking & Infrastructure",
    href: "/services/network-infrastructure",
  },
  symantec: {
    label: "Cybersecurity",
    href: "/services/cybersecurity",
  },
  cyberark: {
    label: "Identity & Access",
    href: "/services/identity-access",
  },
};

function getLogoUrl(partner: Partner) {
  const logo = partner.logo_path || partner.logo_url;

  if (!logo) return "";

  if (/^https?:\/\//i.test(logo)) {
    return logo;
  }

  return `${API_ORIGIN}/storage/${logo.replace(/^\/?(storage\/)?/, "")}`;
}

function getPartnerKey(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getInitials(name: string) {
  const words = name.trim().split(/\s+/);

  if (words.length > 1) {
    return words
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }

  return name.slice(0, 2).toUpperCase();
}

export default function TechnologyPartnersPage() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchPartners() {
      try {
        const response = await fetch(`${API_URL}/partners`, {
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error("Unable to load technology partners.");
        }

        const result = await response.json();
        const items = Array.isArray(result.data)
          ? result.data
          : Array.isArray(result)
            ? result
            : [];

        const published = items
          .filter(
            (partner: Partner) =>
              partner.is_published === undefined ||
              partner.is_published === true ||
              partner.is_published === 1
          )
          .sort(
            (a: Partner, b: Partner) =>
              (a.sort_order ?? 0) - (b.sort_order ?? 0)
          );

        if (active) {
          setPartners(published);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong loading partners."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchPartners();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>
            BEONLINE ICT SOLUTIONS · OUR ECOSYSTEM
          </p>

          <h1>
            Technology partners.
            <br />
            <span>Stronger possibilities.</span>
          </h1>

          <p className={styles.intro}>
            We work with trusted technology providers to bring organizations
            reliable infrastructure, intelligent security, and better ways
            to work.
          </p>

          <a className={styles.exploreLink} href="#partners">
            MEET OUR PARTNERS <span>↓</span>
          </a>
        </div>
      </section>

      <section className={styles.directory} id="partners">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.sectionEyebrow}>OUR TECHNOLOGY ECOSYSTEM</p>
            <h2>Built on trusted technology.</h2>
          </div>

          <p className={styles.sectionDescription}>
            The platforms and providers behind the solutions we deliver.
          </p>
        </div>

        {loading && (
          <div className={styles.message}>
            Loading our technology partners...
          </div>
        )}

        {!loading && error && (
          <div className={styles.message}>
            {error} Please try again later.
          </div>
        )}

        {!loading && !error && partners.length === 0 && (
          <div className={styles.message}>
            Our technology partners will be listed here soon.
          </div>
        )}

        {!loading && !error && partners.length > 0 && (
          <div className={styles.partnerGrid}>
            {partners.map((partner) => {
              const key = getPartnerKey(partner.name);
              const service = serviceLinks[key];
              const logoUrl = getLogoUrl(partner);

              return (
                <article className={styles.partnerCard} key={partner.id}>
                  <div className={styles.cardTop}>
                    <span className={styles.partnerType}>
                      TECHNOLOGY PARTNER
                    </span>
                    <span className={styles.cardNumber}>
                      {String(partner.sort_order ?? 0).padStart(2, "0")}
                    </span>
                  </div>

                  <div className={`${styles.logoArea} ${styles[key] || ""}`}>
                    {logoUrl ? (
                      <img
                        className={styles.partnerLogo}
                        src={logoUrl}
                        alt={`${partner.name} logo`}
                        loading="lazy"
                      />
                    ) : (
                      <span className={styles.logoFallback}>
                        {getInitials(partner.name)}
                      </span>
                    )}
                  </div>

                  <div className={styles.cardContent}>
                    <h3>{partner.name}</h3>

                    {partner.category && (
                      <p className={styles.category}>{partner.category}</p>
                    )}

                    {partner.description && (
                      <p className={styles.description}>
                        {partner.description}
                      </p>
                    )}
                  </div>

                  <div className={styles.cardLinks}>
                    {service && (
                      <Link href={service.href} className={styles.serviceLink}>
                        Explore {service.label} <span>↗</span>
                      </Link>
                    )}

                    {partner.website_url && (
                      <a
                        href={partner.website_url}
                        className={styles.websiteLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Official website <span>↗</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className={styles.closing}>
        <p>THE RIGHT TECHNOLOGY. THE RIGHT EXPERTISE.</p>
        <h2>Let's build what comes next.</h2>
        <Link href="/contact" className={styles.contactLink}>
          Talk to our team <span>↗</span>
        </Link>
      </section>
    </main>
  );
}
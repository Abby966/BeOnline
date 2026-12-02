
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import styles from "./services.module.css";

const API_URL = "https://api.beonlineict.com/api";
const API_ORIGIN = "https://api.beonlineict.com";

interface Service {
  id: number;
  title: string;
  slug: string;
  short_description?: string;
  description?: string;
  image_path?: string;
  image?: string;
  image_url?: string;
}

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await fetch(`${API_URL}/services`, {
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load services.");
        }

        const result = await response.json();

        const records = Array.isArray(result.data)
          ? result.data
          : Array.isArray(result)
            ? result
            : [];

        const published = records
          .filter((item: any) => item.is_published !== false)
          .sort(
            (a: any, b: any) =>
              (a.sort_order ?? 0) - (b.sort_order ?? 0)
          );

        setServices(published);
      } catch (err) {
        console.error("Services API error:", err);
        setError("Our services are temporarily unavailable.");
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, []);

  
function getImage(service: Service) {
  // image_path contains the original, valid Framer URL.
  const image =
    service.image_path ||
    service.image_url ||
    service.image;

  if (!image) return "";

  if (/^https?:\/\//i.test(image)) return image;

  return `${API_ORIGIN}/storage/${image.replace(/^\/?(storage\/)?/, "")}`;
}
 
if (loading) {
  return (
    <main className={styles.status}>
      Loading our services...
    </main>
  );
}


  if (error || services.length === 0) {
    return (
      <main className={styles.status}>
        {error || "No services are currently available."}
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.intro}>
        <p className={styles.eyebrow}>
          BeOnline ICT SOLUTIONS · WHAT WE DO
        </p>

        <h1>Technology that moves your business forward.</h1>

        <span className={styles.scrollHint}>
          EXPLORE OUR SERVICES <span>↓</span>
        </span>
      </header>

      {/* Quick navigation */}
      <nav className={styles.quickNav} aria-label="Explore services">
        {services.map((service, index) => (
          <a
            key={service.id}
            href={`#service-${service.slug}`}
            className={styles.quickLink}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {service.title}
          </a>
        ))}
      </nav>

      {/* Full-screen service sections */}
      <div className={styles.stack}>
        {services.map((service, index) => (
          <section
            className={styles.servicePanel}
            id={`service-${service.slug}`}
            key={service.id}
            style={{ zIndex: index + 1 }}
          >
            <div className={styles.panelTopline}>
              <span>OUR SERVICES</span>
              <span>
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(services.length).padStart(2, "0")}
              </span>
            </div>

            <div className={styles.panelBody}>
              <div className={styles.copy}>
                <p className={styles.serviceIndex}>
                  SERVICE {String(index + 1).padStart(2, "0")}
                </p>

                <h2>{service.title}</h2>

                {service.short_description && (
                  <p className={styles.focus}>
                    {service.short_description}
                  </p>
                )}

                <p className={styles.description}>
                  {service.description || service.short_description}
                </p>

                <Link
                  className={styles.cta}
                  href={`/services/${service.slug}`}
                >
                  Explore this service
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <motion.div
                className={styles.visual}
                initial={{ opacity: 0, y: 28, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {getImage(service) && (
                  <img
                    src={getImage(service)}
                    alt={service.title}
                  />
                )}
                <span className={styles.imageNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </motion.div>
            </div>

            <div className={styles.panelFooter}>
              <span>BEONLINE ICT SOLUTIONS</span>
              <span>BUILT AROUND YOUR BUSINESS</span>
            </div>
          </section>
        ))}
      </div>

      <footer className={styles.endNote}>
        <p>Have a technology challenge?</p>
        <h2>Let’s find the right solution.</h2>
        <Link href="/contact" className={styles.cta}>
          Talk to an Engineer
          <span aria-hidden="true">↗</span>
        </Link>
      </footer>
    </main>
  );
}

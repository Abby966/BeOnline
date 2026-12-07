"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Cormorant_Garamond, Jost } from "next/font/google";
import styles from "./services.module.css";

/* Elegant type pairing:
   Cormorant Garamond for headings, Jost for body text */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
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

/**
 * REAL SERVICE IMAGES
 * Put your photos in:  public/images/services/
 *
 * Name each file after the service slug, for example:
 *   public/images/services/cybersecurity.jpg
 *
 * If a file has a different name or extension, list it here:
 *   "cybersecurity": "/images/services/security-team.webp",
 */
const SERVICE_IMAGES: Record<string, string> = {
  // "your-service-slug": "/images/services/your-file.jpg",
};

const IMAGE_FOLDER = "/images/services";
const IMAGE_EXTENSION = "jpg";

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

function getLocalImage(service: Service) {
  return (
    SERVICE_IMAGES[service.slug] ||
    `${IMAGE_FOLDER}/${service.slug}.${IMAGE_EXTENSION}`
  );
}

function getApiImage(service: Service) {
  const image = service.image_path || service.image_url || service.image;

  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;

  return `${API_ORIGIN}/storage/${image.replace(/^\/?(storage\/)?/, "")}`;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/* Service list at the top: links appear one after another */
const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.5 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* one reference per service page, used by the paper-flip effect */
  const panelRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await fetch(`${API_URL}/services`, {
          headers: { Accept: "application/json" },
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
          .sort((a: any, b: any) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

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

  /* PAPER FLIP EFFECT
     As the next service page slides up over the current one, the current
     page tilts back, shrinks slightly and darkens, like a sheet of paper
     being turned over. Only runs on screens large enough for stacking. */
  useEffect(() => {
    if (services.length === 0) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const stackingScreen = window.matchMedia(
      "(min-width: 821px) and (min-height: 601px)"
    );

    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const panels = panelRefs.current;

      panels.forEach((panel, index) => {
        if (!panel) return;

        const next = panels[index + 1];

        if (!next || reduceMotion.matches || !stackingScreen.matches) {
          panel.style.transform = "";
          panel.style.filter = "";
          return;
        }

        const top = next.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, 1 - top / viewport));

        panel.style.transform =
          `perspective(1600px) translateY(${(-14 * progress).toFixed(2)}px) ` +
          `scale(${(1 - 0.07 * progress).toFixed(4)}) ` +
          `rotateX(${(-6 * progress).toFixed(3)}deg)`;
        panel.style.filter = `brightness(${(1 - 0.28 * progress).toFixed(3)})`;
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [services]);

  /* If the local photo is missing, try the API image once,
     then hide the broken image. */
  function handleImageError(
    event: React.SyntheticEvent<HTMLImageElement>,
    service: Service
  ) {
    const img = event.currentTarget;
    const fallback = getApiImage(service);

    if (fallback && img.dataset.fallback !== "used") {
      img.dataset.fallback = "used";
      img.src = fallback;
    } else {
      img.style.display = "none";
    }
  }

  const fonts = `${serif.variable} ${sans.variable}`;

  if (loading) {
    return (
      <main className={`${styles.status} ${fonts}`}>
        Loading our services…
      </main>
    );
  }

  if (error || services.length === 0) {
    return (
      <main className={`${styles.status} ${fonts}`}>
        {error || "No services are currently available."}
      </main>
    );
  }

  return (
    <main className={`${styles.page} ${fonts}`}>
      {/* INTRO */}
      <header className={styles.intro}>
        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          Our Services
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        >
          Technology that moves <em>your business</em> forward.
        </motion.h1>

        <motion.p
          className={styles.lead}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        >
          Thoughtful solutions, carefully delivered, to help your
          organization run with confidence every day.
        </motion.p>
      </header>

      {/* SERVICE LIST - lines draw in, then links appear one by one */}
      <motion.nav
        className={styles.quickNav}
        aria-label="Explore services"
        variants={listVariants}
        initial="hidden"
        animate="show"
      >
        {services.map((service) => (
          <motion.a
            key={service.id}
            href={`#service-${service.slug}`}
            className={styles.quickLink}
            variants={itemVariants}
          >
            <span>{service.title}</span>
          </motion.a>
        ))}
      </motion.nav>

      {/* SERVICE PAGES - each slides over the previous like paper */}
      <div className={styles.stack}>
        {services.map((service, index) => (
          <section
            className={`${styles.servicePanel} ${
              index % 2 === 1 ? styles.reverse : ""
            }`}
            id={`service-${service.slug}`}
            key={service.id}
            ref={(element) => {
              panelRefs.current[index] = element;
            }}
            style={{ zIndex: index + 1 }}
          >
            <div className={styles.panelBody}>
              <motion.div
                className={styles.copy}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <span className={styles.rule} aria-hidden="true" />

                <h2>{service.title}</h2>

                {service.short_description && (
                  <p className={styles.focus}>{service.short_description}</p>
                )}

                <p className={styles.description}>
                  {service.description || service.short_description}
                </p>

                <Link
                  className={styles.link}
                  href={`/services/${service.slug}`}
                >
                  <span>Discover more</span>
                  <svg
                    width="22"
                    height="12"
                    viewBox="0 0 22 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 6h20M15 1l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                </Link>
              </motion.div>

              <motion.figure
                className={styles.visual}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <motion.img
                  src={getLocalImage(service)}
                  alt={service.title}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.6, ease: EASE }}
                  onError={(event) => handleImageError(event, service)}
                />
              </motion.figure>
            </div>
          </section>
        ))}
      </div>

      {/* CLOSING */}
      <footer className={styles.endNote}>
        <span className={styles.rule} aria-hidden="true" />
        <p>Have a technology challenge?</p>
        <h2>
          Let’s find the <em>right solution</em> together.
        </h2>
        <Link href="/contact" className={styles.button}>
          Talk to an Engineer
        </Link>
      </footer>
    </main>
  );
}
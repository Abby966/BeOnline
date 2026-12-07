"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { addPropertyControls, ControlType } from "@/deframer";
import s from "../views/customer.module.css";
interface Props {
  heading?: string;
  description?: string;
  showSearch?: boolean;
  showFilters?: boolean;
  showDescriptions?: boolean;
  style?: React.CSSProperties;
}

interface ApiClient {
  id: number;
  name: string;
  detail?: string | null;
  is_published?: boolean | number;
  sort_order?: number;
}

interface ApiSector {
  id: number;
  name: string;
  description?: string | null;
  is_published?: boolean | number;
  sort_order?: number;
  clients?: ApiClient[];
}

interface Client {
  id: number;
  name: string;
  detail: string;
  sortOrder: number;
}

interface Sector {
  id: number;
  name: string;
  description: string;
  clients: Client[];
}

const API_URL = "https://api.beonlineict.com/api/clients";

const DEFAULT_HEADING = "Trusted by organizations making an impact.";
const DEFAULT_DESCRIPTION =
  "We work with organizations across industries to deliver technology solutions that create lasting value.";

function isPublished(value?: boolean | number) {
  return value !== false && value !== 0;
}

/* ---------------------------------------------------------
   Motion helpers (no extra dependencies)
   --------------------------------------------------------- */

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type RevealTag = "div" | "article" | "section" | "footer";

/**
 * Fades its content up the first time it scrolls into view.
 * Content stays visible if JavaScript is off, IntersectionObserver is
 * missing, or the visitor prefers reduced motion. The animation itself
 * lives in customer.module.css (.reveal + data-state).
 */
function Reveal({
  tag = "div",
  className = "",
  delay = 0,
  children,
}: {
  tag?: RevealTag;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"idle" | "armed" | "shown">("idle");

  useIsoLayoutEffect(() => {
    const el = ref.current;

    if (
      !el ||
      typeof IntersectionObserver === "undefined" ||
      prefersReducedMotion()
    ) {
      return;
    }

    // Hide before the first paint, then show when it enters the viewport.
    setState("armed");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = tag as React.ElementType;

  return (
    <Tag
      ref={ref}
      className={`${className} ${s.reveal}`}
      data-state={state}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

/**
 * Counts up from 0 to `value` once, when it scrolls into view.
 * Smooth ease-out, lands on the exact real value, never replays.
 * With reduced motion it shows the final number straight away.
 */
function CountUp({
  value,
  suffix = "",
  delay = 700,
  duration = 2200,
}: {
  value: number;
  suffix?: string;
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const finished = useRef(false);
  const [display, setDisplay] = useState(0);
  const [visible, setVisible] = useState(false);

  // Start only when the number enters the viewport (once).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    if (finished.current || prefersReducedMotion() || value <= 0) {
      finished.current = true;
      setDisplay(value);
      return;
    }

    let frame = 0;
    let start = 0;

    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 4); // easeOutQuart

        setDisplay(Math.round(value * eased));

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          finished.current = true;
          setDisplay(value);
        }
      };

      frame = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [visible, value, delay, duration]);

  return (
    <span ref={ref} aria-hidden="true">
      {display}
      <span className={s.plus}>{suffix}</span>
    </span>
  );
}

export default function BeOnlineClients(props: Props) {
  const heading = props.heading ?? DEFAULT_HEADING;
  const description = props.description ?? DEFAULT_DESCRIPTION;
  const showSearch = props.showSearch ?? true;
  const showFilters = props.showFilters ?? true;
  const showDescriptions = props.showDescriptions ?? true;

  const [search, setSearch] = useState("");
  const [activeSector, setActiveSector] = useState("All");
  const [sectors, setSectors] = useState<Sector[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCustomers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Unexpected customers API response.");
        }

        const normalized: Sector[] = (result.data as ApiSector[])
          .filter(
            (sector) =>
              isPublished(sector.is_published) &&
              typeof sector.name === "string",
          )
          .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
          .map((sector) => ({
            id: sector.id,
            name: sector.name,
            description: sector.description ?? "",
            clients: (sector.clients ?? [])
              .filter(
                (client) =>
                  isPublished(client.is_published) &&
                  typeof client.name === "string",
              )
              .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
              .map((client) => ({
                id: client.id,
                name: client.name,
                detail: client.detail ?? "",
                sortOrder: client.sort_order ?? 0,
              })),
          }));

        setSectors(normalized);
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Customers API error:", err);
        setError(
          err instanceof Error ? err.message : "Unable to load customers.",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchCustomers();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (
      activeSector !== "All" &&
      !sectors.some((sector) => sector.name === activeSector)
    ) {
      setActiveSector("All");
    }
  }, [sectors, activeSector]);

  const sectorOptions = useMemo(
    () => ["All", ...sectors.map((sector) => sector.name)],
    [sectors],
  );

  const visibleGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sectors
      .filter(
        (sector) =>
          activeSector === "All" || sector.name === activeSector,
      )
      .map((sector) => ({
        ...sector,
        clients: sector.clients.filter(
          (client) =>
            !query ||
            client.name.toLowerCase().includes(query) ||
            client.detail.toLowerCase().includes(query) ||
            sector.name.toLowerCase().includes(query) ||
            sector.description.toLowerCase().includes(query),
        ),
      }))
      .filter((sector) => sector.clients.length > 0);
  }, [sectors, search, activeSector]);

  const totalClients = useMemo(
    () =>
      sectors.reduce((total, sector) => total + sector.clients.length, 0),
    [sectors],
  );

  return (
    <main className={s.clients} style={props.style}>
      <section className={s.hero}>
        <div className={s.inner}>
          <div className={s.eyebrow}>
            <span className={s.eyebrowLine} />
          </div>

          <div className={s.heroContent}>
            <div className={s.heroCopy}>
              <h1 className={s.heading}>{heading}</h1>
              <p className={s.description}>{description}</p>
            </div>

            <div className={s.heroMeta}>
              <span className={s.metaNumber}>
                {loading ? (
                  <span aria-hidden="true">—</span>
                ) : (
                  <>
                    <span className={s.srOnly}>{totalClients}+</span>
                    <CountUp value={totalClients} suffix="+" />
                  </>
                )}
              </span>
              <span className={s.metaLabel}>Organizations</span>
            </div>
          </div>
        </div>
      </section>

      <section className={s.directory}>
        <div className={s.inner}>
          <Reveal className={s.directoryTop}>
            <div>
              <span className={s.sectionEyebrow}>OUR PARTNERSHIPS</span>
              <h2 className={s.sectionTitle}>Organizations we work with</h2>
            </div>
            <p className={s.directoryNote}>
              A selection of organizations that place their trust in BeOnline.
            </p>
          </Reveal>

          {!loading && !error && (showSearch || showFilters) && (
            <Reveal className={s.controls} delay={80}>
              {showFilters && sectorOptions.length > 2 && (
                <div className={s.filters} role="group" aria-label="Filter by sector">
                  {sectorOptions.map((sector) => (
                    <button
                      key={sector}
                      type="button"
                      className={`${s.filter} ${
                        activeSector === sector ? s.filterActive : ""
                      }`}
                      aria-pressed={activeSector === sector}
                      onClick={() => setActiveSector(sector)}
                    >
                      {sector}
                    </button>
                  ))}
                </div>
              )}

              {showSearch && (
                <label className={s.searchWrap}>
                  <svg
                    className={s.searchIcon}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>
                  <input
                    className={s.search}
                    type="search"
                    placeholder="Search customers"
                    aria-label="Search organizations"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </label>
              )}
            </Reveal>
          )}

          <div className={s.list}>
            {loading ? (
              <div className={s.loadingGrid} aria-busy="true">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div className={s.skeleton} key={index} />
                ))}
              </div>
            ) : error ? (
              <div className={s.state} role="alert">
                <h3>Unable to load organizations</h3>
                <p>{error}</p>
                <button
                  type="button"
                  className={s.retry}
                  onClick={() => window.location.reload()}
                >
                  Try again
                </button>
              </div>
            ) : totalClients === 0 ? (
              <div className={s.state}>
                <h3>No organizations available</h3>
                <p>
                  Organizations will appear here when they are published in
                  the admin portal.
                </p>
              </div>
            ) : visibleGroups.length > 0 ? (
              visibleGroups.map((group) => (
                <section className={s.group} key={group.id}>
                  <Reveal className={s.groupHeader}>
                    <div>
                      <h3 className={s.groupTitle}>{group.name}</h3>
                      {showDescriptions && group.description && (
                        <p className={s.groupDescription}>
                          {group.description}
                        </p>
                      )}
                    </div>
                    <span className={s.groupCount}>
                      {group.clients.length}{" "}
                      {group.clients.length === 1
                        ? "organization"
                        : "organizations"}
                    </span>
                  </Reveal>

                  <div className={s.grid}>
                    {group.clients.map((client, index) => (
                      <Reveal
                        tag="article"
                        className={s.clientCard}
                        delay={(index % 3) * 90}
                        key={client.id}
                      >
                        <span className={s.cardMark} aria-hidden="true" />
                        <div className={s.cardContent}>
                          <h4 className={s.cardName}>{client.name}</h4>
                          {showDescriptions && client.detail && (
                            <p className={s.cardDetail}>{client.detail}</p>
                          )}
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </section>
              ))
            ) : (
              <div className={s.state}>
                <h3>No organizations found</h3>
                <p>Try another search term or choose a different sector.</p>
              </div>
            )}
          </div>

          <Reveal tag="footer" className={s.footer}>
            <span className={s.footerEyebrow}>BEONLINE ICT SOLUTIONS</span>
            <p>Building lasting technology partnerships.</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

BeOnlineClients.defaultProps = {
  heading: DEFAULT_HEADING,
  description: DEFAULT_DESCRIPTION,
  showSearch: true,
  showFilters: true,
  showDescriptions: true,
} as Partial<Props>;

addPropertyControls(BeOnlineClients, {
  heading: {
    type: ControlType.String,
    title: "Heading",
    defaultValue: DEFAULT_HEADING,
  },
  description: {
    type: ControlType.String,
    title: "Description",
    defaultValue: DEFAULT_DESCRIPTION,
    displayTextArea: true,
  },
  showSearch: {
    type: ControlType.Boolean,
    title: "Show Search",
    defaultValue: true,
  },
  showFilters: {
    type: ControlType.Boolean,
    title: "Show Filters",
    defaultValue: true,
  },
  showDescriptions: {
    type: ControlType.Boolean,
    title: "Show Descriptions",
    defaultValue: true,
  },
});
"use client";

import "@/styles/fonts/inter.css";
// Page-specific stylesheet (new file). The shared Cloud & Collaboration module is no longer reused or touched.
import styles from "./services-network-infrastructure.module.css";
import {
  asPage,
  cx,
  GeneratedComponentContext,
  getRootLayoutProp,
  HTMLStyle,
  Link,
  RichText,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext } from "motion/react";
import * as React from "react";
import * as eyebrow from "@/styles/text/eyebrow";
import * as body from "@/styles/text/body";
import * as display from "@/styles/text/display";
import * as cardTitle from "@/styles/text/card-title";
import * as sectionHeading from "@/styles/text/section-heading";
import * as navigation from "@/styles/text/navigation";

const breakpoints = {
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
  Phone: "(max-width: 809.98px)",
  Desktop: "(min-width: 1200px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Tablet: "hidden-tablet", Phone: "hidden-phone", Desktop: "hidden-desktop" };

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const ICONS = {
  network: "M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  wifi: "M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0M12 20h.01",
  cable: "M3 8h18v8H3zM7 8v3M10 8v3M13 8v3M16 8v3",
  support: "M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z",
  users: "M16 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM21 20v-1a4 4 0 0 0-3-3.9M16 4.1a3.5 3.5 0 0 1 0 6.8",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
};

/** Existing partners, unchanged. Only an icon was added for display. */
const partners = [
  {
    name: "Cisco",
    url: "https://www.cisco.com",
    note: "Switching & routing",
    icon: ICONS.network,
  },
  {
    name: "Fortinet",
    url: "https://www.fortinet.com",
    note: "Firewalls & network security",
    icon: ICONS.shield,
  },
  {
    name: "Dell Technologies",
    url: "https://www.dell.com",
    note: "Servers & storage",
    icon: ICONS.server,
  },
];

const capabilities = [
  {
    title: "Network Design & Implementation",
    text: "LAN, WAN and Wi-Fi networks planned around your sites and how your teams work.",
    points: ["Routers and switches", "Wi-Fi coverage and access points", "Network configuration"],
    icon: ICONS.wifi,
  },
  {
    title: "Structured Cabling",
    text: "Organized, labeled cabling and network rooms that are easy to maintain and extend.",
    points: ["Network and fiber optic cabling", "Patch panels and racks", "Cable organization"],
    icon: ICONS.cable,
  },
  {
    title: "Server Infrastructure",
    text: "Servers and storage set up for the applications your organization runs.",
    points: ["Server installation", "Storage", "Server-room infrastructure"],
    icon: ICONS.server,
  },
  {
    title: "Network Security",
    text: "Protection and controlled access for your network and the people who use it.",
    points: ["Firewalls", "Network protection", "Secure access"],
    icon: ICONS.shield,
  },
  {
    title: "Technical Support & Maintenance",
    text: "Practical help to keep your network and infrastructure running as intended.",
    points: ["Network troubleshooting", "Configuration changes", "Maintenance and technical assistance"],
    icon: ICONS.support,
  },
];

const steps = [
  { title: "Assess", text: "Review your sites, requirements and existing setup." },
  { title: "Design", text: "Plan the network and infrastructure layout." },
  { title: "Deploy", text: "Install and configure the agreed equipment." },
  { title: "Test & Support", text: "Check performance, hand over documentation and provide technical assistance." },
];

const heroTags = ["Network design", "Structured cabling", "Servers & storage", "Network security", "Support & maintenance"];

/* ------------------------------------------------------------------ */
/*  SMALL HELPERS                                                      */
/* ------------------------------------------------------------------ */

/** Becomes true the first time the element scrolls into view. */
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = React.useRef<T>(null);
  const [seen, setSeen] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, seen] as const;
}

/** Gentle fade and rise when scrolled into view. */
function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      className={cx(styles.reveal, seen && styles.revealIn, className)}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

/** Word-by-word slide-up text reveal. */
function SplitText({ text, start = 0 }: { text: string; start?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.2);
  return (
    <span ref={ref} className={cx(styles.split, seen && styles.splitIn)} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <React.Fragment key={i}>
          <span className={styles.word} aria-hidden="true">
            <span style={{ "--i": i + start } as React.CSSProperties}>{word}</span>
          </span>{" "}
        </React.Fragment>
      ))}
    </span>
  );
}

function Icon({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  ILLUSTRATION (inline SVG, no image files needed)                   */
/* ------------------------------------------------------------------ */

type DiagramNodeProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  sub: string;
  icon: string;
  dark?: boolean;
};

function DiagramNode({ x, y, w = 164, h = 56, title, sub, icon, dark = false }: DiagramNodeProps) {
  const cy = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={dark ? "#102E49" : "#ffffff"} stroke={dark ? "#102E49" : "#cfdce7"} strokeWidth="1.5" />
      <rect x={x + 12} y={cy - 14} width="28" height="28" rx="7" fill={dark ? "#1b4264" : "#e7f6f8"} />
      <g transform={`translate(${x + 14} ${cy - 12})`}>
        <path d={icon} fill="none" stroke={dark ? "#35C7CF" : "#159EAE"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <text x={x + 50} y={cy - 2} fontSize="11.5" fontWeight="600" fill={dark ? "#ffffff" : "#102E49"} fontFamily="Inter, Arial, sans-serif">
        {title}
      </text>
      <text x={x + 50} y={cy + 13} fontSize="10" fill={dark ? "#a9c3d8" : "#5b7184"} fontFamily="Inter, Arial, sans-serif">
        {sub}
      </text>
    </g>
  );
}

function InfrastructureDiagram() {
  return (
    <svg
      className={styles.heroSvg}
      viewBox="0 0 604 400"
      role="img"
      aria-label="Diagram: users, Wi-Fi and office sites connect through a switch and router. A firewall sits between the network and the internet, and the switch also connects to servers and storage."
    >
      {/* Connections */}
      <g fill="none" strokeLinecap="round" strokeWidth="1.75">
        <path d="M448 64 H396" stroke="#159EAE" className={styles.flow} />
        <path d="M314 92 V176" stroke="#159EAE" className={styles.flow} />
        <path d="M180 64 C206 64 206 196 232 196" stroke="#159EAE" className={styles.flow} />
        <path d="M180 208 H232" stroke="#159EAE" className={styles.flow} />
        <path d="M180 344 C206 344 206 224 232 224" stroke="#159EAE" className={styles.flow} />
        <path d="M396 210 H448" stroke="#159EAE" className={styles.flow} />
      </g>

      {/* Users and access */}
      <DiagramNode x={16} y={36} title="Users & devices" sub="Wired and wireless" icon={ICONS.users} />
      <DiagramNode x={16} y={180} title="Wi-Fi network" sub="Access points" icon={ICONS.wifi} />
      <DiagramNode x={16} y={316} title="Office sites" sub="LAN and WAN links" icon={ICONS.network} />

      {/* Security edge */}
      <DiagramNode x={232} y={36} title="Firewall" sub="Secure access" icon={ICONS.shield} />
      <DiagramNode x={448} y={36} w={140} title="Internet" sub="Remote access" icon={ICONS.globe} />

      {/* Core */}
      <DiagramNode x={232} y={176} h={68} title="Switch & router" sub="Core network" icon={ICONS.network} dark />

      {/* Servers and storage */}
      <g>
        <rect x="448" y="150" width="140" height="200" rx="10" fill="#ffffff" stroke="#cfdce7" strokeWidth="1.5" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="462" y={166 + i * 40} width="112" height="30" rx="6" fill="#eef3f7" stroke="#d6e1ea" />
            <circle cx="476" cy={181 + i * 40} r="3.5" fill="#35C7CF" />
            <rect x="490" y={177 + i * 40} width="60" height="5" rx="2.5" fill="#102E49" fillOpacity="0.55" />
            <rect x="490" y={185 + i * 40} width="38" height="4" rx="2" fill="#102E49" fillOpacity="0.25" />
          </g>
        ))}
        <text x="462" y="318" fontSize="11.5" fontWeight="600" fill="#102E49" fontFamily="Inter, Arial, sans-serif">
          Servers & storage
        </text>
        <text x="462" y="333" fontSize="10" fill="#5b7184" fontFamily="Inter, Arial, sans-serif">
          Server room
        </text>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const ServicesNetworkItInfrastructurePage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const scopingClassNames = cx(
    styles.page,
    eyebrow.className,
    display.className,
    body.className,
    sectionHeading.className,
    cardTitle.className,
    navigation.className,
  );

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const componentScopeId = "nW7Kq2Xa9";

  const [stepsRef, stepsSeen] = useInView<HTMLOListElement>(0.3);

  useCustomCursors({});

  return (
    <GeneratedComponentContext.Provider
      value={{
        activeVariantId: baseVariant,
        humanReadableVariantMap: { Desktop: "Desktop", Phone: "Phone", Tablet: "Tablet" },
        primaryVariantId: "Desktop",
        hiddenClassNames,
      }}
    >
      <LayoutGroup id={layoutId ?? componentScopeId}>
        <HTMLStyle value="html body { background: none; }" />
        <motion.div
          {...restProps}
          className={cx(scopingClassNames, styles.root, className)}
          ref={refBinding}
          style={style}
        >
          {/* ===== HERO ===== */}
          <motion.div className={styles.pageIntroduction} data-name="Page introduction" layout={motionLayout}>
            <div className={styles.heroCopy}>
              <RichText className={styles.text} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <p className="text-eyebrow" dir="auto">
                    OUR SERVICES
                  </p>
                </>
              </RichText>

              <RichText className={styles.text2} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <h1 className="text-display" dir="auto">
                    <SplitText text="Network & IT Infrastructure" start={1} />
                  </h1>
                </>
              </RichText>

              <div className={styles.accentLine} />

              <Reveal delay={150}>
                <RichText className={styles.text3} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      BeOnline plans, installs and supports the network and IT infrastructure that organizations
                      in Ethiopia rely on every day. From structured cabling, LAN, WAN and Wi-Fi to servers,
                      storage, firewalls and ongoing technical support, the work is scoped to your sites and
                      requirements.
                    </p>
                  </>
                </RichText>
              </Reveal>

              <Reveal delay={250}>
                <ul className={styles.chips}>
                  {heroTags.map((tag) => (
                    <li key={tag} className={styles.chip}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={320}>
                <div className={styles.heroButtons}>
                  <Link href="/contact" motionChild nodeId="cta-contact" openInNewTab={false} relValues={[]} smoothScroll={false}>
                    <motion.a className={styles.btnPrimary}>
                      Talk to an Engineer <Arrow />
                    </motion.a>
                  </Link>
                  <Link href="/services" motionChild nodeId="cta-services" openInNewTab={false} relValues={[]} smoothScroll={false}>
                    <motion.a className={styles.btnGhost}>All services</motion.a>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className={styles.heroArt}>
              <InfrastructureDiagram />
            </div>
          </motion.div>

          {/* ===== KEY CAPABILITIES ===== */}
          <motion.div className={styles.keyCapabilities} data-name="Key capabilities" layout={motionLayout}>
            <RichText className={styles.text4} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  <SplitText text="Infrastructure your systems can rely on" />
                </h2>
              </>
            </RichText>

            <Reveal delay={100}>
              <RichText className={styles.text5} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                    A well-planned network and server environment keeps your applications, devices and people
                    connected. Equipment, capacity and security settings are chosen to suit your sites and your
                    budget, and layouts are documented so they are straightforward to support.
                  </p>
                </>
              </RichText>
            </Reveal>

            <div className={styles.capGrid}>
              {capabilities.map((c, i) => (
                <Reveal
                  key={c.title}
                  delay={(i % 3) * 80}
                  className={cx(styles.capItem, i >= 3 && styles.capItemWide)}
                >
                  <div className={styles.capCard}>
                    <div className={styles.capIcon}>
                      <Icon d={c.icon} />
                    </div>
                    <h4 className={styles.cardTitle}>{c.title}</h4>
                    <p className={styles.cardText}>{c.text}</p>
                    <ul className={styles.capList}>
                      {c.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>

            <RichText
              className={styles.howBeOnlineDelivers}
              data-name="How BeOnline delivers"
              fonts={["Inter"]}
              verticalAlignment="top"
              withExternalLayout
            >
              <>
                <h3 className="text-card-title" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  <SplitText text="How BeOnline delivers" />
                </h3>
              </>
            </RichText>

            <Reveal delay={80}>
              <RichText className={styles.text7} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                    A simple four-stage process, from understanding your requirements to handing over a tested
                    installation with documentation and admin guidance.
                  </p>
                </>
              </RichText>
            </Reveal>

            <ol ref={stepsRef} className={cx(styles.steps, stepsSeen && styles.stepsIn)}>
              {steps.map((s, i) => (
                <li key={s.title} className={styles.step} style={{ "--k": i } as React.CSSProperties}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <h4 className={styles.cardTitle}>{s.title}</h4>
                  <p className={styles.cardText}>{s.text}</p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* ===== PARTNERS ===== */}
          <motion.div
            className={styles.technologyPartners}
            data-border
            data-name="Technology Partners"
            layout={motionLayout}
          >
            <RichText className={styles.text8} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto">
                  <SplitText text="Technology Partners for This Solution" />
                </h2>
              </>
            </RichText>

            <Reveal delay={100}>
              <div className={styles.partnerList}>
                {partners.map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.partnerCard}
                    aria-label={`${p.name} official website (opens in a new tab)`}
                  >
                    
                    <span className={styles.partnerText}>
                      <span className={styles.partnerName}>{p.name}</span>
                      <span className={styles.partnerNote}>{p.note}</span>
                    </span>
                    <span className={styles.partnerArrow}>
                      <Arrow />
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={160}>
              <p className={styles.partnerHint}>Select a partner to visit their official website.</p>
            </Reveal>
          </motion.div>

          {/* ===== RELATED SERVICES ===== */}
          <motion.div className={styles.relatedServices} data-name="Related services" layout={motionLayout}>
            <RichText className={styles.text10} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto">
                  <SplitText text="Related services" />
                </h2>
              </>
            </RichText>

            <div className={styles.relatedGrid}>
              <Reveal delay={80}>
                <Link href="/services/cloud-collaboration" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                  <motion.a className={styles.relatedCard}>
                    <span>Cloud &amp; Collaboration</span>
                    <Arrow />
                  </motion.a>
                </Link>
              </Reveal>
              <Reveal delay={160}>
                <Link href="/services/cybersecurity" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                  <motion.a className={styles.relatedCard}>
                    <span>Cybersecurity</span>
                    <Arrow />
                  </motion.a>
                </Link>
              </Reveal>
            </div>
          </motion.div>

          {/* ===== CONTACT CTA ===== */}
          <motion.div className={styles.ctaBand} data-name="Contact CTA" layout={motionLayout}>
            <div className={styles.ctaPanel}>
              <div className={styles.ctaCopy}>
                <RichText className={styles.text12} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      Planning a network or infrastructure project?
                    </h2>
                  </>
                </RichText>
                <RichText className={styles.text11} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      Tell us about your sites and requirements, and our engineers will help you scope the work.
                    </p>
                  </>
                </RichText>
              </div>
              <Link href="/contact" motionChild nodeId="cta-contact-band" openInNewTab={false} relValues={[]} smoothScroll={false}>
                <motion.a className={styles.btnLight}>
                  Talk to an Engineer <Arrow />
                </motion.a>
              </Link>
            </div>
          </motion.div>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(ServicesNetworkItInfrastructurePage);

ServicesNetworkItInfrastructurePage.displayName = "Network & IT Infrastructure";

ServicesNetworkItInfrastructurePage.defaultProps = { height: 2400, width: 1200 };
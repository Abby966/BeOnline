
"use client";

import "@/styles/fonts/inter.css";
import styles from "./services-cybersecurity.module.css";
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
  Desktop: "(min-width: 1200px)",
  Phone: "(max-width: 809.98px)",
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Desktop: "hidden-desktop", Phone: "hidden-phone", Tablet: "hidden-tablet" };

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

/** Add more partners here: { name, url, note }. */
const partners = [
  { name: "Fortinet", url: "https://www.fortinet.com", note: "Network security" },
  { name: "Cisco", url: "https://www.cisco.com", note: "Networking & security" },
  { name: "Kaspersky", url: "https://www.kaspersky.com", note: "Endpoint protection" },
];

const ICONS = {
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  firewall: "M3 5h18v14H3z M3 10h18 M3 15h18 M9 5v5 M15 10v5 M9 15v4",
  laptop: "M4 5h16v11H4z M2 19h20",
  radar: "M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0 M12 3a9 9 0 1 0 9 9 M12 7.5a4.5 4.5 0 1 0 4.5 4.5 M12 12l6-6",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  pulse: "M3 12h4l3-8 4 16 3-8h4",
  bell: "M6 9a6 6 0 1 1 12 0c0 6 3 7 3 7H3s3-1 3-7 M10 21a2 2 0 0 0 4 0",
};

const capabilities = [
  {
    title: "Network Security & Firewalls",
    text: "Installation and configuration of network security solutions and firewalls to help protect business networks.",
    icon: ICONS.firewall,
  },
  {
    title: "Endpoint Protection",
    text: "Antivirus and endpoint security solutions to help protect business computers and servers against malware and other threats.",
    icon: ICONS.laptop,
  },
  {
    title: "Kaspersky Security Solutions",
    text: "Security products and solutions that help organizations protect their IT environments and devices.",
    icon: ICONS.shield,
  },
  {
    title: "Security Updates & Maintenance",
    text: "Security updates, antivirus maintenance and preventive IT maintenance to keep systems protected and maintained.",
    icon: ICONS.pulse,
  },
  {
    title: "Data Backup & Protection",
    text: "Backup solutions that help organizations protect important business data and support data recovery.",
    icon: ICONS.eye,
  },
  {
    title: "Technical Support",
    text: "Remote and onsite assistance, troubleshooting and corrective maintenance for IT systems.",
    icon: ICONS.bell,
  },
];

const steps = [
  { title: "Assess", text: "Review IT environment and requirements" },
  { title: "Recommend", text: "Select suitable security solutions" },
  { title: "Deploy", text: "Install and configure agreed products" },
  { title: "Validate", text: "Test configurations and protection" },
  { title: "Support", text: "Provide technical assistance and maintenance" },
];

const heroTags = [
  "Network Security",
  "Firewalls",
  "Endpoint Protection",
  "Kaspersky",
  "Data Backup",
];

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

/** Fade up with blur-to-sharp focus when scrolled into view. */
function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.15);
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

function Icon({ d }: { d: string }) {
  return (
    <svg
      width="24"
      height="24"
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
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  ILLUSTRATIONS (inline SVG, no image files needed)                  */
/* ------------------------------------------------------------------ */

const SHIELD_PATH = "M260 118 L342 150 V216 C342 268 306 302 260 320 C214 302 178 268 178 216 V150 Z";

function ShieldHeroArt() {
  const nodes = [
    { x: 92, y: 118, label: "Firewall", d: "0s" },
    { x: 428, y: 108, label: "Email", d: "1.2s" },
    { x: 440, y: 322, label: "Network", d: "2.1s" },
    { x: 84, y: 326, label: "Endpoint", d: "0.7s" },
  ];

  return (
    <svg
      className={styles.heroSvg}
      viewBox="0 0 520 440"
      role="img"
      aria-label="Illustration of a shield protecting connected systems"
    >
      <defs>
        <linearGradient id="csShield" gradientUnits="userSpaceOnUse" x1="180" y1="120" x2="340" y2="320">
          <stop offset="0" stopColor="#4fd1ff" />
          <stop offset="0.55" stopColor="#0876c9" />
          <stop offset="1" stopColor="#0b4f86" />
        </linearGradient>
        <radialGradient id="csGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#4fd1ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#4fd1ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="csScan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="csClip">
          <path d={SHIELD_PATH} />
        </clipPath>
      </defs>

      <circle cx="260" cy="220" r="210" fill="url(#csGlow)" />
      <circle className={styles.spin} cx="260" cy="220" r="185" fill="none" stroke="#0876c9" strokeOpacity="0.28" strokeDasharray="3 9" strokeWidth="1.5" />
      <circle className={styles.spinReverse} cx="260" cy="220" r="140" fill="none" stroke="#139aa7" strokeOpacity="0.35" strokeDasharray="10 10" strokeWidth="1.5" />
      <circle className={styles.pulseRing} cx="260" cy="220" r="95" fill="none" stroke="#4fd1ff" strokeWidth="2" />

      {nodes.map((n) => (
        <line key={n.label} className={styles.flow} x1="260" y1="220" x2={n.x} y2={n.y} stroke="#0876c9" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      ))}

      <g className={styles.float}>
        <path d={SHIELD_PATH} fill="url(#csShield)" />
        <path d={SHIELD_PATH} fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" />
        <g clipPath="url(#csClip)">
          <rect className={styles.scanBeam} x="170" y="90" width="180" height="70" fill="url(#csScan)" />
        </g>
        <path d="M245 214v-14a15 15 0 0 1 30 0v14" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        <rect x="233" y="212" width="54" height="44" rx="10" fill="#fff" />
        <circle cx="260" cy="230" r="6" fill="#0b263c" />
        <rect x="257" y="233" width="6" height="14" rx="3" fill="#0b263c" />
      </g>

      {nodes.map((n) => (
        <g key={n.label} className={styles.floatSlow} style={{ animationDelay: n.d }}>
          <g transform={`translate(${n.x} ${n.y})`}>
            <circle r="30" fill="#fff" stroke="#cfe3f1" strokeWidth="2" />
            <path d="M0 -13 L12 -8 V2 C12 9 6 13 0 15 C-6 13 -12 9 -12 2 V-8 Z" fill="#0b263c" />
            <path d="M-5 1l4 4 7-8" fill="none" stroke="#4fd1ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-32" y="38" width="64" height="22" rx="11" fill="#0b263c" />
            <text y="53" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" fontFamily="Inter, Arial, sans-serif">
              {n.label}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

function MonitorArt() {
  const bars = [
    { x: 64, h: 34 },
    { x: 92, h: 56 },
    { x: 120, h: 42 },
    { x: 148, h: 70 },
    { x: 176, h: 50 },
    { x: 204, h: 82 },
    { x: 232, h: 60 },
  ];
  return (
    <svg className={styles.devicesSvg} viewBox="0 0 420 300" role="img" aria-label="Security monitoring dashboard">
      <defs>
        <linearGradient id="csDev" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0876c9" />
          <stop offset="1" stopColor="#139aa7" />
        </linearGradient>
      </defs>

      <g className={styles.floatSlow}>
        <rect x="30" y="40" width="300" height="190" rx="14" fill="#0b263c" />
        <rect x="40" y="50" width="280" height="170" rx="8" fill="url(#csDev)" />
        <rect x="54" y="62" width="70" height="8" rx="4" fill="#fff" fillOpacity="0.85" />
        <circle cx="300" cy="66" r="5" fill="#4fd1ff" className={styles.blink} />

        {bars.map((b, i) => (
          <rect
            key={b.x}
            className={styles.bar}
            style={{ animationDelay: `${i * 0.25}s` }}
            x={b.x}
            y={200 - b.h}
            width="16"
            height={b.h}
            rx="4"
            fill="#fff"
            fillOpacity="0.8"
          />
        ))}

        <polyline
          className={styles.flow}
          points="60,160 100,140 140,150 180,115 220,128 260,96 304,108"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="150" y="232" width="60" height="14" rx="4" fill="#9db6c8" />
        <rect x="110" y="246" width="140" height="10" rx="5" fill="#9db6c8" />
      </g>

      <g className={styles.float} style={{ animationDelay: "0.8s" }}>
        <path d="M350 92 L392 108 V144 C392 172 374 188 350 198 C326 188 308 172 308 144 V108 Z" fill="#0b263c" />
        <path d="M350 100 L384 113 V143 C384 166 369 180 350 189 C331 180 316 166 316 143 V113 Z" fill="url(#csDev)" />
        <path d="M335 144l11 11 19-22" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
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

const ServicesCybersecurityPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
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

  const componentScopeId = "Hrrf00KAi";

  const [stepsRef, stepsSeen] = useInView<HTMLDivElement>(0.3);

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
              <Reveal>
                <RichText className={styles.text} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-eyebrow" dir="auto">
                      OUR SERVICES
                    </p>
                  </>
                </RichText>
              </Reveal>

              <RichText className={styles.text2} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <h1 className="text-display" dir="auto">
                    <SplitText text="Cybersecurity" start={1} />
                  </h1>
                </>
              </RichText>

              <div className={styles.accentLine} />

              <Reveal delay={250}>
                <RichText className={styles.text3} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      BeOnline helps organizations protect their IT environments through network security,
                      endpoint protection and IT security solutions. Our services include firewall configuration,
                      Kaspersky security solutions, antivirus protection, security updates, data backup and
                      technical support, based on each organization's requirements.
                    </p>
                  </>
                </RichText>
              </Reveal>

              <Reveal delay={400}>
                <div className={styles.chips}>
                  {heroTags.map((tag, i) => (
                    <span key={tag} className={styles.chip} style={{ "--k": i } as React.CSSProperties}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={520}>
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
              <ShieldHeroArt />
            </div>
          </motion.div>

          {/* ===== KEY CAPABILITIES ===== */}
          <motion.div className={styles.keyCapabilities} data-name="Key capabilities" layout={motionLayout}>
            <RichText className={styles.text4} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  <SplitText text="Protecting your business IT environment" />
                </h2>
              </>
            </RichText>

            <Reveal delay={150}>
              <RichText className={styles.text5} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                    BeOnline provides practical IT security solutions that help organizations protect their
                    networks, computers, servers and business data through security products, configuration
                    and maintenance.
                  </p>
                </>
              </RichText>
            </Reveal>

            <Reveal delay={250}>
              <RichText className={styles.text6} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                    Solutions are selected and configured according to organizational requirements, existing
                    infrastructure and agreed service scope.
                  </p>
                </>
              </RichText>
            </Reveal>

            <div className={styles.capGrid}>
              {capabilities.map((c, i) => (
                <Reveal key={c.title} delay={(i % 3) * 110}>
                  <div className={styles.capCard}>
                    <div className={styles.capIcon}>
                      <Icon d={c.icon} />
                    </div>
                    <h4 className={styles.cardTitle}>{c.title}</h4>
                    <p className={styles.cardText}>{c.text}</p>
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

            <div className={styles.deliverRow}>
              <div className={styles.deliverCopy}>
                <Reveal delay={100}>
                  <RichText className={styles.text7} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                    <>
                      <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                        We review your existing IT environment, identify security requirements, recommend
                        suitable solutions, configure the agreed products, test their operation and provide
                        technical guidance and support.
                      </p>
                    </>
                  </RichText>
                </Reveal>
              </div>
              <Reveal delay={200} className={styles.deviceWrap}>
                <MonitorArt />
              </Reveal>
            </div>

            <div ref={stepsRef} className={cx(styles.steps, stepsSeen && styles.stepsIn)}>
              <div className={styles.stepsLine} />
              {steps.map((s, i) => (
                <div key={s.title} className={styles.step} style={{ "--k": i } as React.CSSProperties}>
                  <div className={styles.stepNum}>{i + 1}</div>
                  <h4 className={styles.cardTitle}>{s.title}</h4>
                  <p className={styles.cardText}>{s.text}</p>
                </div>
              ))}
            </div>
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
                  <SplitText text="Technology Solutions We Work With" />
                </h2>
              </>
            </RichText>

            <div className={styles.partnerList}>
              {partners.map((p, i) => (
                <Reveal key={p.name} delay={150 + i * 120} className={styles.partnerItem}>
                  <a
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
                </Reveal>
              ))}
            </div>

            <Reveal delay={450}>
              <p className={styles.partnerHint}>Select a partner to visit their official website.</p>
            </Reveal>
          </motion.div>

          {/* ===== RELATED SERVICES ===== */}
          <motion.div className={styles.relatedServices} data-name="Related services" layout={motionLayout}>
            <RichText className={styles.text12} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto">
                  <SplitText text="Related services" />
                </h2>
              </>
            </RichText>

            <div className={styles.relatedGrid}>
              <Reveal delay={100}>
                <Link href="/services/it-service-management" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                  <motion.a className={styles.relatedCard}>
                    <span>IT Service Management</span>
                    <Arrow />
                  </motion.a>
                </Link>
              </Reveal>
              <Reveal delay={220}>
                <Link href="/services/managed-it-services" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                  <motion.a className={styles.relatedCard}>
                    <span>Managed IT Services</span>
                    <Arrow />
                  </motion.a>
                </Link>
              </Reveal>
            </div>
          </motion.div>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(ServicesCybersecurityPage);

ServicesCybersecurityPage.displayName = "Cybersecurity";

ServicesCybersecurityPage.defaultProps = { height: 2600, width: 1200 };

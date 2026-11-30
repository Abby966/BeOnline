
"use client";

import "@/styles/fonts/inter.css";
import styles from "./services-identity-access.module.css";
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

/**
 * Add more partners here: { name, url, note, mark, logo? }.
 * `mark` is the short monogram shown in the badge.
 * If you add a real logo file (e.g. "/images/cyberark.png"), set `logo` and it replaces the monogram.
 */
const partners: { name: string; url: string; note: string; mark: string; logo?: string }[] = [
  { name: "CyberArk", url: "https://www.cyberark.com", note: "Privileged access security", mark: "CA" },
  { name: "Microsoft", url: "https://www.microsoft.com", note: "Identity & cloud platform", mark: "M" },
];

const ICONS = {
  lifecycle: "M4 12a8 8 0 0 1 14-5.3 M20 4v4h-4 M20 12a8 8 0 0 1-14 5.3 M4 20v-4h4",
  auth: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z M9 12l2 2 4-4",
  perms: "M4 6h16 M4 12h16 M4 18h16 M8 4v4 M16 10v4 M10 16v4",
  admin: "M12 2l3 6 6 .8-4.4 4.2 1 6L12 16l-5.6 3 1-6L3 8.8 9 8z",
  key: "M15 8a4 4 0 1 1-3.5 6L4 21v-3H1 M16 6.5h.01",
  plug: "M9 2v6 M15 2v6 M6 8h12v4a6 6 0 0 1-12 0V8z M12 18v4",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
};

const capabilities = [
  {
    title: "User Account Management",
    text: "Assistance with setting up, updating and removing user accounts as employees join, change roles or leave an organization.",
    icon: ICONS.lifecycle,
  },
  {
    title: "Access Configuration",
    text: "Configuration of user access to business systems, applications and organizational resources according to approved requirements.",
    icon: ICONS.auth,
  },
  {
    title: "User Permissions",
    text: "Configuration of account permissions to help ensure employees have access to the systems and resources required for their work.",
    icon: ICONS.perms,
  },
  {
    title: "Administrator Account Security",
    text: "Attention to administrator accounts and privileged access when configuring and supporting business IT environments.",
    icon: ICONS.admin,
  },
  {
    title: "Account & Credential Protection",
    text: "Practical guidance and security configuration to help organizations protect user accounts and login credentials.",
    icon: ICONS.key,
  },
  {
    title: "Microsoft Environment Access",
    text: "Support with user access and account configuration within agreed Microsoft 365 and cloud environments.",
    icon: ICONS.plug,
  },
];

const steps = [
  { title: "Review", text: "Understand users and access requirements" },
  { title: "Plan", text: "Agree accounts and permission requirements" },
  { title: "Configure", text: "Set up agreed accounts and access" },
  { title: "Validate", text: "Check user access and permissions" },
  { title: "Support", text: "Provide technical assistance and updates" },
];

const heroTags = [
  "User Accounts",
  "Access Configuration",
  "Permissions",
  "Account Security",
  "Microsoft 365",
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

function IdentityHeroArt() {
  const nodes = [
    { x: 92, y: 118, label: "Employees", d: "0s", app: false },
    { x: 428, y: 108, label: "Partners", d: "1.2s", app: false },
    { x: 440, y: 322, label: "Admins", d: "2.1s", app: false },
    { x: 84, y: 326, label: "Apps", d: "0.7s", app: true },
  ];

  return (
    <svg
      className={styles.heroSvg}
      viewBox="0 0 520 440"
      role="img"
      aria-label="Illustration of identity and access controls connecting people and applications"
    >
      <defs>
        <linearGradient id="iaCard" gradientUnits="userSpaceOnUse" x1="180" y1="140" x2="340" y2="300">
          <stop offset="0" stopColor="#4fd1ff" />
          <stop offset="0.55" stopColor="#0876c9" />
          <stop offset="1" stopColor="#139aa7" />
        </linearGradient>
        <radialGradient id="iaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#4fd1ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#4fd1ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="260" cy="220" r="210" fill="url(#iaGlow)" />
      <circle className={styles.spin} cx="260" cy="220" r="185" fill="none" stroke="#0876c9" strokeOpacity="0.28" strokeDasharray="3 9" strokeWidth="1.5" />
      <circle className={styles.spinReverse} cx="260" cy="220" r="140" fill="none" stroke="#139aa7" strokeOpacity="0.35" strokeDasharray="10 10" strokeWidth="1.5" />
      <circle className={styles.pulseRing} cx="260" cy="220" r="95" fill="none" stroke="#4fd1ff" strokeWidth="2" />

      {nodes.map((n) => (
        <line key={n.label} className={styles.flow} x1="260" y1="220" x2={n.x} y2={n.y} stroke="#0876c9" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
      ))}

      <g className={styles.float}>
        <rect x="170" y="150" width="180" height="140" rx="20" fill="url(#iaCard)" />
        <rect x="170" y="150" width="180" height="140" rx="20" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="3" />
        <circle cx="222" cy="205" r="22" fill="#fff" />
        <circle cx="222" cy="198" r="8" fill="#0b263c" />
        <path d="M208 218a14 11 0 0 1 28 0z" fill="#0b263c" />
        <rect x="256" y="190" width="68" height="9" rx="4.5" fill="#fff" fillOpacity="0.85" />
        <rect x="256" y="210" width="50" height="9" rx="4.5" fill="#fff" fillOpacity="0.5" />
        <rect x="190" y="248" width="130" height="9" rx="4.5" fill="#fff" fillOpacity="0.5" />
        {/* padlock badge */}
        <circle cx="332" cy="280" r="32" fill="#0b263c" stroke="#fff" strokeWidth="3" />
        <path d="M322 278v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
        <rect x="316" y="277" width="32" height="24" rx="6" fill="#4fd1ff" />
        <circle cx="332" cy="287" r="3.5" fill="#0b263c" />
        <rect x="330.5" y="288" width="3" height="8" rx="1.5" fill="#0b263c" />
      </g>

      {nodes.map((n) => (
        <g key={n.label} className={styles.floatSlow} style={{ animationDelay: n.d }}>
          <g transform={`translate(${n.x} ${n.y})`}>
            <circle r="30" fill="#fff" stroke="#cfe3f1" strokeWidth="2" />
            {n.app ? (
              <g fill="#0b263c">
                <rect x="-12" y="-12" width="10" height="10" rx="2.5" />
                <rect x="2" y="-12" width="10" height="10" rx="2.5" />
                <rect x="-12" y="2" width="10" height="10" rx="2.5" />
                <rect x="2" y="2" width="10" height="10" rx="2.5" fill="#139aa7" />
              </g>
            ) : (
              <>
                <circle cy="-7" r="8" fill="#0b263c" />
                <path d="M-14 15a14 12 0 0 1 28 0z" fill="#0b263c" />
              </>
            )}
            <rect x="-36" y="38" width="72" height="22" rx="11" fill="#0b263c" />
            <text y="53" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" fontFamily="Inter, Arial, sans-serif">
              {n.label}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

function AccessArt() {
  return (
    <svg className={styles.devicesSvg} viewBox="0 0 420 300" role="img" aria-label="A user verified before reaching an application">
      <defs>
        <linearGradient id="iaDev" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0876c9" />
          <stop offset="1" stopColor="#139aa7" />
        </linearGradient>
      </defs>

      {/* User */}
      <g className={styles.floatSlow}>
        <circle cx="64" cy="150" r="44" fill="#fff" stroke="#cfe3f1" strokeWidth="2" />
        <circle cx="64" cy="138" r="14" fill="#0b263c" />
        <path d="M38 176a26 20 0 0 1 52 0z" fill="#0b263c" />
        <rect x="26" y="204" width="76" height="22" rx="11" fill="#0b263c" />
        <text x="64" y="219" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" fontFamily="Inter, Arial, sans-serif">
          User
        </text>
      </g>

      {/* Application */}
      <g className={styles.floatSlow} style={{ animationDelay: "1s" }}>
        <rect x="262" y="84" width="140" height="132" rx="14" fill="#0b263c" />
        <rect x="270" y="92" width="124" height="116" rx="8" fill="url(#iaDev)" />
        <rect x="282" y="104" width="52" height="8" rx="4" fill="#fff" fillOpacity="0.85" />
        <rect x="282" y="124" width="98" height="8" rx="4" fill="#fff" fillOpacity="0.5" />
        <rect x="282" y="142" width="76" height="8" rx="4" fill="#fff" fillOpacity="0.5" />
        <circle cx="366" cy="184" r="14" fill="#fff" />
        <path d="M359 184l5 5 9-10" fill="none" stroke="#139aa7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="296" y="224" width="72" height="22" rx="11" fill="#0b263c" />
        <text x="332" y="239" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" fontFamily="Inter, Arial, sans-serif">
          Application
        </text>
      </g>

      {/* Flow */}
      <path className={styles.flow} d="M110 150 C 128 150, 140 150, 158 150" fill="none" stroke="#0876c9" strokeWidth="2.5" strokeLinecap="round" />
      <path className={styles.flow} d="M232 150 C 244 150, 252 150, 260 150" fill="none" stroke="#139aa7" strokeWidth="2.5" strokeLinecap="round" />

      {/* Verification lock */}
      <g className={styles.float}>
        <circle cx="195" cy="150" r="36" fill="#fff" stroke="#cfe3f1" strokeWidth="2" />
        <circle cx="195" cy="150" r="28" fill="none" stroke="#0876c9" strokeWidth="3" strokeDasharray="4 5" className={styles.spin2} />
        <path d="M186 148v-5a9 9 0 0 1 18 0v5" fill="none" stroke="#0b263c" strokeWidth="4" strokeLinecap="round" />
        <rect x="181" y="147" width="28" height="21" rx="5" fill="#0b263c" />
        <circle cx="195" cy="156" r="3" fill="#4fd1ff" />
      </g>

      {/* Key */}
      <g className={styles.float} style={{ animationDelay: "0.6s" }}>
        <circle cx="196" cy="52" r="15" fill="none" stroke="#139aa7" strokeWidth="5" />
        <path d="M208 60l30 22 M226 72l8-8 M236 80l8-8" fill="none" stroke="#139aa7" strokeWidth="5" strokeLinecap="round" />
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

const ServicesIdentityAccessPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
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

  const componentScopeId = "JXTJu585e";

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
                    <SplitText text="Identity & Access Management" start={1} />
                  </h1>
                </>
              </RichText>

              <div className={styles.accentLine} />

              <Reveal delay={250}>
                <RichText className={styles.text3} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      BeOnline helps organizations configure and support user accounts and access to business
                      IT systems. This can include user account setup and updates, access permissions,
                      administrator account security and account configuration within agreed Microsoft 365
                      and cloud environments.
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
              <IdentityHeroArt />
            </div>
          </motion.div>

          {/* ===== KEY CAPABILITIES ===== */}
          <motion.div className={styles.keyCapabilities} data-name="Key capabilities" layout={motionLayout}>
            <RichText className={styles.text4} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  <SplitText text="Managing user access to business systems" />
                </h2>
              </>
            </RichText>

            <Reveal delay={150}>
              <RichText className={styles.text5} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                    Proper account and access configuration helps employees use the systems they need while
                    helping organizations maintain control over user permissions and administrator accounts.
                  </p>
                </>
              </RichText>
            </Reveal>

            <Reveal delay={250}>
              <RichText className={styles.text6} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                    BeOnline provides configuration and technical support according to the customer's
                    infrastructure, selected technology and agreed service requirements.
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
                        We review the organization's account and access requirements, agree the necessary
                        configurations, set up or update approved accounts and permissions, check access,
                        and provide technical guidance and support.
                      </p>
                    </>
                  </RichText>
                </Reveal>
              </div>
              <Reveal delay={200} className={styles.deviceWrap}>
                <AccessArt />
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
                  <SplitText text="Technology Partners" />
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
              <p className={styles.partnerHint}>Select a platform to visit its official website.</p>
            </Reveal>
          </motion.div>

          {/* ===== RELATED SERVICES ===== */}
          <motion.div className={styles.relatedServices} data-name="Related services" layout={motionLayout}>
            <RichText className={styles.text11} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto">
                  <SplitText text="Related services" />
                </h2>
              </>
            </RichText>

            <div className={styles.relatedGrid}>
              <Reveal delay={100}>
                <Link href="/services/monitoring-observability" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                  <motion.a className={styles.relatedCard}>
                    <span>IT Monitoring &amp; Observability</span>
                    <Arrow />
                  </motion.a>
                </Link>
              </Reveal>
              <Reveal delay={220}>
                <Link href="/services/data-protection" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                  <motion.a className={styles.relatedCard}>
                    <span>Data Protection &amp; Business Continuity</span>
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

export default asPage(ServicesIdentityAccessPage);

ServicesIdentityAccessPage.displayName = "Identity & Access Management";

ServicesIdentityAccessPage.defaultProps = { height: 2600, width: 1200 };

"use client";

import "@/styles/fonts/inter.css";
import styles from "./services-monitoring-observability.module.css";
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
import { AnimatePresence, LayoutGroup, motion, MotionConfigContext, useReducedMotion } from "motion/react";
import * as React from "react";
import * as eyebrow from "@/styles/text/eyebrow";
import * as body from "@/styles/text/body";
import * as display from "@/styles/text/display";
import * as cardTitle from "@/styles/text/card-title";
import * as sectionHeading from "@/styles/text/section-heading";
import * as navigation from "@/styles/text/navigation";

const breakpoints = {
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
  Desktop: "(min-width: 1200px)",
  Phone: "(max-width: 809.98px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Tablet: "hidden-tablet", Desktop: "hidden-desktop", Phone: "hidden-phone" };

/* ---------- Content ---------- */

const highlights = ["Network monitoring", "Server performance", "Alerts & notifications", "Reports & insights"];

/** Words that cycle in the "Monitoring visibility for your ..." line. */
const rotatingWords = ["networks", "servers", "infrastructure", "systems"];

/** Scrolling keyword band. */
const tickerItems = [
  "Network monitoring",
  "Infrastructure monitoring",
  "Server performance",
  "Availability visibility",
  "Performance alerts",
  "Event notifications",
  "Troubleshooting support",
  "Monitoring reports",
  "Infrastructure insights",
];

type Capability = { title: string; text: string; icon: string };

const capabilities: Capability[] = [
  {
    title: "Network & Infrastructure Monitoring",
    text: "Visibility into the status and performance of network devices and supporting infrastructure.",
    icon: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  },
  {
    title: "Server & System Performance",
    text: "Monitoring of key performance indicators such as CPU, memory and storage usage on servers and systems.",
    icon: "M3 12h4l3-8 4 16 3-8h4",
  },
  {
    title: "Availability & Uptime Visibility",
    text: "Visibility into whether monitored systems and services are available, helping teams spot outages.",
    icon: "M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6zM9 12l2 2 4-4",
  },
  {
    title: "Alerts & Event Notifications",
    text: "Configured thresholds and notifications that tell IT teams when performance or availability issues occur.",
    icon: "M6 17V11a6 6 0 1112 0v6l2 2H4zM10 21h4",
  },
  {
    title: "Troubleshooting & Investigation",
    text: "Monitoring data and event history that support the diagnosis of slow systems and outages.",
    icon: "M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5",
  },
  {
    title: "Reports & Infrastructure Insights",
    text: "Availability and performance reports that help teams review trends and plan improvements.",
    icon: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  },
];

const steps = [
  { title: "Identify", text: "Identify the critical systems and the indicators that matter most to your organization." },
  { title: "Configure", text: "Configure monitoring and alert thresholds for the agreed systems and infrastructure." },
  { title: "Review", text: "Review signals, alerts and reports with your team to understand what they show." },
  { title: "Document & Tune", text: "Document ownership and adjust monitoring as your environment changes." },
];

/** Technology names link to each vendor's official website. Not a claim of official partnership. */
const technologies = [
  { name: "SolarWinds", focus: "IT monitoring and management software", href: "https://www.solarwinds.com/" },
  { name: "ManageEngine", focus: "IT management and monitoring software", href: "https://www.manageengine.com/" },
  { name: "Cisco", focus: "Networking and infrastructure technology", href: "https://www.cisco.com/" },
];

const ExternalIcon = () => (
  <svg className={styles.externalIcon} viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d="M6 3h7v7M13 3 5 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EASE = [0.22, 1, 0.36, 1] as const;

/** Variants that collapse to plain fades when the visitor prefers reduced motion. */
const makeVariants = (reduce: boolean) => ({
  stagger: (gap = 0.1, delay = 0) => ({
    hidden: {},
    show: { transition: { staggerChildren: gap, delayChildren: delay } },
  }),
  up: {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : 0.8, ease: EASE } },
  },
  card: {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: reduce ? 0.2 : 0.7, ease: EASE } },
  },
  word: {
    hidden: reduce ? { opacity: 0 } : { y: "115%", rotate: 4 },
    show: { opacity: 1, y: "0%", rotate: 0, transition: { duration: reduce ? 0.2 : 0.8, ease: EASE } },
  },
  badge: {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 },
    show: { opacity: 1, scale: 1, transition: { duration: reduce ? 0.2 : 0.5, ease: EASE } },
  },
});

const inView = { once: true, amount: 0.2 } as const;

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

/** Splits text into words that slide up from a mask, one after another. */
const WordReveal = ({
  text,
  v,
  shimmer = false,
}: {
  text: string;
  v: ReturnType<typeof makeVariants>;
  shimmer?: boolean;
}) => (
  <motion.span className={styles.words} variants={v.stagger(0.09)}>
    {text.split(" ").map((w, i) => (
      <React.Fragment key={`${w}-${i}`}>
        <span className={styles.word}>
          <motion.span className={cx(styles.wordInner, shimmer && styles.wordShimmer)} variants={v.word}>
            {w}
          </motion.span>
        </span>{" "}
      </React.Fragment>
    ))}
  </motion.span>
);

/** Cycles through a list of words with a vertical slide transition. */
const RotatingWord = ({ words, reduce }: { words: string[]; reduce: boolean }) => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setIndex((n) => (n + 1) % words.length), 2600);
    return () => window.clearInterval(timer);
  }, [reduce, words.length]);

  return (
    <span className={styles.rotatorWindow}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[index]}
          className={styles.rotatorWord}
          initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
          transition={{ duration: reduce ? 0.2 : 0.45, ease: EASE }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

/** Pointer-following spotlight position for cards. */
const trackPointer = (e: React.MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
};

const ServicesMonitoringObservabilityPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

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

  const componentScopeId = "i0WOsPqYh";

  useCustomCursors({});

  const reduce = !!useReducedMotion();
  const v = React.useMemo(() => makeVariants(reduce), [reduce]);

  const isPhone = baseVariant === "Phone";
  const lineVariants = {
    hidden: reduce ? { opacity: 0 } : isPhone ? { scaleY: 0 } : { scaleX: 0 },
    show: { opacity: 1, scaleX: 1, scaleY: 1, transition: { duration: reduce ? 0.2 : 1.4, ease: EASE, delay: reduce ? 0 : 0.2 } },
  };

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
          {/* ---------- Page introduction ---------- */}
          <motion.section className={styles.pageIntroduction} data-name="Page introduction" layout={motionLayout}>
            <motion.div className={styles.introCopy} variants={v.stagger(0.12, 0.1)} initial="hidden" animate="show">
              <motion.div className={styles.fullWidth} variants={v.up}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-eyebrow" dir="auto">OUR SERVICES</p>
                  </>
                </RichText>
              </motion.div>
              <div className={styles.fullWidth}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <h1 className="text-display" dir="auto">
                      <WordReveal text="IT Monitoring & Observability" v={v} shimmer />
                    </h1>
                  </>
                </RichText>
              </div>
              <motion.div className={styles.fullWidth} variants={v.up}>
                <RichText className={styles.lead} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      BeOnline helps organizations in Ethiopia gain visibility into their IT environments by configuring
                      monitoring for networks, servers and infrastructure. Alerts, event notifications and performance
                      reports help IT teams understand what is happening across their systems and investigate issues
                      with better context.
                    </p>
                  </>
                </RichText>
              </motion.div>
              <motion.p className={styles.rotatorLine} variants={v.up}>
                <span className={styles.rotatorLabel}>Monitoring visibility for your</span>
                <RotatingWord words={rotatingWords} reduce={reduce} />
              </motion.p>
              <motion.ul className={styles.chips} variants={v.stagger(0.07)}>
                {highlights.map((c) => (
                  <motion.li key={c} variants={v.up}>
                    {c}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.section>

          {/* ---------- Scrolling keyword band ---------- */}
          <motion.div
            className={styles.ticker}
            data-name="Service keywords"
            variants={v.up}
            initial="hidden"
            whileInView="show"
            viewport={inView}
          >
            <div className={styles.tickerTrack}>
              {[0, 1].map((copy) => (
                <ul key={copy} className={styles.tickerGroup} aria-hidden={copy === 1 ? "true" : undefined}>
                  {tickerItems.map((t) => (
                    <li key={`${copy}-${t}`} className={styles.tickerItem}>
                      {t}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </motion.div>

          {/* ---------- Key capabilities ---------- */}
          <motion.section className={styles.keyCapabilities} data-name="Key capabilities" layout={motionLayout}>
            <motion.div className={styles.sectionHead} variants={v.stagger(0.12)} initial="hidden" whileInView="show" viewport={inView}>
              <div className={styles.fullWidth}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      <WordReveal text="Visibility for Faster IT Investigation" v={v} />
                    </h2>
                  </>
                </RichText>
              </div>
              <motion.div className={styles.fullWidth} variants={v.up}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      Earlier, clearer signals help IT teams investigate slow systems and outages and prioritize attention
                      with better context. Monitoring supports diagnosis but cannot prevent every disruption, and
                      coverage is agreed for each engagement.
                    </p>
                  </>
                </RichText>
              </motion.div>
            </motion.div>

            <motion.ul className={styles.capabilityGrid} variants={v.stagger(0.1)} initial="hidden" whileInView="show" viewport={inView}>
              {capabilities.map((c) => (
                <motion.li
                  key={c.title}
                  className={styles.capabilityCard}
                  variants={v.card}
                  onMouseMove={trackPointer}
                  whileHover={reduce ? undefined : { y: -6 }}
                >
                  <span className={styles.capabilityIcon} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d={c.icon} />
                    </svg>
                  </span>
                  <h3 className="text-card-title" dir="auto">{c.title}</h3>
                  <p className="text-body" dir="auto">{c.text}</p>
                </motion.li>
              ))}
            </motion.ul>
          </motion.section>

          {/* ---------- Delivery steps ---------- */}
          <motion.section className={styles.deliverySteps} data-name="Service delivery" layout={motionLayout}>
            <motion.div className={styles.fullWidth} variants={v.stagger(0.1)} initial="hidden" whileInView="show" viewport={inView}>
              <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                    <WordReveal text="How BeOnline Delivers Monitoring" v={v} />
                  </h2>
                </>
              </RichText>
            </motion.div>

            <motion.ol className={styles.steps} variants={v.stagger(0.18, 0.2)} initial="hidden" whileInView="show" viewport={inView}>
              <motion.span className={styles.stepsLine} variants={lineVariants} aria-hidden="true" />
              {steps.map((s, i) => (
                <motion.li key={s.title} className={styles.step} variants={v.up}>
                  <motion.span className={styles.stepIndex} variants={v.badge}>{i + 1}</motion.span>
                  <h3 className="text-card-title" dir="auto">{s.title}</h3>
                  <p className="text-body" dir="auto">{s.text}</p>
                </motion.li>
              ))}
            </motion.ol>
          </motion.section>

          {/* ---------- Monitoring technologies ---------- */}
          <motion.section className={styles.technologyPartners} data-name="Monitoring technologies" layout={motionLayout}>
            <motion.div className={styles.sectionHead} variants={v.stagger(0.12)} initial="hidden" whileInView="show" viewport={inView}>
              <div className={styles.fullWidth}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      <WordReveal text="Monitoring Technologies We Work With" v={v} />
                    </h2>
                  </>
                </RichText>
              </div>
              <motion.div className={styles.fullWidth} variants={v.up}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      We work with established monitoring and infrastructure technologies. Each name opens the
                      vendor&rsquo;s official website in a new tab.
                    </p>
                  </>
                </RichText>
              </motion.div>
            </motion.div>

            <motion.ul className={styles.techList} variants={v.stagger(0.1)} initial="hidden" whileInView="show" viewport={inView}>
              {technologies.map((t) => (
                <motion.li key={t.name} variants={v.up}>
                  <a
                    className={styles.techLink}
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.name} official website (opens in a new tab)`}
                  >
                    <span className={styles.techName}>{t.name}</span>
                    <span className={styles.techFocus}>{t.focus}</span>
                    <ExternalIcon />
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.section>

          {/* ---------- Related services ---------- */}
          <motion.section className={styles.relatedServices} data-name="Related services" layout={motionLayout}>
            <motion.div className={styles.fullWidth} variants={v.stagger(0.1)} initial="hidden" whileInView="show" viewport={inView}>
              <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                <>
                  <h2 className="text-section-heading" dir="auto">
                    <WordReveal text="Related services" v={v} />
                  </h2>
                </>
              </RichText>
            </motion.div>
            <motion.div className={styles.relatedGrid} variants={v.stagger(0.12)} initial="hidden" whileInView="show" viewport={inView}>
              <Link href="/services/data-protection" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                <motion.a className={cx("link-navigation", styles.relatedCard)} variants={v.up} whileTap={reduce ? undefined : { scale: 0.98 }}>
                  <span className={styles.relatedLabel}>Data Protection &amp; Business Continuity</span>
                  <span className={styles.relatedGo} aria-hidden="true">→</span>
                </motion.a>
              </Link>
              <Link href="/services/it-consulting" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                <motion.a className={cx("link-navigation", styles.relatedCard)} variants={v.up} whileTap={reduce ? undefined : { scale: 0.98 }}>
                  <span className={styles.relatedLabel}>IT Consulting &amp; Solution Implementation</span>
                  <span className={styles.relatedGo} aria-hidden="true">→</span>
                </motion.a>
              </Link>
            </motion.div>
          </motion.section>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(ServicesMonitoringObservabilityPage);

ServicesMonitoringObservabilityPage.displayName = "IT Monitoring & Observability";

ServicesMonitoringObservabilityPage.defaultProps = { height: 2000, width: 1200 };
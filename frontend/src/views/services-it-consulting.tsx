"use client";

import "@/styles/fonts/inter.css";
import styles from "./services-it-consulting.module.css";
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

const highlights = ["IT Assessment", "Solution Planning", "Infrastructure Design", "Implementation"];

/** Words that cycle in the "Practical technology advice for your ..." line. */
const rotatingWords = ["infrastructure", "systems", "network", "migrations"];

/** Scrolling keyword band. */
const tickerItems = [
  "IT assessment",
  "Requirements review",
  "Solution planning",
  "Infrastructure design",
  "Solution selection",
  "Deployment",
  "Configuration",
  "Migration",
  "Integration",
  "Testing",
  "Technical handover",
];

type Capability = { title: string; text: string; icon: string };

const capabilities: Capability[] = [
  {
    title: "IT Requirements Assessment",
    text: "Review of your business needs, existing systems and constraints before any technology is proposed.",
    icon: "M9 4h6l1 2h3v14H5V6h3zM9 12l2 2 4-4",
  },
  {
    title: "Infrastructure Planning",
    text: "Practical planning and design of the infrastructure your organization needs to support its operations.",
    icon: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  },
  {
    title: "Solution Selection",
    text: "Technology advice that helps you compare suitable options and choose a solution that fits your scope.",
    icon: "M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5",
  },
  {
    title: "Deployment & Configuration",
    text: "Installation and configuration of agreed infrastructure, systems and software.",
    icon: "M14 6l4 4-9 9H5v-4zM13 7l4 4",
  },
  {
    title: "Migration & Integration",
    text: "Moving to new systems and connecting them with your existing environment, as agreed for the project.",
    icon: "M4 8h13l-3-3M20 16H7l3 3",
  },
  {
    title: "Testing & Technical Handover",
    text: "Testing of the delivered solution, with documentation and handover so your team can use and support it.",
    icon: "M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6zM9 12l2 2 4-4",
  },
];

const steps = [
  { title: "Assess Requirements", text: "Understand your business needs, existing systems and technical constraints." },
  { title: "Recommend Solutions", text: "Plan suitable options and agree the proposed solution and scope with your team." },
  { title: "Implement & Configure", text: "Carry out the agreed deployment, configuration, migration and integration." },
  { title: "Test & Handover", text: "Test the solution and hand over documentation so your team can use it with confidence." },
];

/** Technology names link to each vendor's official website. Not a claim of official partnership. */
const technologies = [
  { name: "Microsoft", focus: "Software and cloud platforms", href: "https://www.microsoft.com/" },
  { name: "Cisco", focus: "Networking technology", href: "https://www.cisco.com/" },
  { name: "Dell Technologies", focus: "Servers and storage", href: "https://www.dell.com/" },
  { name: "Hewlett Packard Enterprise", focus: "Infrastructure technology", href: "https://www.hpe.com/" },
  { name: "Fortinet", focus: "Network security", href: "https://www.fortinet.com/" },
  { name: "Huawei", focus: "ICT infrastructure", href: "https://www.huawei.com/" },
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

const ServicesItConsultingPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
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

  const componentScopeId = "vYZRTuTu2";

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
                      <WordReveal text="IT Consulting & Solution Implementation" v={v} shimmer />
                    </h1>
                  </>
                </RichText>
              </div>
              <motion.div className={styles.fullWidth} variants={v.up}>
                <RichText className={styles.lead} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      BeOnline helps businesses in Ethiopia assess their IT needs, plan technology solutions and implement suitable infrastructure and systems. We provide practical technology advice and carry out agreed deployment, configuration, migration, integration, testing and technical handover, with scope tailored to each customer’s requirements.
                    </p>
                  </>
                </RichText>
              </motion.div>
              <motion.p className={styles.rotatorLine} variants={v.up}>
                <span className={styles.rotatorLabel}>Practical technology advice for your</span>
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
                      <WordReveal text="From Technology Planning to Implementation" v={v} />
                    </h2>
                  </>
                </RichText>
              </div>
              <motion.div className={styles.fullWidth} variants={v.up}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      A clear assessment and plan helps teams compare options and agree a path forward before work begins. Recommendations and implementation scope are tailored to your requirements and agreed for each engagement.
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
                    <WordReveal text="How BeOnline Delivers IT Consulting" v={v} />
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

          {/* ---------- Technology solutions ---------- */}
          <motion.section className={styles.technologyPartners} data-name="Technology solutions" layout={motionLayout}>
            <motion.div className={styles.sectionHead} variants={v.stagger(0.12)} initial="hidden" whileInView="show" viewport={inView}>
              <div className={styles.fullWidth}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      <WordReveal text="Technology Solutions We Work With" v={v} />
                    </h2>
                  </>
                </RichText>
              </div>
              <motion.div className={styles.fullWidth} variants={v.up}>
                <RichText className={styles.fullWidth} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
                  <>
                    <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                      Solutions are selected to fit your scope from the technology platforms and vendors we work with. Each name opens the vendor&rsquo;s official website in a new tab.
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
              <Link href="/services/network-infrastructure" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                <motion.a className={cx("link-navigation", styles.relatedCard)} variants={v.up} whileTap={reduce ? undefined : { scale: 0.98 }}>
                  <span className={styles.relatedLabel}>Network &amp; IT Infrastructure</span>
                  <span className={styles.relatedGo} aria-hidden="true">→</span>
                </motion.a>
              </Link>
              <Link href="/services/cloud-collaboration" motionChild nodeId="link" openInNewTab={false} relValues={[]} smoothScroll={false}>
                <motion.a className={cx("link-navigation", styles.relatedCard)} variants={v.up} whileTap={reduce ? undefined : { scale: 0.98 }}>
                  <span className={styles.relatedLabel}>Cloud &amp; Collaboration</span>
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

export default asPage(ServicesItConsultingPage);

ServicesItConsultingPage.displayName = "IT Consulting & Solution Implementation";

ServicesItConsultingPage.defaultProps = { height: 2200, width: 1200 };
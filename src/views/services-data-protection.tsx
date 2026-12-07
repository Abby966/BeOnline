
"use client";

import "@/styles/fonts/inter.css";
import styles from "./services-data-protection.module.css";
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
const hiddenClassNames = {
  Desktop: "hidden-desktop",
  Phone: "hidden-phone",
  Tablet: "hidden-tablet",
};

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const partners: {
  name: string;
  url: string;
  note: string;
  mark: string;
  logo?: string;
}[] = [
  {
    name: "Microsoft",
    url: "https://www.microsoft.com",
    note: "Cloud & software",
    mark: "M",
  },
  {
    name: "HPE",
    url: "https://www.hpe.com",
    note: "Servers & storage",
    mark: "HPE",
  },
  {
    name: "Broadcom/VMware",
    url: "https://www.broadcom.com",
    note: "Virtualization",
    mark: "B/V",
  },
];

const ICONS = {
  backup:
    "M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  restore:
    "M3 12a9 9 0 1 0 3-6.7 M3 4v5h5 M12 8v4l3 2",
  shield:
    "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  test:
    "M9 3h6 M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3",
  doc:
    "M7 3h8l4 4v14H7z M15 3v4h4 M10 12h6 M10 16h6",
  flag:
    "M5 21V4 M5 4h12l-2 4 2 4H5",
};

const capabilities = [
  {
    title: "Data Backup Solutions",
    text: "Backup solutions that help organizations protect important business information and maintain copies of critical data.",
    icon: ICONS.backup,
  },
  {
    title: "Data Storage & Protection",
    text: "Storage and IT protection solutions designed to help safeguard business information and support reliable access to data.",
    icon: ICONS.shield,
  },
  {
    title: "Server & Infrastructure Support",
    text: "Support for servers, storage systems and IT infrastructure that businesses rely on to access and manage their information.",
    icon: ICONS.restore,
  },
  {
    title: "Data Recovery Support",
    text: "Technical assistance with restoring access to backed-up information, subject to the backup solution and available recovery capabilities.",
    icon: ICONS.test,
  },
  {
    title: "Backup Maintenance",
    text: "Technical maintenance and support for backup and data protection solutions within the agreed service scope.",
    icon: ICONS.doc,
  },
  {
    title: "IT Continuity Support",
    text: "Practical IT support that helps organizations maintain their systems and address disruptions affecting business operations.",
    icon: ICONS.flag,
  },
];

const steps = [
  {
    title: "Assess",
    text: "Data, systems and business requirements",
  },
  {
    title: "Recommend",
    text: "Suitable backup and storage solutions",
  },
  {
    title: "Configure",
    text: "Agreed solution and settings",
  },
  {
    title: "Verify & Support",
    text: "Check implementation and provide support",
  },
];

const heroTags = [
  "Data Backup",
  "Data Protection",
  "Storage Solutions",
  "Server Support",
  "IT Continuity",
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
function SplitText({
  text,
  start = 0,
}: {
  text: string;
  start?: number;
}) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.2);

  return (
    <span
      ref={ref}
      className={cx(styles.split, seen && styles.splitIn)}
      aria-label={text}
    >
      {text.split(" ").map((word, i) => (
        <React.Fragment key={i}>
          <span className={styles.word} aria-hidden="true">
            <span style={{ "--i": i + start } as React.CSSProperties}>
              {word}
            </span>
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
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  ILLUSTRATIONS (inline SVG, no image files needed)                  */
/* ------------------------------------------------------------------ */

function DataHeroArt() {
  const nodes = [
    { x: 92, y: 118, label: "Backup", d: "0s" },
    { x: 428, y: 108, label: "Recovery", d: "1.2s" },
    { x: 440, y: 322, label: "Protection", d: "2.1s" },
    { x: 84, y: 326, label: "Storage", d: "0.7s" },
  ];

  const disks = [150, 196, 242];

  return (
    <svg
      className={styles.heroSvg}
      viewBox="0 0 520 440"
      role="img"
      aria-label="Illustration of protected business data with backup and recovery"
    >
      <defs>
        <linearGradient
          id="dpDisk"
          gradientUnits="userSpaceOnUse"
          x1="190"
          y1="150"
          x2="330"
          y2="282"
        >
          <stop offset="0" stopColor="#4fd1ff" />
          <stop offset="0.55" stopColor="#0876c9" />
          <stop offset="1" stopColor="#139aa7" />
        </linearGradient>

        <radialGradient id="dpGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#4fd1ff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#4fd1ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="260" cy="220" r="210" fill="url(#dpGlow)" />

      <circle
        className={styles.spin}
        cx="260"
        cy="220"
        r="185"
        fill="none"
        stroke="#0876c9"
        strokeOpacity="0.28"
        strokeDasharray="3 9"
        strokeWidth="1.5"
      />

      <circle
        className={styles.spinReverse}
        cx="260"
        cy="220"
        r="140"
        fill="none"
        stroke="#139aa7"
        strokeOpacity="0.35"
        strokeDasharray="10 10"
        strokeWidth="1.5"
      />

      <circle
        className={styles.pulseRing}
        cx="260"
        cy="220"
        r="95"
        fill="none"
        stroke="#4fd1ff"
        strokeWidth="2"
      />

      {nodes.map((n) => (
        <line
          key={n.label}
          className={styles.flow}
          x1="260"
          y1="220"
          x2={n.x}
          y2={n.y}
          stroke="#0876c9"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}

      <g className={styles.float}>
        {disks.map((y, i) => (
          <g key={y}>
            <rect
              x="190"
              y={y}
              width="140"
              height="40"
              rx="12"
              fill="url(#dpDisk)"
            />

            <rect
              x="190"
              y={y}
              width="140"
              height="40"
              rx="12"
              fill="none"
              stroke="#fff"
              strokeOpacity="0.45"
              strokeWidth="2"
            />

            <circle cx="214" cy={y + 20} r="5" fill="#fff" />

            <circle
              className={styles.blink}
              style={{ animationDelay: `${i * 0.4}s` }}
              cx="232"
              cy={y + 20}
              r="3.5"
              fill="#bff3ff"
            />

            <rect
              x="262"
              y={y + 16}
              width="52"
              height="8"
              rx="4"
              fill="#fff"
              fillOpacity="0.55"
            />
          </g>
        ))}

        <path
          d="M330 262 L368 276 V306 C368 328 352 340 330 348 C308 340 292 328 292 306 V276 Z"
          fill="#0b263c"
        />

        <path
          d="M330 270 L360 281 V305 C360 322 348 332 330 339 C312 332 300 322 300 305 V281 Z"
          fill="#139aa7"
        />

        <path
          d="M316 304l10 10 19-21"
          fill="none"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {nodes.map((n) => (
        <g
          key={n.label}
          className={styles.floatSlow}
          style={{ animationDelay: n.d }}
        >
          <g transform={`translate(${n.x} ${n.y})`}>
            <circle r="30" fill="#fff" stroke="#cfe3f1" strokeWidth="2" />

            <circle
              r="13"
              fill="none"
              stroke="#0b263c"
              strokeWidth="2.5"
            />

            <path
              d="M0 -7v7l5 3"
              fill="none"
              stroke="#139aa7"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <rect
              x="-34"
              y="38"
              width="68"
              height="22"
              rx="11"
              fill="#0b263c"
            />

            <text
              y="53"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#fff"
              fontFamily="Inter, Arial, sans-serif"
            >
              {n.label}
            </text>
          </g>
        </g>
      ))}
    </svg>
  );
}

function RecoveryArt() {
  return (
    <svg
      className={styles.devicesSvg}
      viewBox="0 0 420 300"
      role="img"
      aria-label="Illustration of business data moving between storage and recovered systems"
    >
      <defs>
        <linearGradient id="dpDev" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0876c9" />
          <stop offset="1" stopColor="#139aa7" />
        </linearGradient>
      </defs>

      {/* Source system */}
      <g className={styles.floatSlow}>
        <rect x="24" y="96" width="112" height="124" rx="14" fill="#0b263c" />

        {[108, 142, 176].map((y) => (
          <g key={y}>
            <rect
              x="34"
              y={y}
              width="92"
              height="26"
              rx="7"
              fill="url(#dpDev)"
            />

            <circle cx="48" cy={y + 13} r="4" fill="#fff" />

            <rect
              x="62"
              y={y + 9}
              width="48"
              height="8"
              rx="4"
              fill="#fff"
              fillOpacity="0.6"
            />
          </g>
        ))}

        <rect x="52" y="228" width="56" height="10" rx="5" fill="#9db6c8" />
      </g>

      {/* Recovered system */}
      <g className={styles.floatSlow} style={{ animationDelay: "1s" }}>
        <rect
          x="284"
          y="96"
          width="112"
          height="124"
          rx="14"
          fill="#0b263c"
        />

        {[108, 142, 176].map((y) => (
          <g key={y}>
            <rect
              x="294"
              y={y}
              width="92"
              height="26"
              rx="7"
              fill="url(#dpDev)"
            />

            <circle cx="308" cy={y + 13} r="4" fill="#fff" />

            <rect
              x="322"
              y={y + 9}
              width="48"
              height="8"
              rx="4"
              fill="#fff"
              fillOpacity="0.6"
            />
          </g>
        ))}

        <rect x="312" y="228" width="56" height="10" rx="5" fill="#9db6c8" />

        <circle
          cx="384"
          cy="96"
          r="17"
          fill="#139aa7"
          stroke="#fff"
          strokeWidth="3"
        />

        <path
          d="M376 96l5 5 10-11"
          fill="none"
          stroke="#fff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Data flow */}
      <path
        className={styles.flow}
        d="M138 150 C 170 150, 175 150, 186 150"
        fill="none"
        stroke="#0876c9"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        className={styles.flow}
        d="M234 150 C 250 150, 262 150, 282 150"
        fill="none"
        stroke="#139aa7"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Restore clock */}
      <g className={styles.float}>
        <circle
          cx="210"
          cy="150"
          r="30"
          fill="#fff"
          stroke="#cfe3f1"
          strokeWidth="2"
        />

        <circle
          cx="210"
          cy="150"
          r="22"
          fill="none"
          stroke="#0876c9"
          strokeWidth="3"
          strokeDasharray="4 5"
          className={styles.spin2}
        />

        <path
          d="M210 138v13l9 5"
          fill="none"
          stroke="#0b263c"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Cloud copy */}
      <g className={styles.float} style={{ animationDelay: "0.6s" }}>
        <circle cx="190" cy="52" r="20" fill="#cfe9f7" />
        <circle cx="216" cy="46" r="26" fill="#cfe9f7" />
        <circle cx="242" cy="54" r="18" fill="#cfe9f7" />
        <rect
          x="170"
          y="52"
          width="90"
          height="20"
          rx="10"
          fill="#cfe9f7"
        />
      </g>

      <path
        className={styles.flow}
        d="M210 76 V116"
        fill="none"
        stroke="#4fd1ff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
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

const ServicesDataProtectionPage = React.forwardRef<HTMLDivElement, Props>(
  function (props, ref) {
    const refBinding = useFallbackRef(ref);

    const defaultLayoutId = React.useId();

    const { style, className, layoutId, variant, ...restProps } =
      getProps(props);

    const [baseVariant] = useHydratedBreakpointVariants(
      variant,
      breakpoints,
      false,
      hiddenClassNames,
    );

    const scopingClassNames = cx(
      styles.page,
      eyebrow.className,
      display.className,
      body.className,
      sectionHeading.className,
      cardTitle.className,
      navigation.className,
    );

    const hasLayoutTemplate =
      React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

    const hasInheritedFlowEffect = Boolean(
      (
        React.useContext(MotionConfigContext)?.transition as
          | { layout?: unknown }
          | undefined
      )?.layout,
    );

    const motionLayout = getRootLayoutProp(
      hasLayoutTemplate,
      hasInheritedFlowEffect,
    );

    const componentScopeId = "RZiVfYmxx";

    const [stepsRef, stepsSeen] = useInView<HTMLDivElement>(0.3);

    useCustomCursors({});

    return (
      <GeneratedComponentContext.Provider
        value={{
          activeVariantId: baseVariant,
          humanReadableVariantMap: {
            Desktop: "Desktop",
            Phone: "Phone",
            Tablet: "Tablet",
          },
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
            <motion.div
              className={styles.pageIntroduction}
              data-name="Page introduction"
              layout={motionLayout}
            >
              <div className={styles.heroCopy}>
                <Reveal>
                  <RichText
                    className={styles.text}
                    fonts={["Inter"]}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <p className="text-eyebrow" dir="auto">
                        OUR SERVICES
                      </p>
                    </>
                  </RichText>
                </Reveal>

                <RichText
                  className={styles.text2}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <h1 className="text-display" dir="auto">
                      <SplitText
                        text="Data Protection & Business Continuity"
                        start={1}
                      />
                    </h1>
                  </>
                </RichText>

                <div className={styles.accentLine} />

                <Reveal delay={250}>
                  <RichText
                    className={styles.text3}
                    fonts={["Inter"]}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <p
                        className="text-body"
                        dir="auto"
                        style={{ "--df-text-alignment": "start" }}
                      >
                        BeOnline helps organizations protect business
                        information through data backup, storage, IT security
                        and infrastructure support. We help businesses identify
                        suitable data protection solutions and support their
                        implementation and maintenance according to their
                        requirements and agreed service scope.
                      </p>
                    </>
                  </RichText>
                </Reveal>

                <Reveal delay={400}>
                  <div className={styles.chips}>
                    {heroTags.map((tag, i) => (
                      <span
                        key={tag}
                        className={styles.chip}
                        style={{ "--k": i } as React.CSSProperties}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={520}>
                  <div className={styles.heroButtons}>
                    <Link
                      href="/contact"
                      motionChild
                      nodeId="cta-contact"
                      openInNewTab={false}
                      relValues={[]}
                      smoothScroll={false}
                    >
                      <motion.a className={styles.btnPrimary}>
                        Talk to an Engineer <Arrow />
                      </motion.a>
                    </Link>

                    <Link
                      href="/services"
                      motionChild
                      nodeId="cta-services"
                      openInNewTab={false}
                      relValues={[]}
                      smoothScroll={false}
                    >
                      <motion.a className={styles.btnGhost}>
                        All services
                      </motion.a>
                    </Link>
                  </div>
                </Reveal>
              </div>

              <div className={styles.heroArt}>
                <DataHeroArt />
              </div>
            </motion.div>

            {/* ===== KEY CAPABILITIES ===== */}
            <motion.div
              className={styles.keyCapabilities}
              data-name="Key capabilities"
              layout={motionLayout}
            >
              <RichText
                className={styles.text4}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <h2
                    className="text-section-heading"
                    dir="auto"
                    style={{ "--df-text-alignment": "start" }}
                  >
                    <SplitText text="Protecting business data and IT systems" />
                  </h2>
                </>
              </RichText>

              <Reveal delay={150}>
                <RichText
                  className={styles.text5}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      className="text-body"
                      dir="auto"
                      style={{ "--df-text-alignment": "start" }}
                    >
                      Business data is essential to everyday operations.
                      Appropriate backup, storage and IT protection solutions
                      help organizations safeguard important information and
                      maintain access to the systems they depend on.
                    </p>
                  </>
                </RichText>
              </Reveal>

              <Reveal delay={250}>
                <RichText
                  className={styles.text6}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      className="text-body"
                      dir="auto"
                      style={{ "--df-text-alignment": "start" }}
                    >
                      BeOnline supports data protection through suitable
                      infrastructure solutions, backup and storage
                      technologies, and ongoing technical assistance. Specific
                      capabilities depend on the selected solution and agreed
                      scope.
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
                  <h3
                    className="text-card-title"
                    dir="auto"
                    style={{ "--df-text-alignment": "start" }}
                  >
                    <SplitText text="How BeOnline delivers" />
                  </h3>
                </>
              </RichText>

              <div className={styles.deliverRow}>
                <div className={styles.deliverCopy}>
                  <Reveal delay={100}>
                    <RichText
                      className={styles.text7}
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <>
                        <p
                          className="text-body"
                          dir="auto"
                          style={{ "--df-text-alignment": "start" }}
                        >
                          We review your existing IT environment and data
                          protection requirements, recommend suitable backup
                          and storage solutions, and support configuration and
                          implementation. Our team can also provide technical
                          assistance and maintenance for the deployed
                          solutions within the agreed service scope.
                        </p>
                      </>
                    </RichText>
                  </Reveal>
                </div>

                <Reveal delay={200} className={styles.deviceWrap}>
                  <RecoveryArt />
                </Reveal>
              </div>

              <div
                ref={stepsRef}
                className={cx(styles.steps, stepsSeen && styles.stepsIn)}
              >
                <div className={styles.stepsLine} />

                {steps.map((s, i) => (
                  <div
                    key={s.title}
                    className={styles.step}
                    style={{ "--k": i } as React.CSSProperties}
                  >
                    <div className={styles.stepNum}>{i + 1}</div>

                    <h4 className={styles.cardTitle}>{s.title}</h4>

                    <p className={styles.cardText}>{s.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ===== TECHNOLOGY PLATFORMS ===== */}
            <motion.div
              className={styles.technologyPartners}
              data-border
              data-name="Technology Platforms"
              layout={motionLayout}
            >
              <RichText
                className={styles.text8}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <h2 className="text-section-heading" dir="auto">
                    <SplitText text="Technology Platforms & Solutions" />
                  </h2>
                </>
              </RichText>

              <div className={styles.partnerList}>
                {partners.map((p, i) => (
                  <Reveal
                    key={p.name}
                    delay={150 + i * 120}
                    className={styles.partnerItem}
                  >
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.partnerCard}
                      aria-label={`${p.name} official website (opens in a new tab)`}
                    >
                      
  
                       

                      <span className={styles.partnerText}>
                        <span className={styles.partnerName}>
                          {p.name}
                        </span>

                        <span className={styles.partnerNote}>
                          {p.note}
                        </span>
                      </span>

                      <span className={styles.partnerArrow}>
                        <Arrow />
                      </span>
                    </a>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={500}>
                <p className={styles.partnerHint}>
                  Explore the technology platforms relevant to business
                  infrastructure, storage and data protection.
                </p>
              </Reveal>
            </motion.div>

            {/* ===== RELATED SERVICES ===== */}
            <motion.div
              className={styles.relatedServices}
              data-name="Related services"
              layout={motionLayout}
            >
              <RichText
                className={styles.text12}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <h2 className="text-section-heading" dir="auto">
                    <SplitText text="Related services" />
                  </h2>
                </>
              </RichText>

              <div className={styles.relatedGrid}>
                <Reveal delay={100}>
                  <Link
                    href="/services/it-consulting"
                    motionChild
                    nodeId="link"
                    openInNewTab={false}
                    relValues={[]}
                    smoothScroll={false}
                  >
                    <motion.a className={styles.relatedCard}>
                      <span>
                        IT Consulting &amp; Solution Implementation
                      </span>
                      <Arrow />
                    </motion.a>
                  </Link>
                </Reveal>

                <Reveal delay={220}>
                  <Link
                    href="/services/network-infrastructure"
                    motionChild
                    nodeId="link"
                    openInNewTab={false}
                    relValues={[]}
                    smoothScroll={false}
                  >
                    <motion.a className={styles.relatedCard}>
                      <span>Network &amp; IT Infrastructure</span>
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
  },
);

export default asPage(ServicesDataProtectionPage);

ServicesDataProtectionPage.displayName =
  "Data Protection & Business Continuity";

ServicesDataProtectionPage.defaultProps = {
  height: 2500,
  width: 1200,
};

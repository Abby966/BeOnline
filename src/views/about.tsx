
"use client";

import "@/styles/fonts/inter.css";
import styles from "./about.module.css";
import {
  asPage,
  ComponentViewportProvider,
  Container,
  cx,
  forwardLoader,
  GeneratedComponentContext,
  getRootLayoutProp,
  HTMLStyle,
  Link,
  PropertyOverrides,
  RichText,
  runTasksWithYield,
  useComponentViewport,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext, useScroll, useSpring } from "motion/react";
import * as React from "react";
import { createPortal } from "react-dom";
import Linkedin from "@/icons/linkedin";
import PrimaryButton from "@/components/primary-button";
import OfficeMap from "@/code/office-map";
import * as body from "@/styles/text/body";
import * as cardTitle from "@/styles/text/card-title";
import * as sectionHeading from "@/styles/text/section-heading";
import * as navigation from "@/styles/text/navigation";

const breakpoints = {
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
  Phone: "(max-width: 809.98px)",
  Desktop: "(min-width: 1200px)",
} as const;

const hiddenClassNames = {
  Tablet: "hidden-tablet",
  Phone: "hidden-phone",
  Desktop: "hidden-desktop",
};

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

/* ICONS */

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.7}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const icons = {
  network: (
    <Svg>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="5" cy="19" r="2.2" />
      <circle cx="19" cy="19" r="2.2" />
      <path d="M12 7.2v4.3M12 11.5l-5.6 5.6M12 11.5l5.6 5.6" />
    </Svg>
  ),
  dataCenter: (
    <Svg>
      <rect x="3" y="4" width="18" height="6" rx="1.6" />
      <rect x="3" y="14" width="18" height="6" rx="1.6" />
      <path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" />
    </Svg>
  ),
  storage: (
    <Svg>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </Svg>
  ),
  backup: (
    <Svg>
      <path d="M20 12a8 8 0 1 1-2.6-5.9" />
      <path d="M20 4v4.5h-4.5" />
      <path d="M12 8v4l2.5 1.5" />
    </Svg>
  ),
  shield: (
    <Svg>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.1 8.2-7.5 9.5-4.4-1.3-7.5-4.9-7.5-9.5V6L12 3z" />
      <path d="M8.7 12l2.4 2.4 4.2-4.6" />
    </Svg>
  ),
  support: (
    <Svg>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" />
    </Svg>
  ),
  target: (
    <Svg>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.4" />
    </Svg>
  ),
  eye: (
    <Svg>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </Svg>
  ),
  gem: (
    <Svg>
      <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
      <path d="M2 9h20M9 3l3 6 3-6M12 21L9 9M12 21l3-12" />
    </Svg>
  ),
  pin: (
    <Svg>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Svg>
  ),
  phone: (
    <Svg>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </Svg>
  ),
  mail: (
    <Svg>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </Svg>
  ),
};

const CAPABILITIES: { icon: keyof typeof icons; label: string }[] = [
  { icon: "network", label: "Enterprise Networking" },
  { icon: "dataCenter", label: "Data Center Solutions" },
  { icon: "storage", label: "Servers & Storage" },
  { icon: "backup", label: "Backup & Disaster Recovery" },
  { icon: "shield", label: "Cybersecurity" },
  { icon: "support", label: "IT Infrastructure Support" },
];

const VALUES = [
  "Customer Focus",
  "Value Co-Creation",
  "Innovation",
  "Integrity and Trust",
  "Excellence and Reliability",
  "Security and Responsibility",
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: {
    duration: 0.85,
    delay,
    ease: [0.16, 1, 0.3, 1] as const,
  },
});

const CIRCUIT_PATHS = [
  "M0 120 H260 L300 160 H520",
  "M1200 90 H980 L940 130 H760",
  "M0 640 H180 L220 600 H420 L450 630 H640",
  "M1200 560 H1040 L1000 600 H860",
  "M300 0 V70 L340 110 H430",
];

const WAVE_PATH =
  "M0 40 Q150 0 300 40 T600 40 T900 40 T1200 40 T1500 40 T1800 40 T2100 40 T2400 40 V80 H0 Z";

/* ABOUT PAGE */

const AboutPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);
  const componentViewport = useComponentViewport();
  const viewportY = componentViewport?.y || 0;

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(
    variant,
    breakpoints,
    false,
    hiddenClassNames
  );

  const scopingClassNames = cx(
    styles.page,
    sectionHeading.className,
    body.className,
    cardTitle.className,
    navigation.className
  );

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as
      | { layout?: unknown }
      | undefined)?.layout
  );

  const motionLayout = getRootLayoutProp(
    hasLayoutTemplate,
    hasInheritedFlowEffect
  );

  const componentScopeId = "Ro2E1RCvo";

  useCustomCursors({});

  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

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
        <HTMLStyle value="html, body { background: transparent !important; }" />

        <motion.div
          className={styles.progress}
          style={{ scaleX: progressX }}
          aria-hidden="true"
        />

        <motion.div
          {...restProps}
          className={cx(scopingClassNames, styles.root, className)}
          ref={refBinding}
          style={style}
        >
          {/* FULL-PAGE BACKGROUND: KEEP THIS FIRST */}
          <div className={styles.pageBackground} aria-hidden="true" />

          {/* WHO WE ARE */}
          <motion.div
            className={styles.whoWeAre}
            data-name="Who We Are"
            layout={motionLayout}
          >
            <div className={styles.heroBg} aria-hidden="true">
              <span className={cx(styles.orb, styles.orb1)} />
              <span className={cx(styles.orb, styles.orb2)} />
              <span className={cx(styles.orb, styles.orb3)} />
              <div className={styles.heroLines} />

              <svg
                className={styles.circuit}
                viewBox="0 0 1200 700"
                preserveAspectRatio="xMidYMid slice"
              >
                {CIRCUIT_PATHS.map((d, i) => (
                  <g key={i}>
                    <path className={styles.cPath} d={d} />
                    <path
                      className={styles.cFlow}
                      d={d}
                      pathLength={1000}
                      style={{
                        animationDelay: `${-i * 1.1}s`,
                        animationDuration: `${5 + (i % 3)}s`,
                      }}
                    />
                  </g>
                ))}
              </svg>

              <div className={styles.sheen} />
            </div>

            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <motion.div className={styles.heroTitle} {...reveal(0)}>
                  <RichText
                    className={styles.text}
                    fonts={["Inter"]}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <h1
                      className="text-section-heading"
                      dir="auto"
                      style={{ "--df-text-alignment": "start" }}
                    >
                      Who We Are
                    </h1>
                  </RichText>
                </motion.div>

                <motion.div className={styles.heroText} {...reveal(0.12)}>
                  <RichText
                    className={styles.text2}
                    fonts={["Inter"]}
                    verticalAlignment="top"
                    withExternalLayout
                  >
                    <>
                      <p className="text-body" dir="auto">
                        Founded in 2010, BeOnline ICT Solutions PLC is an
                        Information and Communication Technology (ICT)
                        solutions provider delivering reliable, secure, and
                        innovative technology solutions to businesses and
                        institutions. We specialize in enterprise networking,
                        data center solutions, servers and storage, backup and
                        disaster recovery, cybersecurity, and IT infrastructure
                        support.
                      </p>
                      <p className="text-body" dir="auto">
                        With a strong commitment to service excellence and
                        long-term partnerships, we help organizations
                        strengthen their technology infrastructure, improve
                        operational efficiency, and achieve sustainable growth.
                        With a presence in Ethiopia and the United States, we
                        are expanding our reach to support businesses with
                        dependable technology solutions and a broader
                        international perspective.
                      </p>
                    </>
                  </RichText>
                </motion.div>
              </div>

              <motion.div className={styles.heroVisual} {...reveal(0.2)}>
                <span className={styles.ringOuter} />
                <span className={styles.ringInner} />

                <svg
                  className={styles.stamp}
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="stampPath"
                      d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                    />
                  </defs>
                  <text>
                    <textPath
                      href="#stampPath"
                      textLength="486"
                      lengthAdjust="spacing"
                    >
                      ETHIOPIA / UNITED STATES / SINCE 2010 / ADDIS ABABA /
                    </textPath>
                  </text>
                </svg>

                <div className={styles.glass}>
                  <div className={styles.glassHead}>
                    <span className={styles.liveDot} />
                    What we do
                  </div>

                  <div className={styles.capGrid}>
                    {CAPABILITIES.map((cap, i) => (
                      <div
                        className={styles.cap}
                        key={cap.label}
                        style={{ animationDelay: `${i * 0.55}s` }}
                      >
                        <span className={styles.capIcon}>
                          {icons[cap.icon]}
                        </span>
                        <span className={styles.capLabel}>
                          {cap.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className={styles.wave} aria-hidden="true">
              <svg viewBox="0 0 2400 80" preserveAspectRatio="none">
                <path d={WAVE_PATH} />
              </svg>
            </div>

            <div
              className={cx(styles.wave, styles.wave2)}
              aria-hidden="true"
            >
              <svg viewBox="0 0 2400 80" preserveAspectRatio="none">
                <path d={WAVE_PATH} />
              </svg>
            </div>
          </motion.div>

          {/* MISSION, VISION AND VALUES */}
          <motion.div
            className={styles.missionVisionAndValues}
            data-name="Mission vision and values"
            layout={motionLayout}
          >
            <div className={styles.softBg} aria-hidden="true">
              <span className={cx(styles.blob, styles.blob1)} />
              <span className={cx(styles.blob, styles.blob2)} />
            </div>

            <motion.div className={styles.frame} {...reveal(0)}>
              <span className={styles.iconBadge}>{icons.target}</span>

              <RichText
                className={styles.text3}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <h3 className="text-card-title" dir="auto">
                  Our Mission
                </h3>
              </RichText>

              <RichText
                className={styles.text4}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <p className="text-body" dir="auto">
                  To empower businesses through innovative, secure, and
                  reliable ICT solutions that enhance connectivity, improve
                  operational efficiency, and support sustainable growth. We
                  build trusted partnerships by understanding our customers’
                  needs and delivering technology solutions that create
                  measurable value.
                </p>
              </RichText>
            </motion.div>

            <motion.div className={styles.frame2} {...reveal(0.14)}>
              <span className={styles.iconBadge}>{icons.eye}</span>

              <RichText
                className={styles.text5}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <h3 className="text-card-title" dir="auto">
                  Our Vision
                </h3>
              </RichText>

              <RichText
                className={styles.text6}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <p className="text-body" dir="auto">
                  To be a leading and trusted ICT solutions provider,
                  recognized for innovation, reliability, and excellence in
                  delivering transformative technology solutions that enable
                  organizations to thrive in an evolving digital world.
                </p>
              </RichText>
            </motion.div>

            <motion.div className={styles.frame3} {...reveal(0.28)}>
              <span className={styles.iconBadge}>{icons.gem}</span>

              <RichText
                className={styles.text7}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <h3 className="text-card-title" dir="auto">
                  Our Core Values
                </h3>
              </RichText>

              <RichText
                className={styles.text8}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <p className="text-body" dir="auto">
                  Customer Focus, Value Co-Creation, Innovation, Integrity and
                  Trust, Excellence and Reliability, Security and
                  Responsibility.
                </p>
              </RichText>
            </motion.div>
          </motion.div>

          {/* CORE VALUES MARQUEE */}
          <div className={styles.marquee} aria-hidden="true">
            <div className={styles.marqueeTrack}>
              {[...VALUES, ...VALUES, ...VALUES, ...VALUES].map(
                (value, i) => (
                  <span className={styles.marqueeItem} key={i}>
                    <i className={styles.marqueeStar} />
                    {value}
                  </span>
                )
              )}
            </div>
          </div>

          {/* VISIT BEONLINE */}
          <motion.div
            className={styles.visitBeOnline}
            data-name="Visit BeOnline"
            layout={motionLayout}
          >
            <div className={styles.softBg2} aria-hidden="true">
              <span className={cx(styles.blob, styles.blob3)} />
              <span className={cx(styles.blob, styles.blob4)} />
            </div>

            <motion.div className={styles.sectionTitle} {...reveal(0)}>
              <RichText
                className={styles.text9}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <h2 className="text-section-heading" dir="auto">
                  Visit BeOnline
                </h2>
              </RichText>
            </motion.div>

            <div className={styles.visitGrid}>
              <div className={styles.contactList}>
                <motion.div className={styles.contactRow} {...reveal(0.05)}>
                  <span className={styles.contactIcon}>{icons.pin}</span>
                  <div className={styles.contactBody}>
                    <RichText
                      className={styles.text10}
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <p className="text-body" dir="auto">
                        BeOnline ICT Solutions PLC · Gabon Street, Merkeb
                        Plaza · 4th Floor, Office No. 402 · Addis Ababa,
                        Ethiopia
                      </p>
                    </RichText>
                  </div>
                </motion.div>

                <motion.div className={styles.contactRow} {...reveal(0.15)}>
                  <span className={styles.contactIcon}>{icons.phone}</span>
                  <div className={styles.contactBody}>
                    <RichText
                      className={styles.text11}
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <h3 className="text-card-title" dir="auto">
                        <Link
                          href="tel:+251911219614"
                          motionChild
                          nodeId="link"
                          openInNewTab={false}
                          relValues={[]}
                          smoothScroll={false}
                        >
                          <motion.a className="link-navigation">
                            Mobile: +251911219614
                          </motion.a>
                        </Link>
                      </h3>
                    </RichText>
                  </div>
                </motion.div>

                <motion.div className={styles.contactRow} {...reveal(0.25)}>
                  <span className={styles.contactIcon}>{icons.phone}</span>
                  <div className={styles.contactBody}>
                    <RichText
                      className={styles.text12}
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <h3 className="text-card-title" dir="auto">
                        <Link
                          href="tel:+25115156905"
                          motionChild
                          nodeId="link"
                          openInNewTab={false}
                          relValues={[]}
                          smoothScroll={false}
                        >
                          <motion.a className="link-navigation">
                            Tel: +25115156905 Extension 810
                          </motion.a>
                        </Link>
                      </h3>
                    </RichText>
                  </div>
                </motion.div>

                <motion.div className={styles.contactRow} {...reveal(0.35)}>
                  <span className={styles.contactIcon}>{icons.mail}</span>
                  <div className={styles.contactBody}>
                    <RichText
                      className={styles.text13}
                      fonts={["Inter"]}
                      verticalAlignment="top"
                      withExternalLayout
                    >
                      <h3 className="text-card-title" dir="auto">
                        <Link
                          href="mailto:contact@beonlineict.com"
                          motionChild
                          nodeId="link"
                          openInNewTab={false}
                          relValues={[]}
                          smoothScroll={false}
                        >
                          <motion.a className="link-navigation">
                            contact@beonlineict.com
                          </motion.a>
                        </Link>
                      </h3>
                    </RichText>
                  </div>
                </motion.div>
              </div>

              <motion.div className={styles.mapWrap} {...reveal(0.2)}>
                <ComponentViewportProvider>
                  <Container
                    className={styles.officeMap}
                    isAuthoredByUser
                    nodeId="OfficeMap"
                    scopeId="AboutPage"
                  >
                    <OfficeMap
                      accent="rgb(18, 101, 200)"
                      background="rgb(242, 247, 251)"
                      border="rgb(82, 103, 121)"
                      font={{
                        fontFamily: '"Inter", "Inter Placeholder", sans-serif',
                        fontSize: "15px",
                        fontStyle: "normal",
                        fontWeight: 500,
                        letterSpacing: "-0.01em",
                        lineHeight: "1.3em",
                      }}
                      height="100%"
                      id="OfficeMap"
                      radius={12}
                      style={{ width: "100%" }}
                      text="rgb(11, 38, 60)"
                      width="100%"
                    />
                  </Container>
                </ComponentViewportProvider>
              </motion.div>
            </div>
          </motion.div>

          {/* CONSULTATION INVITATION */}
          <motion.div
            className={styles.aboutConsultationInvitation}
            data-name="About consultation invitation"
            layout={motionLayout}
          >
            <div className={styles.ctaBg} aria-hidden="true">
              <span className={cx(styles.orb, styles.orb4)} />
              <span className={cx(styles.orb, styles.orb5)} />
              <div className={styles.heroLines} />
              <span className={styles.ctaRing} />
              <span className={cx(styles.ctaRing, styles.ctaRing2)} />
            </div>

            <div className={styles.ctaInner}>
              <motion.div className={styles.ctaTitle} {...reveal(0)}>
                <RichText
                  className={styles.text15}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <h2 className="text-section-heading" dir="auto">
                    Let’s Talk About Your Technology Needs
                  </h2>
                </RichText>
              </motion.div>

              <motion.div className={styles.ctaActions} {...reveal(0.15)}>
                <a
                  href="https://www.linkedin.com/company/beonline-ict-solutions-plc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit BeOnline on LinkedIn"
                  className={styles.linkedinLink}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Linkedin
                    animated={false}
                    className={styles.linkedin}
                    fill
                    layoutId="Linkedin"
                  />
                </a>

                <PropertyOverrides
                  breakpoint={baseVariant}
                  overrides={{
                    Tablet: { y: viewportY + 1656.2 },
                    Phone: { y: viewportY + 1620.2 },
                  }}
                >
                  <ComponentViewportProvider
                    height={45}
                    y={viewportY + 1752.2}
                  >
                    <Container className={styles.primaryButton2}>
                      <PropertyOverrides
                        breakpoint={baseVariant}
                        overrides={{
                          Tablet: { destination: "/contact" },
                          Phone: { destination: "/contact" },
                        }}
                      >
                        <PrimaryButton
                          height="100%"
                          destination="/contact"
                          label="Contact Us"
                          width="100%"
                        />
                      </PropertyOverrides>
                    </Container>
                  </ComponentViewportProvider>
                </PropertyOverrides>
              </motion.div>
            </div>

            <PropertyOverrides
              breakpoint={baseVariant}
              overrides={{
                Tablet: { y: viewportY + 1725.2 },
                Phone: { y: viewportY + 1689.2 },
              }}
            />
          </motion.div>
        </motion.div>

        {/* FIXED BECOME A PARTNER BUTTON */}
        {mounted &&
          createPortal(
            <a
              href="/become-a-partner"
              className={styles.partner}
              style={{
                position: "fixed",
                right: "24px",
                top: "30%",
                transform: "translateY(-50%)",
                zIndex: 9999,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                padding: "15px 24px",
                background:
                  "linear-gradient(135deg, #1265C8 0%, #2589DF 100%)",
                color: "#ffffff",
                borderRadius: "50px",
                fontFamily: '"Times New Roman", Times, serif',
                fontSize: "15px",
                fontWeight: 700,
                letterSpacing: "0.4px",
                textDecoration: "none",
                whiteSpace: "nowrap",
                boxShadow: "0 6px 20px rgba(18, 101, 200, 0.3)",
                border: "1px solid rgba(255,255,255,0.25)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-50%) translateX(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 9px 25px rgba(18, 101, 200, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(-50%)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(18, 101, 200, 0.3)";
              }}
            >
              Become a Partner <span style={{ fontSize: "10px" }}>→</span>
            </a>,
            document.body
          )}

        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(AboutPage);

AboutPage.displayName = "About Us";

AboutPage.defaultProps = {
  height: 3200,
  width: 1200,
};

AboutPage.loader = {
  load: (props, context) => {
    return runTasksWithYield(
      [() => forwardLoader(PrimaryButton, {}, context)],
      context
    );
  },
};

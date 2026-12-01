"use client";

import "@/styles/fonts/inter.css";
import Reveal from "@/code/reveal";
import ScrollVideo from "@/code/scroll-video";
import styles from "./home.module.css";
import {
  asPage,
  ComponentViewportProvider,
  Container,
  cx,
  forwardLoader,
  GeneratedComponentContext,
  getLoadingLazyAtYPosition,
  getRootLayoutProp,
  HTMLStyle,
  Image as Image1,
  inBrowser,
  Link,
  PropertyOverrides,
  RichText,
  runTasksWithYield,
  toImageSrc,
  useComponentViewport,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
  withCodeBoundaryForOverrides,
  withFX,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext } from "motion/react";
import * as React from "react";
import PrimaryButton from "@/components/primary-button";
import { AccessibleLogoSlider } from "@/code/accessible-logo-slider";
import GlobalPresenceMap from "@/code/global-presence";
import ServicesOverview from "@/code/serviceshowcase";
import WatchVideoModal from "@/code/watch-video-modal";
import WaveBackground from "@/code/wave-background";
import * as eyebrow from "@/styles/text/eyebrow";
import * as body from "@/styles/text/body";
import * as sectionHeading from "@/styles/text/section-heading";

const HOME_CONTENT_API = "https://api.beonlineict.com/api/home-content";

type HomeContent = {
  hero_eyebrow?: string | null;
  hero_title?: string | null;
  hero_subtitle?: string | null;
  hero_description?: string | null;
  primary_cta_text?: string | null;
  primary_cta_url?: string | null;
  secondary_cta_text?: string | null;
  secondary_cta_url?: string | null;
  video_path?: string | null;
  video_url?: string | null;
  stat_projects?: string | number | null;
  stat_years?: string | number | null;
  stat_partners?: string | number | null;
  stats_heading?: string | null;
  services_title?: string | null;
  services_subtitle?: string | null;
  global_presence_title?: string | null;
  global_presence_description?: string | null;
  customers_title?: string | null;
  partners_title?: string | null;
  partners_subtitle?: string | null;
  about_eyebrow?: string | null;
  about_title?: string | null;
  about_description?: string | null;
  final_cta_title?: string | null;
  final_cta_button_text?: string | null;
  final_cta_button_url?: string | null;
};

/* ===================== CUSTOMERS DATA (EDIT HERE) ===================== */

/**
 * Paste the image URL of the current Gohbetoch logo here.
 * It will be swapped for Dashen Bank. Leave "" to keep existing logos untouched.
 */
const GOHBETOCH_LOGO_URL = "";

const DASHEN_BANK_LOGO = "/images/customers/dashen-bank.webp";

type Customer = { name: string; src: string };

/** Existing logos (unchanged URLs). */
const existingCustomerLogos: string[] = [
  "https://framerusercontent.com/images/57cPfa3mYjO7C6920oqZL6P9gXA.jpg?width=400&height=400",
  "https://framerusercontent.com/images/19ZlZcsmOyYQ8qFASEMxXbUA.png?width=554&height=554",
  "https://framerusercontent.com/images/CxWm5RPc9qWWhW1YDEIPZWVL17w.jpg?width=316&height=316",
  "https://framerusercontent.com/images/SaMAHF9qrenYDxv0J2CK1P4nus.jpg?width=225&height=126",
  "https://framerusercontent.com/images/nRPRLgkbEW3C6odM86X2oSyaAD0.jpg?width=200&height=200",
  "https://framerusercontent.com/images/GTBZYZLIdPxnUyxd7PIu1fAe4.jpg?width=447&height=447",
  "https://framerusercontent.com/images/S07axwjc8onRJ3JMiw3gEt4YZM0.jpg?width=447&height=447",
  "https://framerusercontent.com/images/KF0hSBr9Bc9kjbGkXzP6cbwxYnM.jpg?width=1024&height=1024",
  "https://framerusercontent.com/images/vTlhPvTzugMX0PMYSE38yzeXhQ.jpg?width=255&height=146",
  "https://framerusercontent.com/images/YBlZe1mk2YemrN3Z4jydVU5YTfM.png?width=477&height=419",
];

const gohbetochMatched =
  GOHBETOCH_LOGO_URL !== "" && existingCustomerLogos.includes(GOHBETOCH_LOGO_URL);

/** Existing customers, with Gohbetoch replaced by Dashen Bank (when URL is set). */
const existingCustomers: Customer[] = existingCustomerLogos.map((src, i) =>
  gohbetochMatched && src === GOHBETOCH_LOGO_URL
    ? { name: "Dashen Bank", src: DASHEN_BANK_LOGO }
    : { name: `Customer ${i + 1}`, src },
);

/** Final order: UNICEF first -> existing -> new middle ones -> last three at the bottom. */
const allCustomers: Customer[] = [
  { name: "UNICEF", src: "/images/customers/unicef.webp" },
  ...existingCustomers,
  // If Gohbetoch URL isn't set yet, still show Dashen Bank
  ...(gohbetochMatched ? [] : [{ name: "Dashen Bank", src: DASHEN_BANK_LOGO }]),
  { name: "Development Bank of Ethiopia", src: "/images/customers/development-bank-of-ethiopia.webp" },
  { name: "Zemen Bank", src: "/images/customers/zemen-bank.webp" },
  { name: "Ethiopian Shipping and Logistics", src: "/images/customers/ethiopian-shipping-logistics.webp" },
  // Last / bottom
  { name: "Bingham", src: "/images/customers/bingham.webp" },
  { name: "Bunna Bank", src: "/images/customers/bunna-bank.webp" },
];

/** Logos to hide. Paste the image URL (or part of it), e.g. "moenco". */
const REMOVE_CUSTOMER_LOGOS: string[] = [
  // "paste-moenco-logo-url-here",
];

const customers: Customer[] = allCustomers.filter(
  (c) => !REMOVE_CUSTOMER_LOGOS.some((r) => r && c.src.includes(r)),
);

/** Logo image that fits inside its square tile and falls back to the company name if the file is missing. */
function CustomerLogo({ name, src }: Customer) {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <span
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "8px",
          textAlign: "center",
          fontSize: "13px",
          fontWeight: 600,
          lineHeight: 1.25,
          color: "rgb(16, 46, 73)",
        }}
      >
        {name}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        display: "block",
      }}
    />
  );
}

/* ====================================================================== */

/** Formats a statistic while preserving its original prefix, separators, decimals, and suffix. */
const formatAnimatedStat = (rawValue: string, progress: number) => {
  const match = rawValue.match(/^(\D*?)(-?\d[\d,]*(?:\.\d+)?)(\D*)$/);
  if (!match) return rawValue;

  const [, prefix, numericPart, suffix] = match;
  const target = Number(numericPart.replace(/,/g, ""));
  if (!Number.isFinite(target)) return rawValue;

  const decimalPlaces = numericPart.includes(".")
    ? numericPart.length - numericPart.indexOf(".") - 1
    : 0;
  const animatedValue = target * Math.min(1, Math.max(0, progress));
  const formattedValue = new Intl.NumberFormat("en-US", {
    useGrouping: numericPart.split(".")[0].includes(","),
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(animatedValue);

  return `${prefix}${formattedValue}${suffix}`;
};

const MotionDivAccessibleLogoSlider = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: AccessibleLogoSlider,
  scopeId: "HomePage",
});
const MotionDivAccessibleLogoSlider3 = withCodeBoundaryForOverrides(motion.div, {
  nodeId: "layer",
  override: AccessibleLogoSlider,
  scopeId: "HomePage",
});
const MotionDivWithFX = withFX(motion.div);

const breakpoints = {
  Phone: "(max-width: 809.98px)",
  Desktop: "(min-width: 1200px)",
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Phone: "hidden-phone", Desktop: "hidden-desktop", Tablet: "hidden-tablet" };

const transition5 = { delay: 0, duration: 0.6, ease: [0.44, 0, 0.56, 1], type: "tween" } as const;

const animation8 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 16,
};

const animation9 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition5,
  x: 0,
  y: 16,
} as const;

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

const HomePage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const [homeContent, setHomeContent] = React.useState<HomeContent>({});
  const statisticsRef = React.useRef<HTMLDivElement | null>(null);
  const statisticsActiveRef = React.useRef(false);
  const [statisticsInView, setStatisticsInView] = React.useState(false);
  const [statisticsProgress, setStatisticsProgress] = React.useState(0);
  const [contentReady, setContentReady] = React.useState(false);

  React.useEffect(() => {
    const statisticsElement = statisticsRef.current;
    if (!contentReady || !statisticsElement || typeof IntersectionObserver === "undefined") return;

    let animationFrameId: number | null = null;
    let animationStartTime: number | null = null;
    const animationDuration = 1500;

    const stopCounting = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      animationStartTime = null;
      setStatisticsProgress(0);
    };

    const animateCount = (timestamp: number) => {
      if (animationStartTime === null) animationStartTime = timestamp;

      const elapsed = timestamp - animationStartTime;
      const linearProgress = Math.min(elapsed / animationDuration, 1);
      const easedProgress = 1 - Math.pow(1 - linearProgress, 3);
      setStatisticsProgress(easedProgress);

      if (linearProgress < 1) {
        animationFrameId = requestAnimationFrame(animateCount);
      } else {
        animationFrameId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (statisticsActiveRef.current) return;

          statisticsActiveRef.current = true;
          setStatisticsProgress(0);
          setStatisticsInView(true);
          animationStartTime = null;
          animationFrameId = requestAnimationFrame(animateCount);
        } else if (statisticsActiveRef.current) {
          statisticsActiveRef.current = false;
          setStatisticsInView(false);
          stopCounting();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(statisticsElement);

    return () => {
      observer.disconnect();
      statisticsActiveRef.current = false;
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
    };
  }, [contentReady]);

  React.useEffect(() => {
    const controller = new AbortController();
    // Safety net: if the API is slow or down, show fallback text after 2.5s
    const timeoutId = window.setTimeout(() => setContentReady(true), 2500);

    fetch(HOME_CONTENT_API, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Homepage API returned ${response.status}`);
        return response.json();
      })
      .then((result) => {
        if (result?.success && result?.data && typeof result.data === "object") {
          setHomeContent(result.data as HomeContent);
        }
        setContentReady(true);
      })
      .catch((error) => {
        if (error?.name !== "AbortError") {
          console.error("Unable to load homepage content.", error);
          setContentReady(true);
        }
      });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const homeText = (key: keyof HomeContent, fallback: string) => {
    const value = homeContent[key];
    return typeof value === "string" && value.trim() ? value : fallback;
  };

  const homeStat = (key: keyof HomeContent, fallback: string) => {
    const value = homeContent[key];
    return value !== null && value !== undefined && String(value).trim()
      ? String(value)
      : fallback;
  };

  /** Hides an element until backend content is ready, then fades it in. */
  const heroGate = (delay = 0): React.CSSProperties => ({
    opacity: contentReady ? 1 : 0,
    transform: contentReady ? "none" : "translateY(16px)",
    transition: `opacity 0.6s ease-out ${delay}s, transform 0.6s ease-out ${delay}s`,
  });

  const defaultLayoutId = React.useId();

  const componentViewport = useComponentViewport();
  const viewportY = componentViewport?.y || 0;

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const scopingClassNames = cx(styles.page, body.className, sectionHeading.className, eyebrow.className);

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const isDisplayed = () => {
    if (!inBrowser()) return true;
    if (baseVariant === "Tablet") return true;
    return false;
  };

  const isDisplayed1 = () => {
    if (!inBrowser()) return true;
    if (baseVariant === "Tablet") return false;
    return true;
  };

  const componentScopeId = "augiA20Il";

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
        <HTMLStyle value="html body { background: rgb(255, 255, 255); }" />
        <motion.div
          {...restProps}
          className={cx(scopingClassNames, styles.root, className)}
          ref={refBinding}
          style={style}
        >
          <motion.div
            className={styles.connectedBusinessIntroduction}
            data-name="Connected business introduction"
            layout={motionLayout}
          >
            <ComponentViewportProvider>
              <Container
                className={styles.waveBackground}
                data-name="Wave Background"
                isAuthoredByUser
                name="Wave Background"
                nodeId="Wave Background"
                scopeId="HomePage"
              >
                <WaveBackground
                  height="100%"
                  id="WaveBackground"
                  name="Wave Background"
                  style={{ height: "100%", width: "100%" }}
                  width="100%"
                />
              </Container>
            </ComponentViewportProvider>

            {/* ===== HERO TEXT ===== */}
            <div
              className={styles.introductionCopy}
              data-name="Introduction copy"
              style={heroGate(0)}
            >
              {/* Eyebrow */}
              <RichText
                className={styles.text}
                fonts={["Inter-SemiBold"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <p
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                      "--df-font-open-type-features": "'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on",
                      "--df-font-size": "12px",
                      "--df-font-weight": "600",
                      "--df-letter-spacing": "0.08em",
                      "--df-line-height": "1.5em",
                      "--df-text-alignment": "center",
                      "--df-text-color": "var(--token-ffffff, rgb(255, 255, 255))",
                    }}
                  >
                    {homeText("hero_eyebrow", "BeOnline  ICT SOLUTIONS · ETHIOPIA")}
                  </p>
                </>
              </RichText>

              {/* Headline (largest) */}
              <RichText
                className={styles.text2}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <h1
                    dir="auto"
                    style={{
                      "--df-font-open-type-features": "'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on",
                      "--df-font-size": "48px",
                      "--df-letter-spacing": "-0.025em",
                      "--df-line-height": "1.18em",
                      "--df-text-alignment": "center",
                      "--df-text-color": "var(--token-ffffff, rgb(255, 255, 255))",
                    }}
                  >
                    {homeText("hero_title", "IT Infrastructure That Keeps Your Business Connected.")}
                  </h1>
                </>
              </RichText>

              {/* Subtitle (smaller than headline, larger than description) */}
              <p className={styles.heroSubtitle} dir="auto">
                {homeText("hero_subtitle", "Beyond Technology. Creating Business Value Together")}
              </p>

              {/* Cyan line */}
              <div
                className={styles.cyanTechnicalAccent}
                data-name="Cyan Technical Accent"
              />

              {/* Description (smallest) */}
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
                    style={{
                      "--df-text-alignment": "center",
                      "--df-text-color": "var(--token-ffffff, rgb(255, 255, 255))",
                    }}
                  >
                    {homeText("hero_description", "BeOnline ICT Solutions PLC is a growing technology solutions provider expanding its reach across Ethiopia, the United States, and beyond. We deliver secure, scalable, and innovative IT solutions in infrastructure, cloud, cybersecurity, and managed services, empowering organizations to transform operations, strengthen security, and accelerate digital growth.")}
                  </p>
                </>
              </RichText>
            </div>

            {/* ===== HERO BUTTONS ===== */}
            <div
              className={styles.heroActions}
              data-name="Hero Actions"
              style={heroGate(0.15)}
            >
              <div className={styles.heroButtonRow}>
                <Link
                  href={homeText("primary_cta_url", "/services")}
                  motionChild
                  nodeId="Explore Our Solutions"
                  openInNewTab={false}
                >
                  <motion.a
                    className={styles.heroExploreButton}
                    data-name="Explore Our Solutions"
                  >
                    {homeText("primary_cta_text", "Explore Our Solutions")}
                  </motion.a>
                </Link>

                <Link
                  href="/contact"
                  motionChild
                  nodeId="Talk to an Engineer"
                  openInNewTab={false}
                >
                  <motion.a
                    className={styles.heroContactButton}
                    data-name="Talk to an Engineer"
                  >
                    Talk to an Engineer
                  </motion.a>
                </Link>
              </div>

              <div className={styles.heroWatchVideo}>
                <WatchVideoModal
                  videoSrc={homeText(
                    "video_url",
                    "https://framerusercontent.com/assets/yMB2axCKAkto2X68ArDC3fdox7w.mp4",
                  )}
                />
              </div>
            </div>

            {/* ===== STATISTICS ===== */}
            <ComponentViewportProvider>
              <Container
                className={styles.companyStatistics}
                data-name="Company Statistics"
                isAuthoredByUser
                name="Company Statistics"
                nodeId="Company Statistics"
                scopeId="HomePage"
              >
                <div style={{ width: "100%" }}>
                  <div
                    id="CompanyStatistics"
                    data-name="Company Statistics"
                    ref={statisticsRef}
                    style={{
                      width: "100%",
                      display: "grid",
                      gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                      gap: "clamp(8px, 2.5vw, 20px)",
                      alignItems: "center",
                      padding: "12px 4px",
                      boxSizing: "border-box",
                    }}
                  >
                    {[
                      {
                        value: homeStat("stat_projects", "100+"),
                        label: "Projects delivered",
                      },
                      {
                        value: homeStat("stat_years", "15+"),
                        label: "Years of experience",
                      },
                      {
                        value: homeStat("stat_partners", "30+"),
                        label: "Technology partners",
                      },
                    ].map((stat, index) => {
                      // left card from left, middle from bottom, right from right
                      const hiddenTransform = [
                        "translateX(-30vw)",
                        "translateY(90px)",
                        "translateX(30vw)",
                      ][index];
                      const delay = [0, 0.15, 0.3][index];

                      return (
                        <div
                          key={stat.label}
                          className={`stat-item stat-item-${index + 1}`}
                          style={{
                            textAlign: "center",
                            minWidth: 0,
                            opacity: statisticsInView ? 1 : 0,
                            transform: statisticsInView ? "none" : hiddenTransform,
                            transition: statisticsInView
                              ? `opacity 0.9s ease-out ${delay}s, transform 1.3s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`
                              : "none",
                          }}
                        >
                          <div
                            className="stat-number"
                            style={{
                              display: "block",
                              color: "#ffffff",
                              WebkitTextFillColor: "#ffffff",
                              fontFamily: '"Times New Roman", Times, serif',
                              fontSize: "clamp(34px, 5.2vw, 60px)",
                              fontWeight: 400,
                              letterSpacing: "0.02em",
                              lineHeight: 1.05,
                              whiteSpace: "nowrap",
                              fontVariantNumeric: "lining-nums tabular-nums",
                            }}
                          >
                            {formatAnimatedStat(stat.value, statisticsProgress)}
                          </div>
                          <div
                            className="stat-label"
                            style={{
                              display: "block",
                              marginTop: "10px",
                              color: "rgba(255, 255, 255, 0.85)",
                              WebkitTextFillColor: "rgba(255, 255, 255, 0.85)",
                              fontFamily: '"Times New Roman", Times, serif',
                              fontSize: "clamp(9px, 1.15vw, 13px)",
                              fontWeight: 400,
                              letterSpacing: "0.18em",
                              textTransform: "uppercase",
                              lineHeight: 1.35,
                            }}
                          >
                            {stat.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Container>
            </ComponentViewportProvider>
          </motion.div>

          {/* ===== SERVICES ===== */}
          <Reveal variant="drop">
          <ComponentViewportProvider>
            <Container
              className={styles.servicesOverview}
              id="a6svec"
              isAuthoredByUser
              layout={motionLayout}
              nodeId="PropertyOverrides"
              scopeId="HomePage"
            >
              <PropertyOverrides
                breakpoint={baseVariant}
                overrides={{
                  Phone: {
                    destination1: "/services/network-infrastructure",
                    destination2: "/services/cloud-collaboration",
                    destination3: "/services/cybersecurity",
                    destination4: "/services/it-service-management",
                    destination5: "/services/managed-it-services",
                    destination6: "/services/identity-access",
                    destination7: "/services/monitoring-observability",
                    destination8: "/services/data-protection",
                    destination9: "/services/it-consulting",
                  },
                  Tablet: {
                    destination1: "/services/network-infrastructure",
                    destination2: "/services/cloud-collaboration",
                    destination3: "/services/cybersecurity",
                    destination4: "/services/it-service-management",
                    destination5: "/services/managed-it-services",
                    destination6: "/services/identity-access",
                    destination7: "/services/monitoring-observability",
                    destination8: "/services/data-protection",
                    destination9: "/services/it-consulting",
                  },
                }}
              >
                <ServicesOverview
                  accent="rgb(21, 158, 174)"
                  background="rgb(246, 250, 252)"
                  cardBackground="rgb(255, 255, 255)"
                  cardHeight={450}
                  cardWidth={400}
                  destination1="/services/network-infrastructure"
                  destination2="/services/cloud-collaboration"
                  destination3="/services/cybersecurity"
                  destination4="/services/it-service-management"
                  destination5="/services/managed-it-services"
                  destination6="/services/identity-access"
                  destination7="/services/monitoring-observability"
                  destination8="/services/data-protection"
                  destination9="/services/it-consulting"
                  gap={30}
                  heading={homeText("services_title", "Technology that moves business forward")}
                  height="100%"
                  id="ServicesOverview"
                  image1={toImageSrc(
                    "https://framerusercontent.com/images/MnRFILs2oW8bCQfLGRdThomYjww.jpg?width=1264&height=848",
                  )}
                  image2={
                    "https://framerusercontent.com/images/IeeToNfNSZ6ToDjU15cnxe0XJVM.jpg?width=1264&height=848"
                  }
                  image3={
                    "https://framerusercontent.com/images/yM0V8NONLBx0sjAmLhJhvrIm9U.jpg?width=1264&height=848"
                  }
                  image4={
                    "https://framerusercontent.com/images/VvgnZdyRZEf5Rbg9jmdbb5Rt0w8.jpg?width=1280&height=714"
                  }
                  image5={
                    "https://framerusercontent.com/images/jyuiHln8aadwa2B5rxyOCo0Rt8.jpg?width=1280&height=714"
                  }
                  image6={
                    "https://framerusercontent.com/images/HDYhmLemEeyeOB6owxvZm5uoPqI.jpg?width=1280&height=714"
                  }
                  image7={
                    "https://framerusercontent.com/images/jzZ93iVgYGonueDvrpfsr082U.jpg?width=2528&height=1696"
                  }
                  image8={
                    "https://framerusercontent.com/images/eLMU9MMPPeK1Xyxzav96sWmAvg.jpg?width=2528&height=1696"
                  }
                  image9={
                    "https://framerusercontent.com/images/29cpC34eD6XxaSoUKhcixtu0ygA.jpg?width=1280&height=714"
                  }
                  interval={2}
                  speed={0.25}
                  style={{ width: "100%" }}
                  subtitle={homeText("services_subtitle", "Explore the solutions that help organizations build secure, connected, and resilient IT environments.")}
                  textColor="rgb(16, 46, 73)"
                  width="100%"
                />
              </PropertyOverrides>
            </Container>
          </ComponentViewportProvider>
          </Reveal>
          <PropertyOverrides
            breakpoint={baseVariant}
            overrides={{ Phone: { y: viewportY + 1072.64 }, Tablet: { y: viewportY + 1064.64 } }}
          >
            <ComponentViewportProvider height={45} y={viewportY + 1186.64}>
              <Container className={styles.primaryButton} layout={motionLayout}>
                <PropertyOverrides
                  breakpoint={baseVariant}
                  overrides={{ Phone: { destination: "/services" }, Tablet: { destination: "/services" } }}
                >
                  <PrimaryButton
                    height="100%"
                    destination={homeText("primary_cta_url", "/services")}
                    label={homeText("primary_cta_text", "Explore our services")}
                    width="100%"
                  />
                </PropertyOverrides>
              </Container>
            </ComponentViewportProvider>
          </PropertyOverrides>

          {/* ===== GLOBAL PRESENCE ===== */}
          <Reveal variant="rise">
          <ComponentViewportProvider>
            <Container>
              <section className={styles.globalPresenceSection}>
                <div className={styles.presenceAnimatedBackground}>
                  <div className={styles.presenceGlowOne} />
                  <div className={styles.presenceGlowTwo} />
                  <div className={styles.presenceGlowThree} />

                  <div className={styles.presenceGrid} />

                  <div className={styles.presenceParticles}>
                    {Array.from({ length: 18 }).map((_, i) => (
                      <span
                        key={i}
                        style={{
                          left: `${(i * 37) % 100}%`,
                          top: `${(i * 53) % 100}%`,
                          animationDelay: `${(i % 6) * 0.8}s`,
                          animationDuration: `${8 + (i % 5) * 2}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
                <GlobalPresenceMap
  heading={homeText("global_presence_title", "Our Global Presence")}
  description={homeText(
    "global_presence_description",
    "Bringing trusted technologies and expertise to businesses across Ethiopia, the Middle East, and the United States.",
  )}
  mapWidth={900}
  style={{ position: "relative", zIndex: 2 }}
/>

               
              </section>
            </Container>
          </ComponentViewportProvider>
</Reveal>
          {/* ===== CUSTOMERS ===== */}
          <Reveal variant="curtain">
          <div
            className={styles.customerShowcase}
            data-name="Customer showcase"
          >
            {/* LEFT: TEXT AND BUTTON */}
            <div className={styles.customerIntro}>
              <h2 className={styles.customerHeading}>
                {homeText("customers_title", "Top Enterprises")}
              </h2>

              <p className={styles.customerDescription}>
                We have been in the market for 17+ years and worked with top companies and brands across various industries.
              </p>

              <a href="/customer" className={styles.moreCustomersButton}>
                More Customers
                <span aria-hidden="true">→</span>
              </a>

              <a href="/reviews" className={styles.customerReviewsButton}>
                View Customer Reviews
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* RIGHT: CUSTOMER LOGO GRID */}
            <div className={styles.customerLogoGrid} aria-label="BeOnline customers">
              {customers.map((customer, index) => (
                <div
                  key={customer.name + customer.src}
                  className={styles.customerLogoItem}
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <CustomerLogo name={customer.name} src={customer.src} />
                </div>
              ))}
            </div>
          </div>
</Reveal>
          {/* ===== TECHNOLOGY PARTNERS ===== */}
          <Reveal variant="rise">
          <motion.div
            className={styles.technologyPartners}
            data-name="Technology partners"
            layout={motionLayout}
          >
            <RichText className={styles.text5} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                
              </>
            </RichText>
            <RichText className={styles.text6} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <></>
            </RichText>
            <div
  className={styles.technologyPartnerLogoSlider}
  data-name="Technology partner video"
>
  <ScrollVideo
    src="/images/tech-partners.mp4"
    style={{ height: "100%", objectFit: "cover" }}
  />
</div>
            <PropertyOverrides
              breakpoint={baseVariant}
              overrides={{ Phone: { y: viewportY + 2438.16 }, Tablet: { y: viewportY + 2442.16 } }}
            >
              <ComponentViewportProvider height={45} y={viewportY + 2604.16}>
                <Container className={styles.primaryButton4}>
                  <PropertyOverrides
                    breakpoint={baseVariant}
                    overrides={{
                      Phone: { destination: "/technology-partners" },
                      Tablet: { destination: "/technology-partners", label: "View more partners" },
                    }}
                  >
                    <PrimaryButton
                      height="100%"
                      destination="/technology-partners"
                      label="View all partners"
                      width="100%"
                    />
                  </PropertyOverrides>
                </Container>
              </ComponentViewportProvider>
            </PropertyOverrides>
          </motion.div>
</Reveal>
          {/* ===== ABOUT ===== */}
          <MotionDivWithFX
            __fx_animate={{ transition: transition5 }}
            __fx_animateOnce
            __fx_enter={animation8}
            __fx_exit={animation9}
            __fx_styleAppearEffectEnabled
            __fx_threshold={0.15}
            __perspectiveFX={false}
            __targetOpacity={1}
            className={styles.aboutBeOnline}
            data-name="About BeOnline"
            layout={motionLayout}
          >
            <RichText
              className={styles.text7}
              fonts={["Inter"]}
              verticalAlignment="top"
              withExternalLayout
            >
              <p className="text-eyebrow" dir="auto">
                {homeText("about_eyebrow", "LOCALLY ROOTED. FORWARD THINKING.")}
              </p>
            </RichText>

            <RichText
              className={styles.text8}
              fonts={["Inter"]}
              verticalAlignment="top"
              withExternalLayout
            >
              <h2 className="text-section-heading" dir="auto">
                {homeText("about_title", "Your business is our starting point.")}
              </h2>
            </RichText>

            <RichText
              className={styles.text9}
              fonts={["Inter"]}
              verticalAlignment="top"
              withExternalLayout
            >
              <p
                className="text-body"
                dir="auto"
                style={{ "--df-text-color": "rgb(0, 0, 0)" }}
              >
                {homeText(
                  "about_description",
                  "Established in 2010, BeOnline ICT Solutions PLC is an Ethiopian technology company helping organizations address their technology challenges. We connect technical expertise with a practical understanding of your business.",
                )}
              </p>
            </RichText>
            <PropertyOverrides
              breakpoint={baseVariant}
              overrides={{ Phone: { y: viewportY + 2882.92 }, Tablet: { y: viewportY + 3050.92 } }}
            >
              <ComponentViewportProvider height={45} y={viewportY + 3104.92}>
                <Container className={styles.primaryButton5}>
                  <PropertyOverrides
                    breakpoint={baseVariant}
                    overrides={{ Phone: { destination: "/about" }, Tablet: { destination: "/about" } }}
                  >
                    <PrimaryButton
                      height="100%"
                      destination="/about"
                      label="Get to Know BeOnline"
                      width="100%"
                    />
                  </PropertyOverrides>
                </Container>
              </ComponentViewportProvider>
            </PropertyOverrides>
          </MotionDivWithFX>
          {isDisplayed() && (
            <motion.div
              className={cx(styles.stayConnectedWithBe, "hidden-desktop", "hidden-phone")}
              data-name="Stay Connected with BeOnline"
              layout={motionLayout}
            >
              <PropertyOverrides breakpoint={baseVariant} overrides={{ Tablet: { y: viewportY + 3175.92 } }}>
                <ComponentViewportProvider height={45}>
                  <Container className={styles.primaryButton6}>
                    <PrimaryButton
                      height="100%"
                      destination="https://www.linkedin.com/company/beonline-ict-solutions-plc/"
                      label="Follow Us on LinkedIn"
                      width="100%"
                    />
                  </Container>
                </ComponentViewportProvider>
              </PropertyOverrides>
            </motion.div>
          )}

          {/* ===== FINAL CTA ===== */}
          <MotionDivWithFX
            __fx_animate={{ transition: transition5 }}
            __fx_animateOnce
            __fx_enter={animation8}
            __fx_exit={animation9}
            __fx_styleAppearEffectEnabled
            __fx_threshold={0.15}
            __perspectiveFX={false}
            __targetOpacity={1}
            className={styles.finalConsultationInvitation}
            data-name="Final consultation invitation"
            layout={motionLayout}
          >
            <RichText className={styles.text10} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto" style={{ "--df-text-color": "#FFFFFF" }}>
                  {homeText("final_cta_title", "Let’s Build a More Reliable IT Environment")}
                </h2>
              </>
            </RichText>
            {isDisplayed1() && (
              <div
                className={cx(styles.consultationActions, "hidden-tablet")}
                data-name="Consultation actions"
              />
            )}
            <Link href={homeText("final_cta_button_url", "/contact")} motionChild nodeId="Talk to an Engineer Button" openInNewTab={false}>
              <motion.a
                className={styles.talkToAnEngineer}
                data-name="Talk to an Engineer Button"
              >
                <RichText
                  className={styles.talkText}
                  fonts={["Inter-SemiBold"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                        "--df-font-size": "13px",
                        "--df-font-weight": "600",
                        "--df-text-color": "rgb(255, 255, 255)",
                      }}
                    >
                      {homeText("final_cta_button_text", "Talk to an Engineer")}
                    </p>
                  </>
                </RichText>
              </motion.a>
            </Link>
          </MotionDivWithFX>
        </motion.div>

        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(HomePage);

HomePage.displayName = "Home";

HomePage.defaultProps = { height: 4374, width: 1200 };

HomePage.loader = {
  load: (props, context) => {
    return runTasksWithYield([() => forwardLoader(PrimaryButton, {}, context)], context);
  },
};
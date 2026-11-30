"use client";

import "@/styles/fonts/inter.css";
import styles from "./corporate-layout.module.css";
import {
  asLayoutTemplate,
  ComponentViewportProvider,
  Container,
  cx,
  forwardLoader,
  GeneratedComponentContext,
  getLoadingLazyAtYPosition,
  HTMLStyle,
  Image as Image1,
  Link,
  matchVariant,
  PropertyOverrides,
  RichText,
  runTasksWithYield,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
} from "@/deframer";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import MainNavigation from "@/components/main-navigation";
import * as footerLink from "@/styles/text/footer-link";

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

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const CorporateLayout = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, children, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const scopingClassNames = cx(styles.layout, footerLink.className);

  const componentScopeId = "oK7U6nYTE";

  useCustomCursors({});

  return (
    <GeneratedComponentContext.Provider
      value={{
        activeVariantId: baseVariant,
        humanReadableVariantMap: { Desktop: "Desktop", Phone: "Phone", Tablet: "Tablet" },
        isLayoutTemplate: true,
        primaryVariantId: "Desktop",
        hiddenClassNames,
      }}
    >
      <LayoutGroup id={layoutId ?? componentScopeId}>
        <HTMLStyle value=":root body { background: var(--token-ffffff); }" />
        <motion.div
          {...restProps}
          className={cx(scopingClassNames, styles.root, className)}
          data-layout-template
          ref={refBinding}
          style={style}
        >
          <PropertyOverrides breakpoint={baseVariant} overrides={{ Phone: { y: 0 } }}>
            <ComponentViewportProvider height={182} width="100vw">
              <Container className={styles.mainNavigation} data-name="Main Navigation" name="Main Navigation">
                <PropertyOverrides
                  breakpoint={baseVariant}
                  overrides={{ Phone: { variant: matchVariant("Phone") } }}
                >
                  <MainNavigation
                    height="100%"
                    name="Main Navigation"
                    style={{ width: "100%" }}
                    variant={matchVariant("Desktop")}
                    width="100%"
                  />
                </PropertyOverrides>
              </Container>
            </ComponentViewportProvider>
          </PropertyOverrides>
          {children}
          <div className={styles.frame} />
          <motion.footer className={styles.globalFooter} data-name="Global Footer">
            <div className={styles.footerColumns} data-name="Footer columns">
              <div className={styles.companyAndContact} data-name="Company and contact">
                <Link href="/" motionChild nodeId="link">
                  <PropertyOverrides
                    breakpoint={baseVariant}
                    overrides={{
                      Phone: {
                        background: {
                          alt: "BeOnline ICT Solutions PLC",
                          fit: "fill",
                          loading: getLoadingLazyAtYPosition(1222),
                          pixelHeight: 171,
                          pixelWidth: 286,
                          sizes: "190px",
                          src: "https://framerusercontent.com/images/wxgeWQfM1UHD0Q5nG7tGQXGwe4.png?width=286&height=171",
                        },
                      },
                    }}
                  >
                    <Image1
                      as="a"
                      background={{
                        alt: "BeOnline ICT Solutions PLC",
                        fit: "fill",
                        pixelHeight: 171,
                        pixelWidth: 286,
                        sizes: "190px",
                        src: "https://framerusercontent.com/images/wxgeWQfM1UHD0Q5nG7tGQXGwe4.png?width=286&height=171",
                      }}
                      className={cx(styles.officialBeOnlineLogo, styles.officialBeOnlineLogo2)}
                      data-name="Official BeOnline logo"
                    />
                  </PropertyOverrides>
                </Link>
                <RichText
                  className={styles.text}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{ "--df-line-height": "1.5em", "--df-text-color": "rgb(205, 223, 237)" }}
                    >
                     Your Value Co-Creation Partner.
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text2}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href={
                          "https://www.google.com/maps/search/?api=1&query=BeOnline+ICT+Solutions+PLC%2C+Merkeb+Plaza%2C+Gabon+Street%2C+Addis+Ababa%2C+Ethiopia"
                        }
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">
                          Gabon Street, Merkeb Plaza · 4th Floor, Office No. 402 · Addis Ababa, Ethiopia
                        </motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text3}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="tel:+251911219614"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">+251 91 121 9614</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text4}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="mailto:contact@beonlineict.com"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">contact@beonlineict.com</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
              </div>
              <div className={styles.services} data-name="Services">
                <RichText
                  className={styles.text5}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/network-infrastructure"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Network &amp; IT Infrastructure</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text6}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/cloud-collaboration"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Cloud &amp; Collaboration</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text7}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/cybersecurity"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Cybersecurity</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text8}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/it-service-management"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">IT Service Management</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text9}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/managed-it-services"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Managed IT Services</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text10}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/identity-access"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Identity &amp; Access Management</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text11}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/monitoring-observability"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">IT Monitoring &amp; Observability</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text12}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/data-protection"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">
                          Data Protection &amp; Business Continuity
                        </motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text13}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/services/it-consulting"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">
                          IT Consulting &amp; Solution Implementation
                        </motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
              </div>
              <div className={styles.exploreBeOnline} data-name="Explore BeOnline">
                <RichText
                  className={styles.text14}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/about"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">About Us</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text15}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/our-work"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Our Work</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text16}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/technology-partners"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Technology Partners</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text17}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "rgb(205, 223, 237)",
                      }}
                    >
                      <Link
                        href="/careers"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">
                          <span style={{ "--df-font-size": "13px", "--df-text-color": "rgb(205, 223, 237)" }}>
                            Apply for a Job
                          </span>
                        </motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text18}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/become-a-partner"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Become a Partner</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text19}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="/contact"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Contact Us</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
                <RichText
                  className={styles.text20}
                  fonts={["Inter"]}
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <>
                    <p
                      dir="auto"
                      style={{
                        "--df-font-size": "13px",
                        "--df-line-height": "1.6em",
                        "--df-text-color": "#CDDFED",
                      }}
                    >
                      <Link
                        href="https://www.linkedin.com/company/beonline-ict-solutions-plc/"
                        motionChild
                        nodeId="link"
                        openInNewTab={false}
                        relValues={[]}
                        smoothScroll={false}
                      >
                        <motion.a className="link-footer-link">Follow Us on LinkedIn</motion.a>
                      </Link>
                    </p>
                  </>
                </RichText>
              </div>
            </div>
            <div className={styles.legalAndCopyright} data-border data-name="Legal and copyright">
              <RichText
                className={styles.text21}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <p
                    dir="auto"
                    style={{
                      "--df-font-size": "13px",
                      "--df-line-height": "1.6em",
                      "--df-text-color": "#CDDFED",
                    }}
                  >
                    © BeOnline ICT Solutions PLC
                  </p>
                </>
              </RichText>
              <RichText
                className={styles.text22}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <p
                    dir="auto"
                    style={{
                      "--df-font-size": "13px",
                      "--df-line-height": "1.6em",
                      "--df-text-color": "#CDDFED",
                    }}
                  >
                    <Link
                      href="/privacy"
                      motionChild
                      nodeId="link"
                      openInNewTab={false}
                      relValues={[]}
                      smoothScroll={false}
                    >
                      <motion.a className="link-footer-link">Privacy Policy</motion.a>
                    </Link>
                  </p>
                </>
              </RichText>
              <RichText
                className={styles.text23}
                fonts={["Inter"]}
                verticalAlignment="top"
                withExternalLayout
              >
                <>
                  <p
                    dir="auto"
                    style={{
                      "--df-font-size": "13px",
                      "--df-line-height": "1.6em",
                      "--df-text-color": "#CDDFED",
                    }}
                  >
                    <Link
                      href="/terms"
                      motionChild
                      nodeId="link"
                      openInNewTab={false}
                      relValues={[]}
                      smoothScroll={false}
                    >
                      <motion.a className="link-footer-link">Terms of Use</motion.a>
                    </Link>
                  </p>
                </>
              </RichText>
            </div>
          </motion.footer>
        </motion.div>
        <div id="template-overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asLayoutTemplate(CorporateLayout);

CorporateLayout.displayName = "Corporate Layout";

CorporateLayout.defaultProps = { height: 1000, width: 1200 };

CorporateLayout.loader = {
  load: (props, context) => {
    return runTasksWithYield([() => forwardLoader(MainNavigation, {}, context)], context);
  },
};

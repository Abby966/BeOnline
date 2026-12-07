"use client";

import "@/styles/fonts/inter.css";
import styles from "./contact.module.css";
import {
  addFonts,
  asPage,
  clientOnly,
  ComponentViewportProvider,
  Container,
  cx,
  GeneratedComponentContext,
  getFonts,
  getRootLayoutProp,
  HTMLStyle,
  Link,
  RichText,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
  withFonts,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext } from "motion/react";
import * as React from "react";
import OfficeMap from "@/code/office-map";

import * as body from "@/styles/text/body";
import * as cardTitle from "@/styles/text/card-title";
import * as sectionHeading from "@/styles/text/section-heading";
import * as navigation from "@/styles/text/navigation";

// Browser-only code: loaded after hydration, as on the published site.
const PublicApplicationForm = clientOnly(() => import("@/code/public-application-form"));

const PublicApplicationFormFonts = getFonts(PublicApplicationForm);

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

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const Component = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const scopingClassNames = cx(
    styles.page,
    sectionHeading.className,
    body.className,
    cardTitle.className,
    navigation.className,
  );

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const componentScopeId = "HSPj3QP68";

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
          <motion.div
            className={styles.contactDetailsAndConsultation}
            data-name="Contact details and consultation"
            layout={motionLayout}
          >
            <ComponentViewportProvider>
              <Container
                className={styles.publicApplicationForm}
                isAuthoredByUser
                nodeId="PublicApplicationForm"
                scopeId="ContactPage"
              >
                <PublicApplicationForm
                  accent="rgb(21, 158, 174)"
                  background="rgb(255, 255, 255)"
                  border="rgb(220, 230, 237)"
                  endpoint=""
                  font={{
                    fontFamily: '"Inter", "Inter Placeholder", sans-serif',
                    fontSize: "15px",
                    fontStyle: "normal",
                    fontWeight: 500,
                    letterSpacing: "-0.01em",
                    lineHeight: "1.3em",
                  }}
                  height="100%"
                  id="PublicApplicationForm2"
                  mode="contact"
                  radius={16}
                  style={{ width: "100%" }}
                  text="rgb(16, 46, 73)"
                  width="100%"
                />
              </Container>
            </ComponentViewportProvider>
            <RichText className={styles.text} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto">
                  Visit BeOnline
                </h2>
              </>
            </RichText>
            <RichText className={styles.text2} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p className="text-body" dir="auto">
                  BeOnline ICT Solutions PLC · Gabon Street, Merkeb Plaza · 4th Floor, Office No. 402 · Addis
                  Ababa, Ethiopia
                </p>
              </>
            </RichText>
            <RichText className={styles.text3} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h3 className="text-card-title" dir="auto">
                  <Link
                    href="tel:+251911219614"
                    motionChild
                    nodeId="link"
                    openInNewTab={false}
                    relValues={[]}
                    smoothScroll={false}
                  >
                    <motion.a className="link-navigation">+251 91 121 9614</motion.a>
                  </Link>
                </h3>
              </>
            </RichText>
            <RichText className={styles.text4} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h3 className="text-card-title" dir="auto">
                  <Link
                    href="mailto:contact@beonlineict.com"
                    motionChild
                    nodeId="link"
                    openInNewTab={false}
                    relValues={[]}
                    smoothScroll={false}
                  >
                    <motion.a className="link-navigation">contact@beonlineict.com</motion.a>
                  </Link>
                </h3>
              </>
            </RichText>
            <RichText className={styles.text5} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p className="text-body" dir="auto">
                  <Link
                    href="https://www.linkedin.com/company/beonline-ict-solutions-plc/"
                    motionChild
                    nodeId="link"
                    openInNewTab={false}
                    relValues={[]}
                    smoothScroll={false}
                  >
                    <motion.a className="link-navigation">Follow Us on LinkedIn</motion.a>
                  </Link>
                </p>
              </>
            </RichText>
            <ComponentViewportProvider>
              <Container
                className={styles.officeMap}
                isAuthoredByUser
                nodeId="OfficeMap"
                scopeId="ContactPage"
              >
                <OfficeMap
                  accent="rgb(73, 153, 171)"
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
                  id="OfficeMap2"
                  radius={12}
                  style={{ width: "100%" }}
                  text="rgb(11, 38, 60)"
                  width="100%"
                />
              </Container>
            </ComponentViewportProvider>
          </motion.div>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

const ContactPage = withFonts(Component) as typeof Component;
export default asPage(ContactPage);

ContactPage.displayName = "Contact Us";

ContactPage.defaultProps = { height: 2173, width: 1200 };

addFonts(ContactPage, [...PublicApplicationFormFonts], { supportsExplicitInterCodegen: true });

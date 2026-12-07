"use client";

import "@/styles/fonts/inter.css";
import styles from "./services-cloud-collaboration.module.css";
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

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Tablet";
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const ServicesCloudCollaborationPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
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

  const componentScopeId = "bpQdB7SA7";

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
          <motion.div className={styles.pageIntroduction} data-name="Page introduction" layout={motionLayout}>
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
                  Cloud &amp; Collaboration
                </h1>
              </>
            </RichText>
            <RichText className={styles.text3} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  For organizations in Ethiopia, BeOnline helps set up and evolve Microsoft 365 and Azure
                  environments for business communication, shared work and flexible access. Work can include
                  Teams, Exchange Online, SharePoint, OneDrive, cloud migration, hybrid connections,
                  administration and integration, scoped to your needs.
                </p>
              </>
            </RichText>
          </motion.div>
          <motion.div className={styles.keyCapabilities} data-name="Key capabilities" layout={motionLayout}>
            <RichText className={styles.text4} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  Cloud tools for connected teams
                </h2>
              </>
            </RichText>
            <RichText className={styles.text5} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  A coordinated cloud environment helps employees collaborate, find current information and
                  work across locations while giving IT a clearer administration model.
                </p>
              </>
            </RichText>
            <RichText className={styles.text6} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  Access, security settings and ongoing management are tailored to your environment.
                </p>
              </>
            </RichText>
            <RichText
              className={styles.howBeOnlineDelivers}
              data-name="How BeOnline delivers"
              fonts={["Inter"]}
              verticalAlignment="top"
              withExternalLayout
            >
              <>
                <h3 className="text-card-title" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  How BeOnline delivers
                </h3>
              </>
            </RichText>
            <RichText className={styles.text7} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  We review workloads and requirements, plan the migration and configuration, implement agreed
                  services, then validate access and hand over admin guidance.
                </p>
              </>
            </RichText>
          </motion.div>
          <motion.div
            className={styles.technologyPartners}
            data-border
            data-name="Technology Partners"
            layout={motionLayout}
          >
            <RichText className={styles.text8} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto">
                  Technology Partners for This Solution
                </h2>
              </>
            </RichText>
            <RichText className={styles.text9} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p className="text-body" dir="auto" style={{ "--df-text-alignment": "start" }}>
                  Microsoft .
                </p>
              </>
            </RichText>
          </motion.div>
          <motion.div className={styles.relatedServices} data-name="Related services" layout={motionLayout}>
            <RichText className={styles.text10} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h2 className="text-section-heading" dir="auto">
                  Related services
                </h2>
              </>
            </RichText>
            <RichText className={styles.text11} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h3 className="text-card-title" dir="auto">
                  <Link
                    href="/services/cybersecurity"
                    motionChild
                    nodeId="link"
                    openInNewTab={false}
                    relValues={[]}
                    smoothScroll={false}
                  >
                    <motion.a className="link-navigation">Cybersecurity</motion.a>
                  </Link>
                </h3>
              </>
            </RichText>
            <RichText className={styles.text12} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h3 className="text-card-title" dir="auto">
                  <Link
                    href="/services/it-service-management"
                    motionChild
                    nodeId="link"
                    openInNewTab={false}
                    relValues={[]}
                    smoothScroll={false}
                  >
                    <motion.a className="link-navigation">IT Service Management</motion.a>
                  </Link>
                </h3>
              </>
            </RichText>
          </motion.div>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(ServicesCloudCollaborationPage);

ServicesCloudCollaborationPage.displayName = "Cloud & Collaboration";

ServicesCloudCollaborationPage.defaultProps = { height: 1704, width: 1200 };

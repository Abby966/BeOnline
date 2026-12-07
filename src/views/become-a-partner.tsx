"use client";

import "@/styles/fonts/inter.css";
import styles from "./become-a-partner.module.css";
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
  RichText,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
  withFonts,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext } from "motion/react";
import * as React from "react";

import * as eyebrow from "@/styles/text/eyebrow";
import * as body from "@/styles/text/body";
import * as display from "@/styles/text/display";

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

  const scopingClassNames = cx(styles.page, eyebrow.className, display.className, body.className);

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const componentScopeId = "Ab_54LZp7";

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
                  BECOME A PARTNER
                </p>
              </>
            </RichText>
            <RichText className={styles.text2} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h1 className="text-display" dir="auto">
                  Let’s create better solutions together.
                </h1>
              </>
            </RichText>
            <RichText className={styles.text3} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p className="text-body" dir="auto">
                  Tell us about your organization and how we could collaborate.
                </p>
              </>
            </RichText>
            <ComponentViewportProvider>
              <Container
                className={styles.publicApplicationForm}
                isAuthoredByUser
                nodeId="PublicApplicationForm"
                scopeId="BecomeAPartnerPage"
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
                  id="PublicApplicationForm"
                  mode="partner"
                  radius={16}
                  style={{ width: "100%" }}
                  text="rgb(16, 46, 73)"
                  width="100%"
                />
              </Container>
            </ComponentViewportProvider>
          </motion.div>
          <motion.div
            className={styles.publicPartnerApplication}
            data-name="Public partner application"
            layout={motionLayout}
          />
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

const BecomeAPartnerPage = withFonts(Component) as typeof Component;
export default asPage(BecomeAPartnerPage);

BecomeAPartnerPage.displayName = "Become a Partner";

BecomeAPartnerPage.defaultProps = { height: 4060, width: 1200 };

addFonts(BecomeAPartnerPage, [...PublicApplicationFormFonts], { supportsExplicitInterCodegen: true });

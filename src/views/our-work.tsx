"use client";

import styles from "./our-work.module.css";
import {
  asPage,
  ComponentViewportProvider,
  Container,
  cx,
  GeneratedComponentContext,
  getRootLayoutProp,
  HTMLStyle,
  useCustomCursors,
  useFallbackRef,
  useHydratedBreakpointVariants,
} from "@/deframer";
import { LayoutGroup, motion, MotionConfigContext } from "motion/react";
import * as React from "react";
import WorkCarousel from "@/code/work-carousel";

const breakpoints = {
  Desktop: "(min-width: 1200px)",
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
  Phone: "(max-width: 809.98px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Desktop: "hidden-desktop", Tablet: "hidden-tablet", Phone: "hidden-phone" };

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

const OurWorkPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const componentScopeId = "lDJTQLQZx";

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
          className={cx(styles.page, styles.root, className)}
          ref={refBinding}
          style={style}
        >
          <motion.div
            className={styles.caseStudiesAwaitingApproval}
            data-name="Case studies awaiting approval"
            layout={motionLayout}
          >
            <ComponentViewportProvider>
              <Container
                className={styles.projectCarousel}
                data-name="Project carousel"
                isAuthoredByUser
                name="Project carousel"
                nodeId="Project carousel"
                scopeId="OurWorkPage"
              >
                <WorkCarousel height="100%" id="WorkCarousel" name="Project carousel" width="100%" />
              </Container>
            </ComponentViewportProvider>
          </motion.div>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(OurWorkPage);

OurWorkPage.displayName = "Our Work";

OurWorkPage.defaultProps = { height: 3544, width: 1200 };

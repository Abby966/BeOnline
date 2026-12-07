"use client";

import styles from "./reviews.module.css";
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
import ReviewsPage from "@/code/reviews-page";

const breakpoints = {};

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { iIj4RpuAj: "hidden-reviews-i-ij4-rpu-aj" };

const getProps = ({ height, id, width, ...props }: any) => ({ ...props });

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const FramertvWRtxZjU = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const componentScopeId = "tvWRtxZjU";

  useCustomCursors({});

  return (
    <GeneratedComponentContext.Provider
      value={{ activeVariantId: baseVariant, primaryVariantId: "iIj4RpuAj", hiddenClassNames }}
    >
      <LayoutGroup id={layoutId ?? componentScopeId}>
        <HTMLStyle value="html body { background: rgb(255, 255, 255); }" />
        <motion.div
          {...restProps}
          className={cx(styles.page, styles.root, className)}
          ref={refBinding}
          style={style}
        >
          <ComponentViewportProvider>
            <Container
              className={styles.reviewsPage}
              isAuthoredByUser
              layout={motionLayout}
              nodeId="ReviewsPageCode"
              scopeId="ReviewsPage"
            >
              {/* height="auto" so the content decides the page height */}
              <ReviewsPage height="auto" id="ReviewsPageCode" width="100%" />
            </Container>
          </ComponentViewportProvider>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(FramertvWRtxZjU);

FramertvWRtxZjU.displayName = "Page";

// Fluid defaults instead of the fixed 1200 x 1555 canvas
FramertvWRtxZjU.defaultProps = { height: "auto", width: "100%" };
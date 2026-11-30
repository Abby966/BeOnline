"use client";

import styles from "./customer.module.css";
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
import { LayoutGroup, motion, MotionConfigContext, useReducedMotion } from "motion/react";
import * as React from "react";
import BeOnlineClients from "@/code/customerpage";

const breakpoints = {};

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { DF70Z6OQq: "hidden-customer-df70-z6-o-qq" };

const getProps = ({ height, id, width, ...props }: any) => ({ ...props });

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const CustomerPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);
  const { style, className, layoutId, variant, ...restProps } = getProps(props);
  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;
  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );
  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);
  const componentScopeId = "igxnZyK5_";

  useCustomCursors({});
  const reduce = !!useReducedMotion();

  return (
    <GeneratedComponentContext.Provider
      value={{ activeVariantId: baseVariant, primaryVariantId: "DF70Z6OQq", hiddenClassNames }}
    >
      <LayoutGroup id={layoutId ?? componentScopeId}>
        <HTMLStyle value="html body { background: rgb(255, 255, 255); }" />
        <motion.div {...restProps} className={cx(styles.page, styles.root, className)} ref={refBinding} style={style}>
          <motion.div
            className={styles.clientsWrap}
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.2 : 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ComponentViewportProvider>
              <Container
                className={styles.beOnlineClients}
                isAuthoredByUser
                layout={motionLayout}
                nodeId="BeOnlineClients"
                scopeId="CustomerPage"
              >
                <BeOnlineClients
                  description="From international organizations and public institutions to banks, enterprises, and growing businesses, our project experience spans a diverse range of technology environments."
                  heading="Our Clients"
                  height="100%"
                  id="BeOnlineClients"
                  showDescriptions
                  showFilters
                  showSearch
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

export default asPage(CustomerPage);

CustomerPage.displayName = "Page";
CustomerPage.defaultProps = { height: 4752, width: 1200 };
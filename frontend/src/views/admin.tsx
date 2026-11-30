"use client";

import styles from "./admin.module.css";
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
import BeOnlineAdmin from "@/code/admin-portal";

const breakpoints = {};

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { FrByGFCxQ: "hidden-admin-fr-by-gf-cx" };

const getProps = ({ height, id, width, ...props }: any) => ({ ...props });

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const AdminPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, ...restProps } = getProps(props);

  const [baseVariant] = useHydratedBreakpointVariants(variant, breakpoints, false, hiddenClassNames);

  const hasLayoutTemplate = React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

  const hasInheritedFlowEffect = Boolean(
    (React.useContext(MotionConfigContext)?.transition as { layout?: unknown } | undefined)?.layout,
  );

  const motionLayout = getRootLayoutProp(hasLayoutTemplate, hasInheritedFlowEffect);

  const componentScopeId = "xvj1WX_B8";

  useCustomCursors({});

  return (
    <GeneratedComponentContext.Provider
      value={{ activeVariantId: baseVariant, primaryVariantId: "FrByGFCxQ", hiddenClassNames }}
    >
      <LayoutGroup id={layoutId ?? componentScopeId}>
        <HTMLStyle value="html body { background: rgb(248, 250, 252); }" />
        <motion.div
          {...restProps}
          className={cx(styles.page, styles.root, className)}
          ref={refBinding}
          style={style}
        >
          <ComponentViewportProvider>
            <Container
              className={styles.beOnlineAdmin}
              isAuthoredByUser
              layout={motionLayout}
              nodeId="BeOnlineAdmin"
              scopeId="AdminPage"
            >
              <BeOnlineAdmin
                apiBaseUrl="https://api.beonlineict.com/api"
                height="100%"
                id="BeOnlineAdmin"
                style={{ width: "100%" }}
                width="100%"
              />
            </Container>
          </ComponentViewportProvider>
        </motion.div>
        <div id="overlay" />
      </LayoutGroup>
    </GeneratedComponentContext.Provider>
  );
});

export default asPage(AdminPage);

AdminPage.displayName = "Admin Portal";

AdminPage.defaultProps = { height: 633, width: 1440 };

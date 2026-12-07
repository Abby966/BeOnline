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
import {
  LayoutGroup,
  motion,
  MotionConfigContext,
  useReducedMotion,
} from "motion/react";
import * as React from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";
import BeOnlineClients from "@/code/customerpage";

/* Elegant type pairing */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

const breakpoints = {};

/** Classes that hide a layer at a breakpoint. */
const hiddenClassNames = {
  DF70Z6OQq: "hidden-customer-df70-z6-o-qq",
};

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
});

/**
 * Page-scoped styles (only injected while this page is mounted).
 *
 * 1. Dark browser background that matches the page photo.
 * 2. Navbar: the shared navbar is a translucent white bar. Over this dark
 *    page the dark navy shows through it, so it looks grey (and the white
 *    logo video shows as a box). Making it solid white here makes it look
 *    exactly like it does on the other pages. The navbar component and its
 *    stylesheet are NOT modified. The attribute selector is used because the
 *    navbar's class names are CSS-module class names.
 */
const PAGE_STYLES = `
  html,
  body {
    background: #07182a !important;
    min-height: 100%;
  }

  [class*="mainNavigation"][class*="root"] {
    background: #ffffff !important;
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
  }
`;

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  [changeHandler: `on${string}Change`]:
    | ((value: any) => void)
    | undefined;
}

const CustomerPage = React.forwardRef<HTMLDivElement, Props>(
  function (props, ref) {
    const refBinding = useFallbackRef(ref);

    const {
      style,
      className,
      layoutId,
      variant,
      ...restProps
    } = getProps(props);

    const [baseVariant] = useHydratedBreakpointVariants(
      variant,
      breakpoints,
      false,
      hiddenClassNames
    );

    const hasLayoutTemplate =
      React.useContext(GeneratedComponentContext)?.isLayoutTemplate;

    const hasInheritedFlowEffect = Boolean(
      (
        React.useContext(MotionConfigContext)?.transition as
          | { layout?: unknown }
          | undefined
      )?.layout
    );

    const motionLayout = getRootLayoutProp(
      hasLayoutTemplate,
      hasInheritedFlowEffect
    );

    const componentScopeId = "igxnZyK5_";

    useCustomCursors({});

    const reduce = !!useReducedMotion();

    /* The hero intro and the scroll reveals (cards, group headings,
       sections) are handled by the clients component and
       customer.module.css, so this page no longer needs its own
       observer. */

    return (
      <GeneratedComponentContext.Provider
        value={{
          activeVariantId: baseVariant,
          primaryVariantId: "DF70Z6OQq",
          hiddenClassNames,
        }}
      >
        <LayoutGroup id={layoutId ?? componentScopeId}>

          {/* Dark browser background + navbar consistency (page-scoped) */}
          <HTMLStyle value={PAGE_STYLES} />

          <motion.div
            {...restProps}
            className={cx(
              styles.page,
              styles.root,
              serif.variable,
              sans.variable,
              className
            )}
            ref={refBinding}
            style={style}
          >
            {/* A quick, quiet fade. The staggered hero intro is handled in
                the stylesheet, so this wrapper does not move or delay the
                content. The background photo is on the page itself, so it
                never fades with this. */}
            <motion.div
              className={styles.clientsWrap}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: reduce ? 0.2 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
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
                    heading="Our Customers"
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
  }
);

export default asPage(CustomerPage);

CustomerPage.displayName = "Page";

CustomerPage.defaultProps = {
  height: 4752,
  width: 1200,
};
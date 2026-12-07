"use client";

import "@/styles/fonts/inter.css";
import styles from "./terms.module.css";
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
import * as body from "@/styles/text/body";
import * as cardTitle from "@/styles/text/card-title";
import * as sectionHeading from "@/styles/text/section-heading";
import * as navigation from "@/styles/text/navigation";

const breakpoints = {
  Phone: "(max-width: 809.98px)",
  Tablet: "(min-width: 810px) and (max-width: 1199.98px)",
  Desktop: "(min-width: 1200px)",
} as const;

/** Classes that hide a layer at a breakpoint (the kit styles them per media query). */
const hiddenClassNames = { Phone: "hidden-phone", Tablet: "hidden-tablet", Desktop: "hidden-desktop" };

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

const TermsPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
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

  const componentScopeId = "AAwtCH0Qk";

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
                <h2 className="text-section-heading" dir="auto">
                  {" Terms of Use"}
                </h2>
                <p className="text-body" dir="auto">
                  By accessing or using the BeOnline ICT Solutions PLC website, you agree to use it lawfully
                  and in a manner that does not disrupt the website or infringe the rights of others. The
                  information provided on this website is for general informational purposes and does not
                  constitute a binding quotation, contractual commitment, or guarantee of service
                  availability. Specific services, pricing, deliverables, and support obligations are subject
                  to separate written agreements between BeOnline and the relevant customer. All website
                  content, including text, graphics, and branding, may not be reproduced or used without
                  appropriate authorization. Our website may contain links to third-party websites, for which
                  BeOnline is not responsible. We reserve the right to update website content and these terms
                  as necessary, subject to applicable law. For questions regarding these terms, please contact
                  BeOnline ICT Solutions PLC through our Contact page.
                </p>
              </>
            </RichText>
          </motion.div>
          <motion.div className={styles.policyDraft} data-name="Policy draft" layout={motionLayout}>
            <RichText className={styles.text2} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <h3 className="text-card-title" dir="auto">
                  <Link
                    href="/contact"
                    motionChild
                    nodeId="link"
                    openInNewTab={false}
                    relValues={[]}
                    smoothScroll={false}
                  >
                    <motion.a className="link-navigation">Questions? Contact BeOnline</motion.a>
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

export default asPage(TermsPage);

TermsPage.displayName = "Terms of Use";

TermsPage.defaultProps = { height: 1019, width: 1200 };

"use client";

import "@/styles/fonts/inter.css";
import styles from "./privacy.module.css";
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

const PrivacyPage = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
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

  const componentScopeId = "RCymYvc53";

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
            <RichText
              className={styles.text}
              fonts={["Inter"]}
              id="1poqia"
              verticalAlignment="top"
              withExternalLayout
            >
              <>
                <h2 className="text-section-heading" dir="auto">
                  Privacy Policy
                </h2>
                <p className="text-body" dir="auto" style={{ "--df-text-color": "rgb(0, 0, 0)" }}>
                  BeOnline ICT Solutions PLC respects your privacy and is committed to protecting your
                  personal information. When you use our website or contact us, we may collect information
                  such as your name, email address, phone number, company name, and details of your inquiries
                  to respond to requests, provide information about our services, and improve our website. We
                  handle personal information responsibly and take appropriate measures to protect it against
                  unauthorized access, use, or disclosure. Information may be shared with relevant service
                  providers where necessary to operate our website or deliver requested services, subject to
                  applicable requirements. Your information is handled in accordance with applicable data
                  protection laws. For questions about how your personal information is handled or to exercise
                  applicable privacy rights, please contact BeOnline ICT Solutions PLC through our Contact
                  page.
                </p>
              </>
            </RichText>
            <RichText className={styles.text2} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
              <>
                <p>© 2026 BeOnline ICT Solutions. All rights reserved.</p>
              </>
            </RichText>
          </motion.div>
          <motion.div className={styles.policyDraft} data-name="Policy draft" layout={motionLayout}>
            <RichText className={styles.text3} fonts={["Inter"]} verticalAlignment="top" withExternalLayout>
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

export default asPage(PrivacyPage);

PrivacyPage.displayName = "Privacy Policy";

PrivacyPage.defaultProps = { height: 1104, width: 1200 };

"use client";

import "@/styles/fonts/inter.css";
import styles from "./main-navigation.module.css";

import {
  addFonts,
  clientOnly,
  ComponentViewportProvider,
  createLayoutDependency,
  cx,
  forwardLoader,
  getFonts,
  Link,
  RichText,
  runTasksWithYield,
  SmartComponentScopedContainer,
  useFallbackRef,
  useVariantState,
  VariantScope,
  withFonts,
} from "@/deframer";

import { motion } from "motion/react";
import * as React from "react";

import * as navigation from "@/styles/text/navigation";
import PrimaryButton from "@/components/primary-button";

const Video = clientOnly(() =>
  import("@/vendor/video").then((m) => m.Video)
);

const VideoFonts = getFonts(Video);

const cycleOrder = ["Desktop", "Phone", "Phone Open"];

const variantClassNames = {
  "Phone Open": styles.phoneOpen,
  Phone: styles.phone,
};

const transition1 = {
  bounce: 0.2,
  delay: 0,
  duration: 0.4,
  type: "spring",
} as const;

const getProps = ({ height, id, width, ...props }: any) => ({
  ...props,
  variant: props.variant ?? "Desktop",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  variant?: "Desktop" | "Phone" | "Phone Open";
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
  name?: any;
}

const Component = React.forwardRef<HTMLDivElement, Props>(
  function (props, ref) {
    const refBinding = useFallbackRef(ref);
    const defaultLayoutId = React.useId();

    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const { style, className, layoutId, variant, ...restProps } =
      getProps(props);

    const {
      baseVariant,
      classNames,
      gestureHandlers,
      variants,
    } = useVariantState({
      cycleOrder,
      defaultVariant: "Desktop",
      ref: refBinding,
      variant,
      variantClassNames,
    });

    const layoutDependency = createLayoutDependency(props, variants);

    const scopingClassNames = cx(
      styles.mainNavigation,
      navigation.className
    );

    return (
      <VariantScope
        layoutGroup={layoutId ?? defaultLayoutId}
        animate={variants}
        transition={transition1}
      >
        <motion.div
          {...restProps}
          {...gestureHandlers}
          className={cx(
            scopingClassNames,
            styles.root,
            className,
            classNames,
            mobileMenuOpen && styles.mobileMenuOpen,
          )}
          data-border
          data-name={baseVariant}
          layoutDependency={layoutDependency}
          layoutId="Desktop"
          ref={refBinding}
          style={{
            boxShadow: "0px 1px 2px 0px rgba(0, 0, 0, 0.25)",
            ...style,
          }}
        >
          {/* EXISTING LOGO / VIDEO */}
          <ComponentViewportProvider>
            <SmartComponentScopedContainer
              className={styles.video}
              isAuthoredByUser
              isModuleExternal
              layoutDependency={layoutDependency}
              layoutId="Video container"
              nodeId="Video"
              rendersWithMotion
              scopeId="MainNavigation"
            >
              <Video
                backgroundColor="rgba(0,0,0,0)"
                borderRadius={0}
                bottomLeftRadius={0}
                bottomRightRadius={0}
                controls={false}
                height="100%"
                id="Video"
                isMixedBorderRadius={false}
                layoutId="Video"
                loop
                muted
                objectFit="contain"
                playing
                posterEnabled={false}
                srcFile="/moving-logo.mp4"
                srcType="Upload"
                srcUrl="/moving-logo.mp4"
                startTime={0}
                style={{ height: "100%", width: "100%" }}
                topLeftRadius={0}
                topRightRadius={0}
                volume={0}
                width="100%"
              />
            </SmartComponentScopedContainer>
          </ComponentViewportProvider>

          {/* MOBILE HEADER: CONTACT US IN THE MIDDLE, MENU TO THE RIGHT */}
          <div className={styles.mobileHeaderControls}>
            <button
              type="button"
              className={styles.mobileMenuToggle}
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <span className={styles.closeIcon} aria-hidden="true">×</span>
              ) : (
                <span className={styles.hamburgerIcon} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              )}
            </button>
          </div>

          {/* NAVIGATION LINKS: ALWAYS RENDERED, CSS HIDES THEM ON MOBILE UNTIL THE MENU OPENS */}
          <motion.div
            className={styles.navigationLinks}
            data-name="Navigation Links"
            layoutDependency={layoutDependency}
            layoutId="Navigation Links"
          >
            <RichText
              className={styles.text}
              fonts={["Inter-SemiBold"]}
              layoutDependency={layoutDependency}
              layoutId="text"
              verticalAlignment="top"
              withExternalLayout
            >
              <motion.p
                dir="auto"
                style={{
                  "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                  "--df-font-size": "14px",
                  "--df-font-weight": "600",
                  "--df-text-color": "rgb(11, 38, 60)",
                } as React.CSSProperties}
              >
                <Link href="/" motionChild nodeId="link" openInNewTab={false}>
                  <motion.a className="link-navigation">Home</motion.a>
                </Link>
              </motion.p>
            </RichText>

            <RichText
              className={styles.text2}
              fonts={["Inter-Medium"]}
              layoutDependency={layoutDependency}
              layoutId="text 2"
              verticalAlignment="top"
              withExternalLayout
            >
              <motion.p dir="auto" style={{ "--df-font-size": "14px" } as React.CSSProperties}>
                <Link href="/services" motionChild nodeId="link" openInNewTab={false}>
                  <motion.a className="link-navigation">Services</motion.a>
                </Link>
              </motion.p>
            </RichText>

            <RichText
              className={styles.text3}
              fonts={["Inter-Medium"]}
              layoutDependency={layoutDependency}
              layoutId="text 3"
              verticalAlignment="top"
              withExternalLayout
            >
              <motion.p dir="auto" style={{ "--df-font-size": "14px" } as React.CSSProperties}>
                <Link href="/our-work" motionChild nodeId="link" openInNewTab={false}>
                  <motion.a className="link-navigation">Projects</motion.a>
                </Link>
              </motion.p>
            </RichText>

            <RichText
              className={styles.text4}
              fonts={["Inter-Medium"]}
              layoutDependency={layoutDependency}
              layoutId="text 4"
              verticalAlignment="top"
              withExternalLayout
            >
              <motion.p dir="auto" style={{ "--df-font-size": "14px" } as React.CSSProperties}>
                <Link href="/technology-partners" motionChild nodeId="link" openInNewTab={false}>
                  <motion.a className="link-navigation">Partners</motion.a>
                </Link>
              </motion.p>
            </RichText>

            <RichText
              className={styles.text5}
              fonts={["Inter"]}
              layoutDependency={layoutDependency}
              layoutId="text 5"
              verticalAlignment="top"
              withExternalLayout
            >
              <motion.p dir="auto" style={{ "--df-font-size": "14px" } as React.CSSProperties}>
                <Link href="/news" motionChild nodeId="link" openInNewTab={false}>
                  <motion.a className="link-navigation">News&amp;Gallery</motion.a>
                </Link>
              </motion.p>
            </RichText>

            <RichText
              className={styles.text6}
              fonts={["Inter-Medium"]}
              layoutDependency={layoutDependency}
              layoutId="text 6"
              verticalAlignment="top"
              withExternalLayout
            >
              <motion.p dir="auto" style={{ "--df-font-size": "14px" } as React.CSSProperties}>
                <Link href="/about" motionChild nodeId="link" openInNewTab={false}>
                  <motion.a className="link-navigation">About Us</motion.a>
                </Link>
              </motion.p>
            </RichText>
          </motion.div>

          {/* ACTIONS: ALWAYS RENDERED, CSS HIDES THEM ON MOBILE UNTIL THE MENU OPENS */}
          <motion.div
            className={styles.actionButtons}
            data-name="Action Buttons"
            layoutDependency={layoutDependency}
            layoutId="Action Buttons"
          >
            {/* APPLY FOR A JOB */}
            <ComponentViewportProvider height={36} width="135px">
              <SmartComponentScopedContainer
                className={styles.primaryButton}
                layoutDependency={layoutDependency}
                layoutId="PrimaryButton container"
                rendersWithMotion
              >
                <PrimaryButton
                  height="100%"
                  destination="/careers"
                  layoutId="PrimaryButton"
                  style={{ height: "100%", width: "100%" }}
                  label="Apply for a Job"
                  width="100%"
                />
              </SmartComponentScopedContainer>
            </ComponentViewportProvider>

            {/* CONTACT US */}
            <Link
              href="/contact"
              motionChild
              nodeId="Talk to an Engineer Button"
              openInNewTab={false}
            >
              <motion.a
                className={cx(
                  styles.talkToAnEngineer,
                  styles.talkToAnEngineer2,
                  styles.desktopContactButton
                )}
                data-name="Talk to an Engineer Button"
                layoutDependency={layoutDependency}
                layoutId="Talk to an Engineer Button"
                style={{
                  backgroundColor: "rgb(81, 165, 184)",
                  borderRadius: 8,
                  boxShadow: "0px 2px 4px rgba(11, 38, 60, 0.12)",
                }}
              >
                <RichText
                  className={styles.talkText}
                  fonts={["Inter-SemiBold"]}
                  layoutDependency={layoutDependency}
                  layoutId="text 8"
                  verticalAlignment="top"
                  withExternalLayout
                >
                  <motion.p
                    dir="auto"
                    style={{
                      "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                      "--df-font-size": "13px",
                      "--df-font-weight": "600",
                      "--df-text-color": "rgb(255, 255, 255)",
                    } as React.CSSProperties}
                  >
                    Talk to Engineer
                  </motion.p>
                </RichText>
              </motion.a>
            </Link>
          </motion.div>
        </motion.div>
      </VariantScope>
    );
  }
);

const MainNavigation = withFonts(Component) as typeof Component;

export default MainNavigation;

MainNavigation.displayName = "Main Navigation";

MainNavigation.defaultProps = {
  height: 98,
  width: 1200,
};

addFonts(MainNavigation, [...VideoFonts], {
  supportsExplicitInterCodegen: true,
});

MainNavigation.loader = {
  load: (props, context) => {
    return runTasksWithYield(
      [() => forwardLoader(PrimaryButton, {}, context)],
      context
    );
  },
};
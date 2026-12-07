"use client";

import "@/styles/fonts/inter.css";
import styles from "./primary-button.module.css";
import {
  createLayoutDependency,
  cx,
  Link,
  RichText,
  useActiveVariantCallback,
  useFallbackRef,
  useVariantState,
  VariantScope,
} from "@/deframer";
import { motion } from "motion/react";
import * as React from "react";

const enabledGestures = { Default: { hover: true } };

const transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" } as const;

const getProps = ({ height, id, label, width, onLabelChange, ...props }: any) => ({
  ...props,
  label: label ?? "Talk to an Engineer",
});

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  label?: string;
  destination?: string;
  click?: any;
  variant?: string;

  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;
}

const PrimaryButton = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const refBinding = useFallbackRef(ref);

  const defaultLayoutId = React.useId();

  const { style, className, layoutId, variant, label, destination, click, ...restProps } = getProps(props);

  const { baseVariant, classNames, gestureHandlers, setGestureState, setVariant, variants } = useVariantState(
    { defaultVariant: "Default", enabledGestures, ref: refBinding, variant },
  );

  const layoutDependency = createLayoutDependency(props, variants);

  const { activeVariantCallback } = useActiveVariantCallback(baseVariant);

  const onTapDefaultValue = activeVariantCallback(async (...args) => {
    setGestureState({ isPressed: false });
    if (click) {
      const res = await click(...args);
      if (res === false) return false;
    }
    setVariant("Default");
  });

  return (
    <VariantScope layoutGroup={layoutId ?? defaultLayoutId} animate={variants} transition={transition1}>
      <Link href={destination} motionChild nodeId="Default">
        <motion.a
          {...restProps}
          {...gestureHandlers}
          className={`${cx(styles.primaryButton, styles.root, className, classNames)} ${styles.component}`}
          data-name="Default"
          data-highlight
          layoutDependency={layoutDependency}
          layoutId="Default"
          onTap={onTapDefaultValue}
          ref={refBinding}
          style={{
            backgroundColor: "rgb(81, 165, 184)",
            borderBottomLeftRadius: 6,
            borderBottomRightRadius: 6,
            borderTopLeftRadius: 6,
            borderTopRightRadius: 6,
            ...style,
          }}
          variants={{ "Default-hover": { backgroundColor: "rgb(11, 79, 159)" } }}
        >
          <RichText
            className={styles.label}
            data-name="Label"
            fonts={["Inter-SemiBold"]}
            layoutDependency={layoutDependency}
            layoutId="Label"
            text={label}
            verticalAlignment="top"
            withExternalLayout
          >
            <>
              <motion.p
                dir="auto"
                style={{
                  "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                  "--df-font-size": "14px",
                  "--df-font-weight": "600",
                  "--df-text-color": "rgb(255, 242, 242)",
                }}
              >
                Talk to an Engineer
              </motion.p>
            </>
          </RichText>
        </motion.a>
      </Link>
    </VariantScope>
  );
});

export default PrimaryButton;

PrimaryButton.displayName = "Primary Button";

PrimaryButton.defaultProps = { height: 45, width: 173 };

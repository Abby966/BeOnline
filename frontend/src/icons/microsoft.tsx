"use client";

import styles from "./microsoft.module.css";
import { cx, IconMask } from "@/deframer";
import * as React from "react";

const getProps = ({ fill, height, id, width, JW2ySfJQW: fillById, ...props }: any) => ({
  ...props,
  fill: fill ?? fillById ?? "rgb(0, 0, 0)",
});
interface Props extends Omit<React.HTMLAttributes<HTMLDivElement>, "fill"> {
  style?: Record<string, unknown>;
  className?: string;
  layoutId?: string | number;
  fill?: string | boolean;
  // Props passed by their original id.
  JW2ySfJQW?: string;

  // Change handlers of props an instance binds to its own variables (`onTitleChange`).
  [changeHandler: `on${string}Change`]: ((value: any) => void) | undefined;

  // Motion props of an animated icon.
  animated?: boolean;
  layoutDependency?: unknown;
  animate?: unknown;
  initial?: unknown;
  exit?: unknown;
  transition?: unknown;
  variants?: unknown;
  [gesture: `while${string}`]: unknown;
}
const Microsoft: React.ComponentType<Props> = React.forwardRef<HTMLDivElement, Props>(function (props, ref) {
  const { style, className, layoutId, variant, fill, ...restProps } = getProps(props);
  return (
    <IconMask
      {...restProps}
      className={cx(styles.microsoft, className)}
      layoutId={layoutId}
      ref={ref}
      style={{ "--fill": fill, ...style }}
    />
  );
});
Microsoft.displayName = "Microsoft";
export default Microsoft;

"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type Variant = "expand" | "flip" | "scan" | "blinds" | "zoom" | "rise" | "drop" | "curtain";

interface Props {
  children: ReactNode;
  variant?: Variant;
  /** Delay in ms before the effect starts */
  delay?: number;
  threshold?: number;
  className?: string;
  style?: CSSProperties;
}

/** Reveals children with a wow effect when scrolled into view, then stays visible. */
export default function Reveal({
  children,
  variant = "rise",
  delay = 0,
  threshold = 0.1,
  className,
  style,
}: Props) {
  const watchRef = useRef<HTMLDivElement>(null);
  // idle: visible | armed: hidden, waiting | in: animating | done: visible for good
  const [state, setState] = useState<"idle" | "armed" | "in" | "done">("idle");

  useEffect(() => {
    const el = watchRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") return;

    // Already on screen at load: leave it visible
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    setState("armed");

    let doneTimer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("in");
          observer.disconnect();
          // Safety net: always end in the visible "done" state
          doneTimer = window.setTimeout(() => setState("done"), delay + 2400);
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, [threshold, delay]);

  const animating = state === "armed" || state === "in";

  return (
    <div
      ref={watchRef}
      className={className}
      data-reveal-root
      style={{
        width: "100%",
        position: "relative",
        // 3D depth only while animating, removed afterwards
        perspective: variant === "flip" && animating ? "1400px" : undefined,
        ...style,
      }}
    >
      <div
        data-reveal={state}
        data-variant={variant}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setState("done");
        }}
        style={{ width: "100%", "--reveal-delay": `${delay}ms` } as CSSProperties}
      >
        {children}
      </div>

      {state === "in" && variant === "scan" && <span data-fx="beam" aria-hidden="true" />}
    </div>
  );
}
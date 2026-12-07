"use client";

import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import { useIsStaticRenderer } from "@/deframer";
import { useInView } from "motion/react";

export function AccessibleLogoSlider(Component: ComponentType<any>): ComponentType<any> {
  return forwardRef<HTMLDivElement, any>(function AccessibleLogoSliderOverride(props, ref) {
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const trackRef = useRef<HTMLDivElement | null>(null);
    const animationRef = useRef<number | null>(null);
    const lastTimeRef = useRef<number | null>(null);
    const offsetRef = useRef(0);

    const isStatic = useIsStaticRenderer();
    const isInView = useInView(viewportRef, { amount: 0.1 });
    const [paused, setPaused] = useState(false);
    const [reducedMotion, setReducedMotion] = useState(false);
    const [contentWidth, setContentWidth] = useState(0);

    const speed = 35; // Pixels per second

    useEffect(() => {
      if (typeof window === "undefined") return;

      const media = window.matchMedia("(prefers-reduced-motion: reduce)");

      const update = () => setReducedMotion(media.matches);
      update();

      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }, []);

    const measureContent = useCallback(() => {
      const track = trackRef.current;
      if (!track) return;

      // The first child is the original content.
      const original = track.children[0] as HTMLElement;
      if (original) {
        setContentWidth(original.getBoundingClientRect().width);
      }
    }, []);

    useEffect(() => {
      measureContent();

      const track = trackRef.current;
      if (!track || typeof ResizeObserver === "undefined") return;

      const observer = new ResizeObserver(measureContent);
      observer.observe(track);
      if (track.children[0]) {
        observer.observe(track.children[0]);
      }

      window.addEventListener("resize", measureContent);

      return () => {
        observer.disconnect();
        window.removeEventListener("resize", measureContent);
      };
    }, [measureContent]);

    useEffect(() => {
      const track = trackRef.current;
      const viewport = viewportRef.current;

      if (!track || !viewport || isStatic || reducedMotion || paused || !isInView || contentWidth <= 0) {
        return;
      }

      let frame = 0;
      lastTimeRef.current = null;

      const animate = (time: number) => {
        if (lastTimeRef.current !== null) {
          const delta = Math.min((time - lastTimeRef.current) / 1000, 0.05);

          offsetRef.current += speed * delta;

          if (offsetRef.current >= contentWidth) {
            offsetRef.current %= contentWidth;
          }

          viewport.scrollLeft = offsetRef.current;
        }

        lastTimeRef.current = time;
        frame = window.requestAnimationFrame(animate);
        animationRef.current = frame;
      };

      frame = window.requestAnimationFrame(animate);
      animationRef.current = frame;

      return () => {
        window.cancelAnimationFrame(frame);
        animationRef.current = null;
        lastTimeRef.current = null;
      };
    }, [isStatic, isInView, reducedMotion, paused, contentWidth]);

    const handleManualScroll = useCallback(
      (direction: -1 | 1) => {
        const viewport = viewportRef.current;
        if (!viewport) return;

        const distance = Math.max(viewport.clientWidth * 0.75, 180);

        viewport.scrollBy({
          left: direction * distance,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      },
      [reducedMotion],
    );

    const regionLabel = props["aria-label"] || props.name || "Partner logos";

    return (
      <div
        ref={ref}
        role="region"
        aria-label={regionLabel}
        aria-roledescription="carousel"
        style={{
          ...props.style,
          position: "relative",
          width: "100%",
          minWidth: 0,
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setPaused(false);
          }
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <button
            type="button"
            aria-label="Scroll logos backward"
            onClick={() => handleManualScroll(-1)}
            style={buttonStyle}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Scroll logos forward"
            onClick={() => handleManualScroll(1)}
            style={buttonStyle}
          >
            →
          </button>
        </div>

        <div
          ref={viewportRef}
          tabIndex={0}
          aria-label="Scrollable partner logos"
          style={{
            width: "100%",
            overflowX: "auto",
            overflowY: "hidden",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            WebkitOverflowScrolling: "touch",
            overscrollBehaviorX: "contain",
          }}
        >
          <div
            ref={trackRef}
            style={{
              display: "flex",
              flexWrap: "nowrap",
              width: "max-content",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                flex: "0 0 auto",
                alignItems: "center",
                gap: 24,
                width: "max-content",
              }}
            >
              <Component {...props} />
            </div>

            {contentWidth > 0 && (
              <div
                aria-hidden="true"
                inert={true}
                style={{
                  display: "flex",
                  flex: "0 0 auto",
                  alignItems: "center",
                  gap: 24,
                  width: "max-content",
                  pointerEvents: "none",
                }}
              >
                <Component {...props} />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  });
}

const buttonStyle: React.CSSProperties = {
  width: 36,
  height: 36,
  borderRadius: 999,
  border: "1px solid #D8E2EE",
  background: "#FFFFFF",
  color: "#102B50",
  cursor: "pointer",
  fontSize: 20,
};

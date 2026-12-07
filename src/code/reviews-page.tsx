"use client";

import * as React from "react";
import { addPropertyControls, ControlType } from "@/deframer";

const API_URL = "https://api.beonlineict.com/api/testimonials";

interface Testimonial {
  id?: number;
  organization: string;
  company_name?: string;
  company_logo_url?: string | null;
  logo_url?: string | null;
  sector?: string | null;
  text: string;
  review?: string;
  reviewer_name?: string | null;
  reviewer_position?: string | null;
  is_published?: boolean | number;
  sort_order?: number;
}

const fallbackTestimonials: Testimonial[] = [
  {
    organization: "MOENCO S.C.",
    sector: "Automotive & engineering",
    text: "Based on our experience, MOENCO S.C. considers BeOnline ICT Solutions PLC a dependable and capable technology partner and would not hesitate to recommend their services to other organizations.",
  },
  {
    organization: "Zemen Bank S.C.",
    sector: "Financial services",
    text: "BeOnline ICT Solutions PLC has successfully supplied Cisco Smart Net Router License Renewal in accordance with the terms and conditions of the contract agreement.",
  },
  {
    organization: "Enat Bank S.C.",
    sector: "Financial services",
    text: "BeOnline ICT Solution Plc. has successfully delivered the above-stated Network Monitoring Software Subscription License Renewal Service.",
  },
  {
    organization: "EthSwitch S.C.",
    sector: "Payment infrastructure",
    text: "BeOnline ICT Solution PLC has successfully delivered the requested service as per our requirement and contractual agreement.",
  },
  {
    organization: "Ministry of Health, Ethiopia",
    sector: "Public sector",
    text: "The systems were implemented efficiently and are currently operating reliably, meeting the intended functional and operational objectives.",
  },
  {
    organization: "National Bank of Ethiopia",
    sector: "Financial services",
    text: "It is in our strong conviction that the company has fully delivered the Kaspersky Antivirus License in accordance with the Bank’s requirements and terms and conditions of the agreement.",
  },
];

const AUTOPLAY_MS = 6000;

interface Props {
  contactLink?: string;
  style?: React.CSSProperties;
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * Fades an element up the first time it scrolls into view.
 * Stays visible without JavaScript, without IntersectionObserver,
 * or when the visitor prefers reduced motion.
 */
function useReveal<T extends HTMLElement>() {
  const ref = React.useRef<T | null>(null);
  const [state, setState] = React.useState<"idle" | "armed" | "shown">(
    "idle",
  );

  useIsoLayoutEffect(() => {
    const el = ref.current;

    if (
      !el ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    setState("armed");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, state] as const;
}

export default function ReviewsPage({ contactLink }: Props) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [contactRef, contactState] = useReveal<HTMLDivElement>();

  const [testimonials, setTestimonials] =
    React.useState<Testimonial[]>(fallbackTestimonials);

  const [active, setActive] = React.useState(0);
  const [perView, setPerView] = React.useState(1);
  const [hold, setHold] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);
  const [failedLogos, setFailedLogos] = React.useState<Record<string, true>>(
    {},
  );

  // Fetch testimonials from Laravel
  React.useEffect(() => {
    let cancelled = false;

    async function loadTestimonials() {
      try {
        const response = await fetch(API_URL, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Testimonials API returned ${response.status}`);
        }

        const result = await response.json();

        const records = Array.isArray(result)
          ? result
          : Array.isArray(result.data)
            ? result.data
            : [];

        const published = records
          .filter(
            (item: Testimonial) =>
              item.is_published !== false && item.is_published !== 0,
          )
          .sort(
            (a: Testimonial, b: Testimonial) =>
              (a.sort_order ?? 0) - (b.sort_order ?? 0),
          )
          .map((item: Testimonial) => ({
            ...item,
            organization:
              item.company_name || item.organization || "Our Client",
            text: item.review || item.text || "",
          }))
          .filter((item: Testimonial) => item.text.trim() !== "");

        if (!cancelled && published.length > 0) {
          setTestimonials(published);
          setActive(0);
        }
      } catch (error) {
        console.error("Unable to load testimonials:", error);
        // Keep the fallback testimonials visible if the API is unavailable.
      }
    }

    loadTestimonials();

    return () => {
      cancelled = true;
    };
  }, []);

  const total = testimonials.length;
  const maxIndex = Math.max(0, total - perView);

  // The card in the middle of the visible group is the one in focus
  // (taller, in full size). With 1 or 2 cards in view it is the first.
  const focusIndex = Math.min(
    total - 1,
    active + Math.floor((perView - 1) / 2),
  );

  const getStep = React.useCallback(() => {
    const track = trackRef.current;

    if (!track || track.children.length < 2) return 0;

    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;

    return second.offsetLeft - first.offsetLeft;
  }, []);

  // Reduced motion preference
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  // Slides visible at once. ResizeObserver reacts to the component's own
  // width (not just the window), so it also works inside Framer / embeds.
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const step = getStep();
      if (!step) return;

      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;

      setPerView(
        Math.max(1, Math.round((track.clientWidth + gap) / step)),
      );
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(track);

    return () => observer.disconnect();
  }, [getStep, total]);

  // Keep active index synchronized with scrolling
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);

      raf = requestAnimationFrame(() => {
        const step = getStep();
        if (!step) return;

        const index = Math.round(track.scrollLeft / step);
        setActive(Math.min(Math.max(0, index), maxIndex));
      });
    };

    track.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
    };
  }, [getStep, maxIndex]);

  const goTo = React.useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;

      const next = Math.min(Math.max(0, index), maxIndex);

      track.scrollTo({
        left: next * getStep(),
        behavior: reduced ? "auto" : "smooth",
      });

      setActive(next);
    },
    [getStep, maxIndex, reduced],
  );

  // Autoplay
  const autoplay = !hold && !reduced && total > perView;

  React.useEffect(() => {
    if (!autoplay) return;

    const id = window.setTimeout(() => {
      goTo(active >= maxIndex ? 0 : active + 1);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(id);
  }, [autoplay, active, maxIndex, goTo]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  const pad = (number: number) => String(number).padStart(2, "0");

  return (
    <main className="reviews-page">
      <style>{`
        /* =====================================================
           REVIEWS: solid minimal background, BeOnline turquoise
           Change the two colors below to restyle the background:
           --rv-bg    the solid page color
           --rv-shape the flat abstract shapes
           ===================================================== */

        .reviews-page {
          --rv-bg: #eef8fa;
          --rv-shape: #dff1f4;

          --rv-ink: #092d50;
          --rv-text: #3f5668;
          --rv-muted: #5d7686;
          --rv-teal: #159eae;
          --rv-teal-deep: #0e7f8c;
          --rv-aqua: #35c7cf;
          --rv-soft: #7cc6d3;
          --rv-mist: #f3fbfc;
          --rv-line: rgba(21, 158, 174, 0.22);
          --rv-gap: 24px;
          --rv-ease: cubic-bezier(0.22, 1, 0.36, 1);

          position: relative;
          isolation: isolate;
          overflow: clip;
          width: 100%;
          max-width: 100%;
          height: auto;
          min-height: 0;
          box-sizing: border-box;
          color: var(--rv-ink);
          font-family: Inter, Arial, sans-serif;
          background: var(--rv-bg);
          /* Lets the layout respond to THIS component's width,
             not the browser window (fixes Framer / embedded previews). */
          container-type: inline-size;
          container-name: reviews;
        }

        .reviews-page *,
        .reviews-page *::before,
        .reviews-page *::after {
          box-sizing: border-box;
        }

        /* Abstract shape 1: large flat circle, top right */
        .reviews-page::before {
          content: "";
          position: absolute;
          z-index: -1;
          top: -240px;
          right: -170px;
          width: 560px;
          height: 560px;
          border-radius: 50%;
          background: var(--rv-shape);
          pointer-events: none;
        }

        /* Abstract shape 2: flat circle, bottom left */
        .reviews-page::after {
          content: "";
          position: absolute;
          z-index: -1;
          bottom: -200px;
          left: -140px;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background: var(--rv-shape);
          pointer-events: none;
        }

        /* Abstract shape 3: thin ring with one small dot, top right */
        .reviews-orbit {
          position: absolute;
          z-index: -1;
          top: -110px;
          right: 40px;
          width: 340px;
          height: 340px;
          border: 1.5px solid rgba(21, 158, 174, 0.3);
          border-radius: 50%;
          pointer-events: none;
        }

        .reviews-orbit::after {
          content: "";
          position: absolute;
          left: 14%;
          bottom: 11%;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: var(--rv-teal);
        }

        @keyframes revFadeUp {
          from { opacity: 0; transform: translate3d(0, 22px, 0); }
        }

        @keyframes revProgress {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }

        @keyframes revRule {
          from { transform: scaleX(0); }
        }

        /* ===== Layout ===== */
        .reviews-inner {
          position: relative;
          z-index: 1;
          width: min(1160px, calc(100% - 64px));
          margin: 0 auto;
          padding: clamp(64px, 9vw, 104px) 0 clamp(64px, 9vw, 104px);
        }

        /* ===== Centered heading ===== */
        .reviews-head {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 64px);
        }

        .reviews-kicker {
          margin: 0;
          color: var(--rv-teal-deep);
          font-size: clamp(20px, 3vw, 28px);
          line-height: 1.2;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          animation: revFadeUp 0.9s var(--rv-ease) 0.1s backwards;
        }

        .reviews-kicker-rule {
          display: block;
          width: min(220px, 50%);
          height: 3px;
          margin: 16px 0 22px;
          border-radius: 2px;
          background: var(--rv-teal);
          transform-origin: center;
          animation: revRule 1.2s var(--rv-ease) 0.3s backwards;
        }

        .reviews-title {
          max-width: 820px;
          margin: 0;
          color: var(--rv-ink);
          font-size: clamp(32px, 5.6vw, 56px);
          line-height: 1.08;
          font-weight: 800;
          letter-spacing: -0.025em;
          overflow-wrap: break-word;
          animation: revFadeUp 1s var(--rv-ease) 0.25s backwards;
        }

        .reviews-title em {
          font-style: normal;
          color: var(--rv-teal);
        }

        .reviews-intro {
          max-width: 620px;
          margin: 20px 0 0;
          color: var(--rv-text);
          font-size: clamp(16px, 2.4vw, 18px);
          line-height: 1.7;
          animation: revFadeUp 1s var(--rv-ease) 0.45s backwards;
        }

        /* ===== Slider (arrows sit at the left and right edges) ===== */
        .reviews-slider {
          position: relative;
          min-width: 0;
          padding: 0 76px;
          animation: revFadeUp 1s var(--rv-ease) 0.6s backwards;
        }

        .reviews-track {
          display: flex;
          align-items: stretch;
          gap: var(--rv-gap);
          overflow-x: auto;
          padding: 14px 4px 34px;
          scroll-padding-inline: 4px;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          -ms-overflow-style: none;
          overscroll-behavior-x: contain;
          -webkit-overflow-scrolling: touch;
          outline: none;
        }

        .reviews-track::-webkit-scrollbar { display: none; }

        .reviews-track:focus-visible {
          outline: 2px solid var(--rv-teal);
          outline-offset: 6px;
          border-radius: 8px;
        }

        /* ===== Testimonial card: white top, turquoise panel,
                company logo straddling the two ===== */
        .review-item {
          position: relative;
          flex: 0 0 calc((100% - 2 * var(--rv-gap)) / 3);
          scroll-snap-align: start;
          min-width: 0;
          min-height: 410px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border: 1px solid var(--rv-line);
          border-radius: 14px;
          background: #ffffff;
          box-shadow: 0 18px 40px -26px rgba(14, 127, 140, 0.45);
          transform-origin: 50% 100%;
          animation: revFadeUp 0.9s var(--rv-ease) calc(0.7s + var(--i, 0) * 0.09s) backwards;
          transition:
            transform 0.6s var(--rv-ease),
            translate 0.45s var(--rv-ease),
            box-shadow 0.45s ease,
            border-color 0.35s ease;
        }

        /* With three cards in view the middle one is full size and the
           side cards step back, so the middle one reads as taller. */
        .reviews-slider[data-multi="true"] .review-item:not(.is-focus) {
          transform: scale(0.93);
        }

        .review-item.is-focus {
          border-color: rgba(53, 199, 207, 0.55);
          box-shadow: 0 30px 56px -28px rgba(14, 127, 140, 0.65);
        }

        .review-top {
          position: relative;
          flex: none;
          height: 88px;
          background: #ffffff;
        }

        .review-avatar {
          position: absolute;
          z-index: 2;
          left: 50%;
          bottom: -48px;
          width: 96px;
          height: 96px;
          margin-left: -48px;
          display: grid;
          place-items: center;
          overflow: hidden;
          border: 5px solid #ffffff;
          border-radius: 50%;
          background: #ffffff;
          box-shadow:
            0 0 0 1.5px rgba(14, 127, 140, 0.55),
            0 14px 26px -12px rgba(11, 106, 118, 0.7);
          transition: transform 0.5s var(--rv-ease);
        }

        .review-logo {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 8px;
          background: #ffffff;
        }

        .review-initials {
          display: grid;
          place-items: center;
          width: 100%;
          height: 100%;
          background: #e3f4f6;
          color: var(--rv-teal-deep);
          font-size: 28px;
          font-weight: 800;
          letter-spacing: 0.02em;
        }

        .review-panel {
          position: relative;
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 72px 28px 40px;
          border-radius: 30px 30px 0 0;
          color: #ffffff;
          background: #0d7886;
        }

        /* small white tab at the bottom edge */
        .review-panel::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 84px;
          height: 7px;
          transform: translateX(-50%);
          border-radius: 4px 4px 0 0;
          background: #ffffff;
        }

        .review-qopen,
        .review-qclose {
          display: block;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 58px;
          font-weight: 700;
          line-height: 0.6;
          color: #a8eef2;
          user-select: none;
        }

        .review-qopen { height: 30px; }

        .review-qclose {
          height: 26px;
          margin-top: 10px;
          text-align: right;
        }

        .review-copy {
          flex: 1;
          margin: 0;
          padding-left: 2px;
          font-size: 15px;
          font-weight: 600;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .review-foot {
          margin-top: 12px;
          text-align: center;
        }

        .review-company-name {
          margin: 0;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.08em;
          line-height: 1.4;
          text-transform: uppercase;
        }

        .review-sector {
          margin: 6px 0 0;
          color: rgba(255, 255, 255, 0.86);
          font-size: 11.5px;
          font-weight: 600;
          letter-spacing: 0.12em;
          line-height: 1.4;
          text-transform: uppercase;
        }

        .review-person {
          margin: 8px 0 0;
          color: rgba(255, 255, 255, 0.9);
          font-size: 12.5px;
          font-weight: 500;
          line-height: 1.5;
        }

        @media (hover: hover) {
          .review-item:hover {
            translate: 0 -6px;
            border-color: rgba(53, 199, 207, 0.7);
            box-shadow: 0 34px 60px -28px rgba(14, 127, 140, 0.7);
          }

          .review-item:hover .review-avatar { transform: scale(1.06); }
        }

        /* ===== Controls ===== */
        .reviews-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 28px;
          margin-top: 2px;
        }

        .reviews-left {
          display: flex;
          align-items: center;
          gap: 24px;
          min-width: 0;
        }

        .reviews-count {
          margin: 0;
          color: var(--rv-muted);
          font-size: 14px;
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        .reviews-count b {
          color: var(--rv-teal-deep);
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }

        .reviews-dots {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
        }

        .reviews-dot {
          border: 0;
          background: transparent;
          padding: 14px 4px;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
        }

        .reviews-dot i {
          position: relative;
          display: block;
          width: 26px;
          height: 3px;
          overflow: hidden;
          border-radius: 2px;
          background: rgba(21, 158, 174, 0.25);
          transition: width 0.35s var(--rv-ease), background-color 0.25s ease;
        }

        /* fill that doubles as the autoplay timer */
        .reviews-dot i::after {
          content: "";
          position: absolute;
          inset: 0;
          background: var(--rv-teal);
          transform: scaleX(0);
          transform-origin: left;
        }

        .reviews-dot:hover i { background: rgba(21, 158, 174, 0.45); }

        .reviews-dot[aria-current="true"] i { width: 46px; }
        .reviews-dot[aria-current="true"] i::after { transform: scaleX(1); }

        .reviews-dot[data-run="true"] i::after {
          animation: revProgress var(--rev-ms, 6000ms) linear both;
        }

        .reviews-dot:focus-visible,
        .reviews-btn:focus-visible,
        .reviews-contact a:focus-visible {
          outline: 2px solid var(--rv-teal);
          outline-offset: 3px;
          border-radius: 8px;
        }

        /* Round arrows pinned to the left and right edges of the slider */
        .reviews-buttons {
          position: absolute;
          left: 0;
          right: 0;
          top: calc(50% - 36px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .reviews-btn {
          width: 52px;
          height: 52px;
          display: inline-grid;
          place-items: center;
          border: 0;
          border-radius: 50%;
          background: var(--rv-teal-deep);
          color: #fff;
          cursor: pointer;
          pointer-events: auto;
          box-shadow: 0 12px 24px -12px rgba(14, 127, 140, 0.75);
          -webkit-tap-highlight-color: transparent;
          transition:
            transform 0.3s var(--rv-ease),
            box-shadow 0.3s ease,
            opacity 0.25s ease;
        }

        .reviews-btn:active:not(:disabled) { transform: scale(0.94); }

        @media (hover: hover) {
          .reviews-btn:hover:not(:disabled) {
            transform: translateY(-2px) scale(1.05);
            box-shadow: 0 18px 30px -12px rgba(14, 127, 140, 0.85);
          }
        }

        .reviews-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
          box-shadow: none;
        }

        /* ===== Contact banner ===== */
        .reviews-contact {
          position: relative;
          isolation: isolate;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          margin-top: 64px;
          padding: 40px 44px;
          overflow: hidden;
          border-radius: 22px;
          color: #fff;
          background: var(--rv-teal-deep);
          box-shadow: 0 28px 54px -30px rgba(14, 127, 140, 0.8);
        }

        /* one flat circle on the right, matching the page shapes */
        .reviews-contact::before {
          content: "";
          position: absolute;
          z-index: -1;
          top: 50%;
          right: -110px;
          width: 380px;
          height: 380px;
          transform: translateY(-50%);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
        }

        .reviews-contact p {
          max-width: 520px;
          margin: 0;
          color: #fff;
          font-size: clamp(19px, 2.6vw, 24px);
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.01em;
        }

        .reviews-contact a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 16px 26px;
          border-radius: 999px;
          background: #fff;
          color: var(--rv-teal-deep);
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          transition: transform 0.3s var(--rv-ease), box-shadow 0.3s ease;
        }

        .reviews-contact a span {
          display: inline-block;
          transition: transform 0.3s var(--rv-ease);
        }

        @media (hover: hover) {
          .reviews-contact a:hover {
            transform: translateY(-2px);
            box-shadow: 0 14px 28px -12px rgba(3, 40, 48, 0.55);
          }

          .reviews-contact a:hover span { transform: translateX(4px); }
        }

        /* scroll reveal for the banner */
        .reviews-reveal {
          transition: opacity 0.9s var(--rv-ease), transform 0.9s var(--rv-ease);
        }

        .reviews-reveal[data-state="armed"] {
          opacity: 0;
          transform: translate3d(0, 28px, 0);
        }

        .reviews-reveal[data-state="shown"] {
          opacity: 1;
          transform: none;
        }

        /* ===== Smaller containers: two cards per slide ===== */
        @container reviews (max-width: 1020px) {
          .review-item {
            flex-basis: calc((100% - var(--rv-gap)) / 2);
          }

          .reviews-slider { padding: 0 64px; }
        }

        /* ===== Tablet / phone: one card per slide ===== */
        @container reviews (max-width: 760px) {
          .reviews-page { --rv-gap: 14px; }

          .reviews-page::before {
            top: -200px;
            right: -180px;
            width: 380px;
            height: 380px;
          }

          .reviews-page::after {
            bottom: -150px;
            left: -120px;
            width: 280px;
            height: 280px;
          }

          .reviews-orbit {
            top: -70px;
            right: 10px;
            width: 220px;
            height: 220px;
          }

          .reviews-inner {
            width: calc(100% - 40px);
            padding: 60px 0 64px;
          }

          .reviews-head { margin-bottom: 36px; }

          .reviews-slider { padding: 0; }

          .review-item {
            flex-basis: 100%;
            min-height: 0;
          }

          .review-panel { padding: 70px 22px 38px; }

          .review-copy { font-size: 15px; }

          .reviews-dots { display: none; }

          /* arrows move into the controls row under the card */
          .reviews-controls { justify-content: space-between; }

          .reviews-buttons {
            position: static;
            transform: none;
            gap: 10px;
            pointer-events: auto;
          }

          .reviews-btn { width: 48px; height: 48px; }

          .reviews-contact {
            align-items: stretch;
            flex-direction: column;
            gap: 22px;
            margin-top: 44px;
            padding: 30px 24px;
          }

          .reviews-contact::before {
            right: -170px;
            top: auto;
            bottom: -190px;
            transform: none;
          }

          .reviews-contact a {
            width: 100%;
            white-space: normal;
          }
        }

        /* ===== Small phones ===== */
        @container reviews (max-width: 420px) {
          .reviews-inner {
            width: calc(100% - 32px);
            padding: 48px 0 52px;
          }

          .reviews-kicker { letter-spacing: 0.1em; }

          .review-top { height: 78px; }

          .review-avatar {
            bottom: -42px;
            width: 84px;
            height: 84px;
            margin-left: -42px;
          }

          .review-panel { padding: 62px 18px 36px; }

          .review-initials { font-size: 24px; }
        }

        /* ===== Reduced motion ===== */
        @media (prefers-reduced-motion: reduce) {
          .reviews-kicker,
          .reviews-kicker-rule,
          .reviews-title,
          .reviews-intro,
          .reviews-slider,
          .review-item,
          .reviews-dot[data-run="true"] i::after {
            animation: none;
          }

          .reviews-reveal,
          .reviews-reveal[data-state] {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .review-item,
          .review-avatar,
          .reviews-btn,
          .reviews-dot i,
          .reviews-contact a,
          .reviews-contact a span {
            transition: none;
          }

          .review-item:hover { translate: none; }

          .reviews-track { scroll-behavior: auto; }
        }
      `}</style>

      <div className="reviews-orbit" aria-hidden="true" />

      <div className="reviews-inner">
        <header className="reviews-head">
          <p className="reviews-kicker">See what our Customers say about us</p>
          <span className="reviews-kicker-rule" aria-hidden="true" />

    
        </header>

        <section
          className="reviews-slider"
          data-multi={perView >= 3 ? "true" : "false"}
          style={{ "--rev-ms": `${AUTOPLAY_MS}ms` } as React.CSSProperties}
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div
            ref={trackRef}
            className="reviews-track"
            tabIndex={0}
            onKeyDown={onKeyDown}
            aria-live={autoplay ? "off" : "polite"}
          >
            {testimonials.map((item, index) => {
              const key = String(item.id ?? item.organization);
              const logo = item.company_logo_url || item.logo_url;
              const showLogo = Boolean(logo) && !failedLogos[key];
              const person = [item.reviewer_name, item.reviewer_position]
                .filter(Boolean)
                .join(" · ");

              return (
                <article
                  className={`review-item${index === focusIndex ? " is-focus" : ""}`}
                  key={key}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}`}
                  style={
                    { "--i": Math.min(index, 5) } as React.CSSProperties
                  }
                >
                  <div className="review-top">
                    <div className="review-avatar">
                      {showLogo ? (
                        <img
                          className="review-logo"
                          src={logo as string}
                          alt={`${item.organization} logo`}
                          loading="lazy"
                          onError={() =>
                            setFailedLogos((prev) => ({
                              ...prev,
                              [key]: true,
                            }))
                          }
                        />
                      ) : (
                        <span className="review-initials" aria-hidden="true">
                          {getInitials(item.organization)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="review-panel">
                    <span className="review-qopen" aria-hidden="true">
                      “
                    </span>

                    <p className="review-copy">{item.text}</p>

                    <span className="review-qclose" aria-hidden="true">
                      ”
                    </span>

                    <div className="review-foot">
                      <p className="review-company-name">
                        {item.organization}
                      </p>

                      {item.sector && (
                        <p className="review-sector">{item.sector}</p>
                      )}

                      {person && <p className="review-person">{person}</p>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="reviews-controls">
            <div className="reviews-left">
              <p className="reviews-count" aria-hidden="true">
                <b>{pad(active + 1)}</b> <span>/ {pad(maxIndex + 1)}</span>
              </p>

              <div className="reviews-dots">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className="reviews-dot"
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={index === active ? "true" : undefined}
                    data-run={
                      autoplay && index === active ? "true" : undefined
                    }
                    onClick={() => goTo(index)}
                  >
                    <i />
                  </button>
                ))}
              </div>
            </div>

            <div className="reviews-buttons">
              <button
                type="button"
                className="reviews-btn"
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                aria-label="Previous testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M12.5 4.5 7 10l5.5 5.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                className="reviews-btn"
                onClick={() => goTo(active + 1)}
                disabled={active >= maxIndex}
                aria-label="Next testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M7.5 4.5 13 10l-5.5 5.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <div
          ref={contactRef}
          className="reviews-contact reviews-reveal"
          data-state={contactState}
        >
          <p>Need a reliable technology partner for your next project?</p>

          <a href={contactLink || "/contact"}>
            Talk to an Engineer <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </main>
  );
}

addPropertyControls(ReviewsPage, {
  contactLink: {
    type: ControlType.Link,
    title: "Contact link",
  },
});
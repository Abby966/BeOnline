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

export default function ReviewsPage({ contactLink }: Props) {
  const trackRef = React.useRef<HTMLDivElement>(null);

  const [testimonials, setTestimonials] =
    React.useState<Testimonial[]>(fallbackTestimonials);

  const [active, setActive] = React.useState(0);
  const [perView, setPerView] = React.useState(2);
  const [hold, setHold] = React.useState(false);
  const [reduced, setReduced] = React.useState(false);

  // Fetch testimonials from Laravel
  React.useEffect(() => {
    let cancelled = false;

    async function loadTestimonials() {
      try {
        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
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
              item.is_published !== false &&
              item.is_published !== 0,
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
        // Keep the existing testimonials visible if the API is unavailable.
      }
    }

    loadTestimonials();

    return () => {
      cancelled = true;
    };
  }, []);

  const total = testimonials.length;
  const maxIndex = Math.max(0, total - perView);

  const getStep = React.useCallback(() => {
    const track = trackRef.current;

    if (!track || track.children.length < 2) return 0;

    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;

    return second.offsetLeft - first.offsetLeft;
  }, []);

  // Reduced motion preference
  React.useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const update = () => setReduced(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  // Slides visible at once
  React.useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const step = getStep();

      if (!track || !step) return;

      const gap =
        parseFloat(getComputedStyle(track).columnGap) || 0;

      setPerView(
        Math.max(
          1,
          Math.round((track.clientWidth + gap) / step),
        ),
      );
    };

    measure();

    window.addEventListener("resize", measure);

    return () => window.removeEventListener("resize", measure);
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

        setActive(
          Math.min(Math.max(0, index), maxIndex),
        );
      });
    };

    track.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("scroll", onScroll);
    };
  }, [getStep, maxIndex]);

  const goTo = React.useCallback(
    (index: number) => {
      const track = trackRef.current;

      if (!track) return;

      const next = Math.min(
        Math.max(0, index),
        maxIndex,
      );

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

  const pad = (number: number) =>
    String(number).padStart(2, "0");

  return (
    <main className="reviews-page">
      <style>{`
        /* ===== Animated colorful background (inside this component) ===== */
        .reviews-page {
          position: relative;
          isolation: isolate;
          overflow: clip;
          background: linear-gradient(120deg, #e3f2ff, #f1ebff, #e0fbf3, #fff1df, #e3f2ff);
          background-size: 400% 400%;
          animation: revBgShift 20s ease-in-out infinite;
          color: #102e4a;
          width: 100%;
          box-sizing: border-box;
          font-family: Inter, Arial, sans-serif;
        }

        /* Floating color blobs */
        .reviews-page::before {
          content: "";
          position: absolute;
          inset: -20%;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(32% 30% at 15% 20%, rgba(58,160,255,.45), transparent 70%),
            radial-gradient(30% 28% at 85% 15%, rgba(255,143,194,.40), transparent 70%),
            radial-gradient(34% 30% at 75% 80%, rgba(75,227,184,.42), transparent 70%),
            radial-gradient(30% 28% at 20% 85%, rgba(154,140,255,.40), transparent 70%),
            radial-gradient(24% 22% at 50% 50%, rgba(255,213,138,.40), transparent 70%);
          filter: blur(30px);
          animation: revBlobs 26s ease-in-out infinite alternate;
          will-change: transform;
        }

        /* Soft second layer drifting the opposite way */
        .reviews-page::after {
          content: "";
          position: absolute;
          inset: -20%;
          z-index: -1;
          pointer-events: none;
          background:
            radial-gradient(26% 24% at 70% 35%, rgba(8,118,201,.22), transparent 70%),
            radial-gradient(26% 24% at 30% 65%, rgba(19,154,167,.22), transparent 70%);
          filter: blur(40px);
          animation: revBlobsAlt 32s ease-in-out infinite alternate;
          will-change: transform;
        }

        @keyframes revBgShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes revBlobs {
          0%   { transform: translate3d(0,0,0) rotate(0deg) scale(1); }
          50%  { transform: translate3d(5%,-4%,0) rotate(60deg) scale(1.1); }
          100% { transform: translate3d(-4%,5%,0) rotate(140deg) scale(.96); }
        }

        @keyframes revBlobsAlt {
          0%   { transform: translate3d(0,0,0) rotate(0deg) scale(1.05); }
          100% { transform: translate3d(-6%,4%,0) rotate(-120deg) scale(.95); }
        }

        @keyframes revFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .reviews-inner {
          width: min(1160px, calc(100% - 64px));
          margin: 0 auto;
          padding: 88px 0 104px;
          box-sizing: border-box;
          animation: revFadeUp 800ms cubic-bezier(.22,1,.36,1) both;
        }

        .reviews-kicker {
          color: #118fa8;
          font-size: 13px;
          line-height: 1.4;
          font-weight: 700;
          text-transform: uppercase;
          margin: 0 0 18px;
        }

        .reviews-title {
          max-width: 760px;
          color: #092d50;
          font-size: 52px;
          line-height: 1.08;
          font-weight: 750;
          margin: 0;
        }

        .reviews-intro {
          max-width: 650px;
          margin: 20px 0 0;
          color: #3f5668;
          font-size: 18px;
          line-height: 1.65;
        }

        .reviews-rule {
          width: 100%;
          height: 1px;
          background: rgba(9,45,80,.14);
          margin: 48px 0 32px;
        }

        .reviews-slider {
          position: relative;
        }

        .reviews-track {
          display: flex;
          gap: 18px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          -ms-overflow-style: none;
          overscroll-behavior-x: contain;
          outline: none;
          padding: 6px 2px 14px;
        }

        .reviews-track::-webkit-scrollbar {
          display: none;
        }

        .reviews-track:focus-visible {
          outline: 2px solid #118fa8;
          outline-offset: 6px;
          border-radius: 6px;
        }

        .review-item {
          flex: 0 0 calc((100% - 18px) / 2);
          scroll-snap-align: start;
          min-width: 0;
          border: 1px solid rgba(255,255,255,.7);
          border-left: 3px solid #20a9bd;
          border-radius: 10px;
          padding: 25px 28px;
          box-sizing: border-box;
          background: rgba(255,255,255,.78);
          -webkit-backdrop-filter: blur(10px);
          backdrop-filter: blur(10px);
          box-shadow: 0 8px 24px rgba(9,45,80,.06);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 290px;
          transition: border-color 220ms ease, box-shadow 220ms ease, transform 220ms ease, background 220ms ease;
        }

        .review-item:hover {
          border-left-color: #20a9bd;
          background: rgba(255,255,255,.92);
          box-shadow: 0 18px 40px rgba(9,45,80,.12);
          transform: translateY(-4px);
        }

        .review-company {
          display: flex;
          align-items: center;
          gap: 13px;
          min-height: 54px;
          margin-bottom: 20px;
        }

        .review-logo {
          width: 54px;
          height: 54px;
          flex: 0 0 54px;
          object-fit: contain;
          padding: 5px;
          border: 1px solid #e6edef;
          border-radius: 6px;
          background: #fff;
        }

        .review-logo-fallback {
          display: grid;
          width: 54px;
          height: 54px;
          flex: 0 0 54px;
          place-items: center;
          border-radius: 6px;
          background: #eaf5f7;
          color: #118fa8;
          font-size: 17px;
          font-weight: 800;
        }

        .review-company-name {
          color: #092d50;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.4;
          margin: 0;
        }

        .review-sector {
          color: #637a89;
          font-size: 12px;
          line-height: 1.4;
          margin: 4px 0 0;
        }

        .review-mark {
          color: #20a9bd;
          font-size: 28px;
          line-height: 1;
          font-weight: 700;
          margin: 0 0 12px;
        }

        .review-copy {
          color: #284258;
          font-size: 16px;
          line-height: 1.7;
          margin: 0;
        }

        .review-meta {
          border-top: 1px solid rgba(9,45,80,.1);
          margin-top: 22px;
          padding-top: 15px;
        }

        .reviewer-name {
          color: #092d50;
          font-size: 13px;
          font-weight: 700;
          margin: 0;
        }

        .reviewer-position {
          color: #637a89;
          font-size: 12px;
          margin: 4px 0 0;
        }

        .reviews-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 26px;
        }

        .reviews-left {
          display: flex;
          align-items: center;
          gap: 22px;
          min-width: 0;
        }

        .reviews-count {
          color: #092d50;
          font-size: 14px;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          margin: 0;
          white-space: nowrap;
        }

        .reviews-count span {
          color: #637a89;
          font-weight: 600;
        }

        .reviews-dots {
          display: flex;
          align-items: center;
        }

        .reviews-dot {
          border: 0;
          background: transparent;
          padding: 14px 4px;
          cursor: pointer;
        }

        .reviews-dot i {
          display: block;
          width: 26px;
          height: 3px;
          border-radius: 2px;
          background: rgba(9,45,80,.18);
          transition: background 220ms ease, width 220ms ease;
        }

        .reviews-dot:hover i {
          background: #a9d6de;
        }

        .reviews-dot[aria-current="true"] i {
          background: #20a9bd;
          width: 40px;
        }

        .reviews-buttons {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .reviews-btn {
          width: 46px;
          height: 46px;
          display: inline-grid;
          place-items: center;
          border: 1px solid rgba(9,45,80,.14);
          border-radius: 8px;
          background: rgba(255,255,255,.85);
          color: #092d50;
          cursor: pointer;
          transition: background 180ms ease, color 180ms ease, transform 180ms ease;
        }

        .reviews-btn:hover:not(:disabled) {
          background: #0a3455;
          border-color: #0a3455;
          color: #fff;
          transform: translateY(-2px);
        }

        .reviews-btn:disabled {
          opacity: .35;
          cursor: not-allowed;
        }

        .reviews-contact {
          margin-top: 54px;
          padding-top: 26px;
          border-top: 1px solid rgba(9,45,80,.14);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .reviews-contact p {
          color: #3f5668;
          font-size: 17px;
          line-height: 1.5;
          margin: 0;
        }

        .reviews-contact a {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #fff;
          background: #0a3455;
          text-decoration: none;
          font-size: 15px;
          font-weight: 700;
          padding: 16px 20px;
          border-radius: 8px;
          white-space: nowrap;
          transition: background 200ms ease, transform 200ms ease, box-shadow 200ms ease;
        }

        .reviews-contact a:hover {
          background: #087f9b;
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(8,127,155,.28);
        }

        @media (max-width: 700px) {
          .reviews-inner {
            width: calc(100% - 40px);
            padding: 58px 0 70px;
          }

          .reviews-title {
            font-size: 38px;
            line-height: 1.12;
          }

          .reviews-intro {
            font-size: 16px;
            margin-top: 16px;
          }

          .reviews-rule {
            margin: 32px 0 22px;
          }

          .review-item {
            flex-basis: 100%;
            min-height: 0;
            padding: 23px 22px;
          }

          .review-item:hover {
            transform: none;
          }

          .review-copy {
            font-size: 15px;
          }

          .reviews-dots {
            display: none;
          }

          .reviews-contact {
            align-items: flex-start;
            flex-direction: column;
            margin-top: 36px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .reviews-page,
          .reviews-page::before,
          .reviews-page::after,
          .reviews-inner {
            animation: none;
          }

          .reviews-contact a,
          .review-item,
          .reviews-btn,
          .reviews-dot i {
            transition: none;
          }

          .reviews-track {
            scroll-behavior: auto;
          }
        }
      `}</style>

      <div className="reviews-inner">
        <p className="reviews-kicker">Client perspectives</p>

        <h1 className="reviews-title">
          Trusted in the work that matters.
        </h1>

        <p className="reviews-intro">
          client genuine testimonials.
        </p>

        <div className="reviews-rule" />

        <section
          className="reviews-slider"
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
              const logo =
                item.company_logo_url || item.logo_url;

              return (
                <article
                  className="review-item"
                  key={item.id ?? item.organization}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${total}`}
                >
                  <div>
                    <div className="review-company">
                      {logo ? (
                        <img
                          className="review-logo"
                          src={logo}
                          alt={`${item.organization} logo`}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div
                          className="review-logo-fallback"
                          aria-hidden="true"
                        >
                          {getInitials(item.organization)}
                        </div>
                      )}

                      <div>
                        <p className="review-company-name">
                          {item.organization}
                        </p>

                        {item.sector && (
                          <p className="review-sector">
                            {item.sector}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="review-mark" aria-hidden="true">
                      “
                    </p>

                    <p className="review-copy">
                      {item.text}
                    </p>
                  </div>

                  {(item.reviewer_name || item.reviewer_position) && (
                    <div className="review-meta">
                      {item.reviewer_name && (
                        <p className="reviewer-name">
                          {item.reviewer_name}
                        </p>
                      )}

                      {item.reviewer_position && (
                        <p className="reviewer-position">
                          {item.reviewer_position}
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="reviews-controls">
            <div className="reviews-left">
              <p className="reviews-count" aria-hidden="true">
                {pad(active + 1)}{" "}
                <span>/ {pad(maxIndex + 1)}</span>
              </p>

              <div className="reviews-dots">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className="reviews-dot"
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={index === active ? "true" : undefined}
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
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M15 9H3M3 9l5-5M3 9l5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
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
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 9h12M15 9l-5-5M15 9l-5 5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <div className="reviews-contact">
          <p>
            Need a reliable technology partner for your next project?
          </p>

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
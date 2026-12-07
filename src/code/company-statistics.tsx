
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

interface StatItem {
  id: string;
  value: number;
  label: string;
  detail: string;
}

const STATS: StatItem[] = [
  {
    id: "projects",
    value: 100,
    label: "Completed Projects",
    detail: "Turning business needs into solutions",
  },
  {
    id: "experience",
    value: 15,
    label: "Years of Experience",
    detail: "Delivering dependable IT solutions",
  },
  {
    id: "partners",
    value: 30,
    label: "Technology Partners",
    detail: "Working with trusted technology providers",
  },
];

const COUNT_DURATION_MS = 1800;
const STAGGER_S = 0.08;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StatProps {
  stat: StatItem;
  index: number;
  inView: boolean;
  reduceMotion: boolean;
}

function Stat({ stat, index, inView, reduceMotion }: StatProps) {
  const [count, setCount] = useState(0);

  const show = inView || reduceMotion;
  const done = count === stat.value;

  // Left card enters from the left.
  // Middle card enters from the bottom.
  // Right card enters from the right.
const initialX =
  index === 0 ? "-100vw" : index === 2 ? "100vw" : 0;

const initialY = index === 1 ? "100vh" : 0;

  useEffect(() => {
    if (reduceMotion) {
      setCount(stat.value);
      return;
    }

    if (!inView) {
      setCount(0);
      return;
    }

    // Reset before every new entrance.
    setCount(0);

    let frame = 0;
    let startTime: number | null = null;

    const tick = (time: number) => {
      if (startTime === null) startTime = time;

      const progress = Math.min(
        (time - startTime) / COUNT_DURATION_MS,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.round(eased * stat.value));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    const timeoutId = window.setTimeout(() => {
      frame = requestAnimationFrame(tick);
    }, index * STAGGER_S * 1000);

    return () => {
      window.clearTimeout(timeoutId);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [inView, reduceMotion, stat.value, index]);

  return (
    <li className={`bo-stat bo-stat-${stat.id}`}>
      <motion.div
  className="bo-stat-card"
  initial={false}
  animate={
    show
      ? {
          opacity: 1,
          x: 0,
          y: 0,
        }
      : {
          opacity: 0,
          x: initialX,
          y: initialY,
        }
  }
  transition={{
    duration: reduceMotion ? 0 : 1.35,
    delay: reduceMotion ? 0 : index * 0.08,
    ease: [0.22, 1, 0.36, 1],
  }}
>
        <div className="bo-card-top">
          <span className="bo-card-line" />
          <span className="bo-card-dot" aria-hidden="true" />
        </div>

        <div className="bo-number" aria-hidden="true">
          <span className="bo-digits">
            <span className="bo-digits-ghost">{stat.value}</span>
            <span className="bo-digits-live">{count}</span>
          </span>

          <motion.span
            className="bo-plus"
            animate={
              done
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 5 }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              ease: EASE_OUT,
            }}
          >
            +
          </motion.span>
        </div>

        <p className="bo-label">
          <span className="bo-sr-only">{stat.value}+</span>
          {stat.label}
        </p>

        <p className="bo-detail">{stat.detail}</p>

        <div className="bo-card-bottom">
          <span />
        </div>
      </motion.div>
    </li>
  );
}

export default function CompanyStatistics() {
  const sectionRef = useRef<HTMLElement>(null);

  // Replays whenever the section leaves and re-enters the viewport.
  const inView = useInView(sectionRef, {
    once: false,
    amount: 0.2,
  });

  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      ref={sectionRef}
      className="bo-stats"
      aria-label="Company statistics"
    >
      <style>{`
        .bo-stats {
          width: 100%;
          position: relative;
          overflow: hidden;
          isolation: isolate;
          background: transparent;
          color: #FFFFFF;
          padding: 38px clamp(20px, 5vw, 64px);
          font-family: Inter, -apple-system,
            BlinkMacSystemFont, "Segoe UI", sans-serif;
          border: none;
          box-shadow: none;
          outline: none;
        }

        .bo-stats,
        .bo-stats * {
          box-sizing: border-box;
        }

        /* Force all statistics text to remain white. */
        .bo-stats .bo-number,
        .bo-stats .bo-number *,
        .bo-stats .bo-plus,
        .bo-stats .bo-label,
        .bo-stats .bo-detail {
          color: #FFFFFF !important;
          -webkit-text-fill-color: #FFFFFF !important;
        }

        .bo-list {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          padding: 0;
          list-style: none;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(16px, 2.5vw, 30px);
          align-items: stretch;
        }

        .bo-stat {
          min-width: 0;
          margin: 0;
          list-style: none;
        }

        .bo-stat-card {
          position: relative;
          height: 100%;
          min-height: 190px;
          padding: 18px 20px 16px;
          overflow: hidden;
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.045),
            rgba(255, 255, 255, 0.012)
          );
          border: 1px solid rgba(53, 199, 207, 0.22);
          border-radius: 12px 12px 3px 12px;
          box-shadow: 0 10px 32px rgba(0, 0, 0, 0.08);
          will-change: transform, opacity;
        }

        .bo-stat-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 20px;
          width: 42px;
          height: 2px;
          background: #35C7CF;
          transition: width 300ms ease;
        }

        .bo-stat-card:hover::before {
          width: calc(100% - 40px);
        }

        .bo-card-top {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 22px;
        }

        .bo-card-line {
          height: 1px;
          flex: 1;
          background: rgba(255, 255, 255, 0.12);
        }

        .bo-card-dot {
          width: 5px;
          height: 5px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #35C7CF;
          box-shadow: 0 0 10px rgba(53, 199, 207, 0.4);
        }

        .bo-number {
  display: flex;
  align-items: baseline;
  font-family: "Times New Roman", Times, serif;
  font-size: clamp(54px, 5vw, 72px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
  color: #FFFFFF;
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
}

        .bo-digits {
          display: inline-grid;
        }

        .bo-digits > span {
          grid-area: 1 / 1;
        }

        .bo-digits-ghost {
          visibility: hidden;
        }

        .bo-digits-live {
          justify-self: start;
        }

        .bo-plus {
  display: inline-block;
  margin-left: 0.06em;
  font-family: "Times New Roman", Times, serif;
  font-size: 0.65em;
  font-weight: 700;
  line-height: 1;
  color: #FFFFFF;
}

        .bo-label {
          margin: 13px 0 0;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.105em;
          text-transform: uppercase;
          line-height: 1.7;
          color: #FFFFFF;
        }

        .bo-detail {
          margin: 5px 0 0;
          max-width: 28ch;
          font-size: 12px;
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.68);
        }

        .bo-card-bottom {
          display: flex;
          justify-content: flex-end;
          margin-top: 13px;
        }

        .bo-card-bottom span {
          display: block;
          width: 24px;
          height: 2px;
          background: rgba(53, 199, 207, 0.5);
        }

        .bo-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          padding: 0;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }

        @media (max-width: 900px) {
          .bo-stats {
            padding: 32px 24px;
          }

          .bo-list {
            gap: 14px;
          }

          .bo-stat-card {
            padding: 16px 14px 14px;
            min-height: 180px;
          }

          .bo-number {
  font-size: clamp(48px, 5.5vw, 62px);
}
          .bo-card-top {
            margin-bottom: 18px;
          }

          .bo-label {
            font-size: 9px;
            letter-spacing: 0.07em;
          }

          .bo-detail {
            font-size: 11px;
          }
        }

        @media (max-width: 600px) {
          .bo-stats {
            padding: 22px 16px;
          }

          .bo-list {
            grid-template-columns: 1fr;
            gap: 12px;
            max-width: 100%;
          }

          .bo-stat-card {
            min-height: 0;
            padding: 18px 20px;
            border-radius: 10px;
          }

          .bo-card-top {
            margin-bottom: 12px;
          }

          .bo-number {
  font-size: 52px;
  line-height: 1;
}

          .bo-label {
            margin-top: 10px;
            font-size: 10px;
            letter-spacing: 0.09em;
            line-height: 1.5;
          }

          .bo-detail {
            font-size: 12px;
            line-height: 1.5;
            max-width: none;
          }

          .bo-card-bottom {
            margin-top: 10px;
          }
        }

        @media (hover: none) {
          .bo-stat-card::before {
            width: 42px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bo-stat-card,
          .bo-stat-card::before {
            transition: none !important;
          }
        }
      `}</style>

      <ul className="bo-list" role="list">
        {STATS.map((stat, index) => (
          <Stat
            key={stat.id}
            stat={stat}
            index={index}
            inView={inView}
            reduceMotion={reduceMotion}
          />
        ))}
      </ul>
    </section>
  );
}

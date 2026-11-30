
"use client";

import React from "react";

interface Props {
  style?: React.CSSProperties;
  className?: string;
  name?: any;
  layoutId?: string;
}

export default function WaveBackground({
  style,
  className,
}: Props) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        left: "50%",
        transform: "translateX(-50%)",
        width: "100vw",
        maxWidth: "100vw",
        height: "100%",
        minHeight: 400,
        boxSizing: "border-box",
        backgroundColor: "#06182C",
        overflow: "hidden",
        pointerEvents: "none",
        isolation: "isolate",
        ...style,
      }}
    >
      <style>{`
        @keyframes boWaveRoll1 {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes boWaveRoll2 {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @keyframes boWaveRoll3 {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes boWaveFloat {
          0%, 100% { transform: translateY(0) scaleY(1); }
          50% { transform: translateY(-12px) scaleY(1.05); }
        }

        .bo-wave-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
        }

        .bo-wave-track {
          display: block;
          width: 200%;
          max-width: none;
          height: 100%;
        }

        .bo-wave-track-1 {
          animation: boWaveRoll1 30s linear infinite;
        }

        .bo-wave-track-2 {
          animation: boWaveRoll2 23s linear infinite;
        }

        .bo-wave-track-3 {
          animation: boWaveRoll3 17s linear infinite;
        }

        .bo-wave-float {
          animation: boWaveFloat 10s ease-in-out infinite;
          transform-origin: center;
        }

        @media (max-width: 700px) {
          .bo-wave-track-1,
          .bo-wave-track-2,
          .bo-wave-track-3 {
            width: 260%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bo-wave-track-1,
          .bo-wave-track-2,
          .bo-wave-track-3,
          .bo-wave-float {
            animation: none !important;
          }
        }
      `}</style>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(21,158,174,0.12) 0%, rgba(6,24,44,0) 65%)",
        }}
      />

      <div className="bo-wave-layer">
        <svg
          className="bo-wave-track bo-wave-track-1"
          viewBox="0 0 2880 700"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 310 C240 130 480 490 720 310 S1200 130 1440 310 S1920 490 2160 310 S2640 130 2880 310 V700 H0 Z"
            fill="#159EAE"
            fillOpacity="0.15"
          />
          <path
            d="M0 390 C240 220 480 510 720 390 S1200 220 1440 390 S1920 510 2160 390 S2640 220 2880 390 V700 H0 Z"
            fill="#1265C8"
            fillOpacity="0.12"
          />
        </svg>
      </div>

      <div className="bo-wave-layer bo-wave-float">
        <svg
          className="bo-wave-track bo-wave-track-2"
          viewBox="0 0 2880 700"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 300 C240 440 480 120 720 300 S1200 440 1440 300 S1920 120 2160 300 S2640 440 2880 300 V700 H0 Z"
            fill="#159EAE"
            fillOpacity="0.18"
          />
          <path
            d="M0 300 C240 440 480 120 720 300 S1200 440 1440 300 S1920 120 2160 300 S2640 440 2880 300"
            stroke="#35C7CF"
            strokeWidth="2.5"
            strokeOpacity="0.48"
          />
        </svg>
      </div>

      <div className="bo-wave-layer">
        <svg
          className="bo-wave-track bo-wave-track-3"
          viewBox="0 0 2880 700"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 380 C300 520 420 250 720 380 S1140 520 1440 380 S1860 250 2160 380 S2580 520 2880 380"
            stroke="#35C7CF"
            strokeWidth="2"
            strokeOpacity="0.55"
          />
          <path
            d="M0 430 C300 320 420 530 720 430 S1140 320 1440 430 S1860 530 2160 430 S2580 320 2880 430"
            stroke="#159EAE"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
        </svg>
      </div>
    </div>
  );
}

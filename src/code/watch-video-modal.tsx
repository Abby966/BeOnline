"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { addPropertyControls, ControlType } from "@/deframer";

interface Props {
  videoSrc?: string;
  style?: CSSProperties;
}

export default function WatchVideoModal({ videoSrc, style }: Props) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    // Lock background scroll while the modal is open (restored on close)
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open]);

  const modal = (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2147483000,
        display: "grid",
        placeItems: "center",
        padding: 20,
        boxSizing: "border-box",
        background: "rgba(5,22,36,.76)",
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="bo-video-title"
        style={{
          width: "min(900px, 100%)",
          maxHeight: "90vh",
          overflow: "auto",
          background: "#FFFFFF",
          borderRadius: 18,
          padding: 20,
          boxSizing: "border-box",
          boxShadow: "0 24px 80px rgba(0,0,0,.3)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            marginBottom: 14,
          }}
        >
          <h2
            id="bo-video-title"
            style={{
              margin: 0,
              font: "600 clamp(20px, 2vw, 22px)/1.2 Inter, Arial, sans-serif",
              color: "#0B263C",
            }}
          >
            BeOnline ICT Solutions PLC
          </h2>

          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close video"
            style={{
              border: "1px solid #ffffff",
              borderRadius: 8,
              background: "#000000",
              color: "#ffffff",
              padding: "8px 12px",
              font: "600 14px Inter, Arial, sans-serif",
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>

        {videoSrc ? (
          <video
            src={videoSrc}
            controls
            playsInline
            preload="metadata"
            aria-label="BeOnline company introduction video"
            style={{
              display: "block",
              width: "100%",
              maxHeight: "65vh",
              aspectRatio: "16 / 9",
              background: "#071A2B",
              borderRadius: 12,
            }}
          />
        ) : (
          <div
            style={{
              minHeight: 300,
              display: "grid",
              placeItems: "center",
              padding: 28,
              textAlign: "center",
              color: "#526779",
            }}
          >
            Approved BeOnline introduction video to be added.
          </div>
        )}
      </section>
    </div>
  );

  return (
    <>
      {/* Minimal play icon */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Watch a Video"
        title="Watch a Video"
        style={{
          ...style,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          padding: "10px 12px",
          border: "none",
          background: "transparent",
          boxShadow: "none",
          color: "#FFFFFF",
          font: "600 15px Inter, Arial, sans-serif",
          cursor: "pointer",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10 7.5L17 12L10 16.5V7.5Z" fill="currentColor" />
        </svg>
        <span>Watch a Video</span>
      </button>

      {/* Rendered into <body> via a portal so no homepage stacking context,
          transform, or CSS rule can affect it */}
      {open && typeof document !== "undefined"
        ? createPortal(modal, document.body)
        : null}
    </>
  );
}

addPropertyControls(WatchVideoModal, {
  videoSrc: {
    type: ControlType.File,
    allowedFileTypes: ["mp4"],
    title: "Video source",
  },
});
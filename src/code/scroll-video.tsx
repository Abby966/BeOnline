"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

interface Props {
  src: string;
  poster?: string;
  style?: CSSProperties;
  className?: string;
}

/** Plays with sound from the start when scrolled into view; stops when it leaves.
 *  One tap/click on the video toggles real fullscreen. */
export default function ScrollVideo({ src, poster, style, className }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof IntersectionObserver === "undefined") return;

    let inView = false;

    const tryPlay = async () => {
      video.muted = false;
      try {
        await video.play();
      } catch {
        // Browser blocked sound: play muted until the visitor interacts
        video.muted = true;
        video.play().catch(() => {});
      }
    };

    const stop = () => {
      video.pause();
      video.currentTime = 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          inView = true;
          video.currentTime = 0;
          tryPlay();
        } else {
          inView = false;
          stop();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);

    // First click/tap/key turns the sound on if it was blocked
    const unlock = () => {
      if (inView && video.muted) {
        video.muted = false;
        if (video.paused) video.play().catch(() => {});
      }
    };
    const events = ["pointerdown", "keydown", "touchend"] as const;
    events.forEach((e) => window.addEventListener(e, unlock, { passive: true }));

    // Stop if the visitor switches tabs
    const onVisibility = () => {
      if (document.hidden) video.pause();
      else if (inView) video.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      events.forEach((e) => window.removeEventListener(e, unlock));
      document.removeEventListener("visibilitychange", onVisibility);
      video.pause();
    };
  }, []);

  const toggleFullscreen = () => {
    const video = videoRef.current as any;
    if (!video) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (video.webkitRequestFullscreen) {
      video.webkitRequestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      // iPhone Safari: opens its own fullscreen player
      video.webkitEnterFullscreen();
    }
  };

  return (
    <video
      ref={videoRef}
      className={className}
      src={src}
      poster={poster}
      playsInline
      preload="auto"
      disablePictureInPicture
      controlsList="nodownload noplaybackrate noremoteplayback"
      tabIndex={-1}
      onClick={toggleFullscreen}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        pointerEvents: "auto",
        cursor: "pointer",
        ...style,
      }}
    />
  );
}
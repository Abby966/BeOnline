"use client";

import * as React from "react";
import { addPropertyControls, ControlType } from "@/deframer";

interface Props {
  heading?: string;
  description?: string;
  galleryHeading?: string;
  galleryDescription?: string;
  certificate?: string;
  certificateFit?: "contain" | "cover";
  certificateHeight?: number;
  heroImage?: string;
  logo?: string;
  bgColor?: string;
  accent?: string;
  accent2?: string;
  style?: React.CSSProperties;
}

interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  category?: string | null;
  excerpt?: string | null;
  content: string;
  image_path?: string | null;
  image_url?: string | null;
  status: "draft" | "published";
  is_featured: boolean;
  published_at?: string | null;
}

interface GalleryImage {
  id: number;
  title?: string | null;
  image_path?: string | null;
  image_url?: string | null;
  caption?: string | null;
  category?: string | null;
  alt_text?: string | null;
  status?: string;
  display_order?: number;
  published_at?: string | null;
}

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://api.beonlineict.com/api"
).replace(/\/$/, "");

const API_ORIGIN = new URL(API_BASE).origin;

const NEWS_ENDPOINT = `${API_BASE}/news`;
const GALLERY_ENDPOINT = `${API_BASE}/gallery`;

// Hero photo: /public/images/man-image.(png|jpg|jpeg|webp) — first one that loads wins.
// If you know the exact file name, put it here, e.g. "/images/man-image.png"
const HERO_IMAGE_PATH = "";

const HERO_IMAGE_CANDIDATES = HERO_IMAGE_PATH
  ? [HERO_IMAGE_PATH]
  : [
      "/images/man-image.png",
      "/images/man-image.jpg",
      "/images/man-image.jpeg",
      "/images/man-image.webp",
      "/images/man-image.avif",
      "/images/man-image.PNG",
      "/images/man-image.JPG",
      "/images/man-image.JPEG",
    ];

function resolveImageUrl(
  imageUrl?: string | null,
  imagePath?: string | null
): string | null {
  for (const candidate of [imageUrl, imagePath]) {
    const value = candidate?.trim();

    if (!value) continue;

    if (/^https?:\/\//i.test(value)) {
      return value;
    }

    try {
      return new URL(
        value.replace(/^\/+/, "").startsWith("storage/")
          ? `/${value.replace(/^\/+/, "")}`
          : value,
        API_ORIGIN
      ).toString();
    } catch {
      continue;
    }
  }

  return null;
}

function getArticleImage(article: NewsArticle) {
  return resolveImageUrl(article.image_url, article.image_path);
}

function getGalleryImage(image: GalleryImage) {
  return resolveImageUrl(image.image_url, image.image_path);
}

function formatDate(date?: string | null) {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toLocaleDateString("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function unwrapResponse(result: any): any[] {
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.data)) return result.data;
  return [];
}

/* Deterministic glow particles (no Math.random → no hydration mismatch) */
const PARTICLES = Array.from({ length: 30 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 97.13 + n * 31.7) * 10000;
    return x - Math.floor(x);
  };
  const round = (v: number) => Number(v.toFixed(2));
  return {
    left: `${round(r(1) * 100)}%`,
    top: `${round(35 + r(2) * 65)}%`,
    size: round(3 + r(3) * 6),
    dur: round(9 + r(4) * 11),
    delay: round(-r(5) * 16),
    dx: Math.round((r(6) - 0.5) * 120),
    gold: r(7) > 0.78,
  };
});

const styles = `
  .bo-news, .bo-news * { box-sizing: border-box; }

  .bo-news {
    /* Palette is driven by the Framer controls (bgColor / accent / accent2) */
    --bg: #00adf1d0;
    --accent: #ffffff;
    --accent2: #e8c47c;

    --bg-deep: color-mix(in srgb, var(--bg) 82%, #000);
    --a10: color-mix(in srgb, var(--accent) 10%, transparent);
    --a16: color-mix(in srgb, var(--accent) 16%, transparent);
    --a28: color-mix(in srgb, var(--accent) 28%, transparent);
    --a55: color-mix(in srgb, var(--accent) 55%, transparent);
    --b14: color-mix(in srgb, var(--accent2) 14%, transparent);
    --b30: color-mix(in srgb, var(--accent2) 30%, transparent);
    --panel-a: color-mix(in srgb, var(--bg) 78%, #fff 6%);
    --panel-b: color-mix(in srgb, var(--bg) 88%, #000);

    --ink: #ffffff;
    --text: #eaf8fa;
    --muted: #d3eef2;
    --line: rgba(255,255,255,.11);
    --ease: cubic-bezier(.16, 1, .3, 1);
    --serif: "Times New Roman", Times, "Liberation Serif", serif;
    --sans: Inter, system-ui, -apple-system, "Segoe UI", Arial, sans-serif;

    position: relative;
    width: 100%;
    min-height: 100vh;
    overflow: hidden;
    overflow: clip;
    isolation: isolate;
    background: var(--bg-deep);
    color: var(--ink);
    font-family: var(--sans);
  }

  /* ---------- animated page background ---------- */

  .bo-news-bg {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background:
      radial-gradient(1100px 620px at 85% -4%, var(--a16), transparent 62%),
      radial-gradient(900px 640px at -8% 52%, var(--b14), transparent 62%),
      linear-gradient(180deg, var(--bg) 0%, var(--bg-deep) 100%);
  }

  .bo-news-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    will-change: transform;
  }

  .bo-news-orb-1 {
    width: 46vw; height: 46vw; min-width: 340px; min-height: 340px;
    top: -10%; left: -8%;
    background: var(--accent); opacity: .30;
    animation: boOrbA 16s ease-in-out infinite alternate;
  }

  .bo-news-orb-2 {
    width: 40vw; height: 40vw; min-width: 320px; min-height: 320px;
    top: 38%; right: -12%;
    background: var(--accent2); opacity: .20;
    animation: boOrbB 19s ease-in-out infinite alternate;
  }

  .bo-news-orb-3 {
    width: 36vw; height: 36vw; min-width: 300px; min-height: 300px;
    bottom: -12%; left: 22%;
    background: var(--accent); opacity: .22;
    animation: boOrbA 23s ease-in-out infinite alternate-reverse;
  }

  @keyframes boOrbA {
    from { transform: translate(0,0) scale(1); }
    to   { transform: translate(14vw,9vw) scale(1.25); }
  }

  @keyframes boOrbB {
    from { transform: translate(0,0) scale(1.1); }
    to   { transform: translate(-15vw,6vw) scale(.8); }
  }

  .bo-news-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px);
    background-size: 72px 72px;
    -webkit-mask-image: radial-gradient(ellipse at 50% 20%, #000 10%, transparent 72%);
    mask-image: radial-gradient(ellipse at 50% 20%, #000 10%, transparent 72%);
    animation: boGridMove 14s linear infinite;
  }

  @keyframes boGridMove {
    from { background-position: 0 0, 0 0; }
    to   { background-position: 72px 72px, 72px 72px; }
  }

  .bo-news-sheen {
    position: absolute;
    top: -20%;
    left: -40%;
    width: 34%;
    height: 140%;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,.07), transparent);
    transform: skewX(-14deg);
    animation: boSheen 12s ease-in-out infinite;
  }

  @keyframes boSheen {
    0%, 100% { transform: translateX(0) skewX(-14deg); opacity: 0; }
    20%      { opacity: 1; }
    60%      { transform: translateX(460%) skewX(-14deg); opacity: 1; }
    80%      { opacity: 0; }
  }

  .bo-news-vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 50% 35%, transparent 62%, rgba(0,0,0,.28) 100%);
  }

  /* ---------- reveal on scroll ---------- */

  .bo-ready [data-reveal] {
    opacity: 0;
    transform: translate3d(0, 38px, 0);
    transition: opacity 1s var(--ease), transform 1.1s var(--ease);
    transition-delay: var(--d, 0ms);
  }

  .bo-ready [data-reveal][data-in="true"] {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  /* ============================================================
     HERO  (logo · big heading · subtitle · 2 outline buttons · photo)
     ============================================================ */

  .bo-hero {
    position: relative;
    z-index: 1;
    min-height: min(100vh, 820px);
    padding: 44px 32px 72px;
    display: flex;
    align-items: center;
  }

  .bo-hero-inner {
    position: relative;
    z-index: 3;
    width: 100%;
    max-width: 1240px;
    min-height: 640px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }

  /* circuit lines */
  .bo-circuit {
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .bo-c {
    fill: none;
    stroke: var(--a55);
    stroke-width: 1.4;
    opacity: .55;
  }

  .bo-c-flow {
    fill: none;
    stroke: var(--accent);
    stroke-width: 2.4;
    stroke-linecap: round;
    stroke-dasharray: 70 930;
    filter: drop-shadow(0 0 6px var(--accent));
    animation: boFlow 5.5s linear infinite;
  }

  .bo-c-flow.gold { stroke: var(--accent2); filter: drop-shadow(0 0 6px var(--accent2)); }

  @keyframes boFlow {
    from { stroke-dashoffset: 0; }
    to   { stroke-dashoffset: -1000; }
  }

  .bo-c-dot {
    fill: var(--accent);
    filter: drop-shadow(0 0 7px var(--accent));
    transform-box: fill-box;
    transform-origin: center;
    animation: boDot 2.6s ease-in-out infinite;
  }

  @keyframes boDot {
    0%, 100% { transform: scale(1); opacity: 1; }
    50%      { transform: scale(1.9); opacity: .45; }
  }

  /* rising glow particles */
  .bo-particles {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    overflow: hidden;
  }

  .bo-particle {
    position: absolute;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 14px 3px var(--a55);
    opacity: 0;
    animation: boRise var(--dur) ease-in-out var(--delay) infinite;
  }

  .bo-particle.gold {
    background: var(--accent2);
    box-shadow: 0 0 14px 3px var(--b30);
  }

  @keyframes boRise {
    0%   { opacity: 0;   transform: translate3d(0, 20px, 0) scale(.6); }
    15%  { opacity: .95; }
    85%  { opacity: .7; }
    100% { opacity: 0;   transform: translate3d(var(--dx), -190px, 0) scale(1.15); }
  }

  /* logo */
  .bo-logo {
    position: absolute;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    gap: 12px;
    animation: boDrop 1s var(--ease) both;
  }

  @keyframes boDrop {
    from { opacity: 0; transform: translateY(-16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .bo-logo-img { display: block; height: 52px; width: auto; }

  .bo-logo-mark { width: 44px; height: 44px; color: var(--accent); }
  .bo-logo-mark .spin   { transform-origin: 32px 32px; animation: boSpin 14s linear infinite; }
  .bo-logo-mark .spin-r { transform-origin: 32px 32px; animation: boSpin 20s linear infinite reverse; }

  @keyframes boSpin { to { transform: rotate(360deg); } }

  .bo-logo-text { line-height: 1.1; }
  .bo-logo-text b { display: block; font-size: 24px; font-weight: 700; letter-spacing: -.01em; }
  .bo-logo-text span { display: block; font-size: 17px; font-weight: 400; color: var(--text); }

  /* copy */
  .bo-hero-copy {
    position: relative;
    z-index: 4;
    max-width: 640px;
    padding-top: 0;
  }

  .bo-news-heading {
    margin: 0 0 26px;
    color: #fff;
    font-family: var(--serif);
    font-size: clamp(42px, 5.4vw, 88px);
    font-weight: 400;
    line-height: 1.08;
    letter-spacing: -0.01em;
    white-space: nowrap;
    text-shadow: 0 4px 40px rgba(0,0,0,.45);
  }

  .bo-news-description {
    max-width: 480px;
    margin: 0 0 40px;
    color: #e9f1f2;
    font-family: var(--serif);
    font-size: clamp(18px, 1.8vw, 25px);
    font-weight: 400;
    line-height: 1.5;
  }

  .bo-news-jump {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  .bo-news-jump button {
    position: relative;
    overflow: hidden;
    padding: 17px 34px;
    border: 1px solid rgba(255,255,255,.88);
    border-radius: 10px;
    background: rgba(255,255,255,.02);
    color: #fff;
    font-family: var(--serif);
    font-size: 19px;
    font-weight: 400;
    letter-spacing: .01em;
    cursor: pointer;
    transition: transform .35s var(--ease), border-color .3s ease, background .3s ease, box-shadow .3s ease, color .3s ease;
  }

  .bo-news-jump button:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
    background: var(--a16);
    box-shadow: 0 12px 34px -10px var(--a55);
  }

  .bo-news-jump button:active { transform: translateY(-1px); }

  .bo-news-jump button:focus-visible,
  .bo-moment:focus-visible,
  .bo-moments-arrow:focus-visible,
  .bo-lightbox-btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  /* hero photo — fades into the background on its left edge */
  .bo-hero-photo {
    position: absolute;
    z-index: 2;
    top: 50%;
    right: 4%;
    width: min(58%, 900px);
    aspect-ratio: 1465 / 1037;
    overflow: hidden;
    transform: translateY(-50%);
    -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.55) 14%, #000 40%);
    mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.55) 14%, #000 40%);
    animation: boFloat 7s ease-in-out infinite alternate, boPhotoFade 1.4s ease both;
  }

  @keyframes boFloat {
    from { transform: translateY(-50%); }
    to   { transform: translateY(calc(-50% - 16px)); }
  }

  .bo-hero-photo img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    animation: boKen 16s ease-in-out infinite alternate;
  }

  @keyframes boPhotoFade {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  @keyframes boKen {
    from { transform: scale(1) translateX(0); }
    to   { transform: scale(1.07) translateX(-14px); }
  }

  /* blend bottom-left corner into the page, like the reference */
  .bo-hero-photo::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    background: radial-gradient(ellipse 70% 60% at 0% 100%, var(--bg) 0%, transparent 70%);
    pointer-events: none;
  }

  /* light sweep over photo */
  .bo-hero-photo::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: -40%;
    width: 30%;
    z-index: 2;
    background: linear-gradient(100deg, transparent, rgba(255,255,255,.22), transparent);
    transform: skewX(-18deg);
    animation: boSweep 6.5s ease-in-out 2s infinite;
    pointer-events: none;
  }

  @keyframes boSweep {
    0%   { left: -40%; opacity: 0; }
    15%  { opacity: 1; }
    60%  { left: 120%; opacity: 1; }
    100% { left: 120%; opacity: 0; }
  }

  /* ============================================================
     CONTENT
     ============================================================ */

  .bo-news-inner {
    position: relative;
    z-index: 1;
    max-width: 1240px;
    margin: 0 auto;
    padding: 24px 32px 96px;
  }

  /* ---------- featured stack (supports many featured stories) ---------- */

  .bo-news-featured-list {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }

  .bo-news-featured {
    display: grid;
    grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr);
    align-items: stretch;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: 22px;
    background: linear-gradient(135deg, var(--panel-a), var(--panel-b));
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    transition: border-color .4s ease, transform .6s var(--ease);
  }

  .bo-news-featured:hover { border-color: var(--a55); }

  /* alternate sides so a stack of featured stories stays tidy */
  .bo-news-featured.is-flip .bo-news-visual { order: 2; }
  .bo-news-featured.is-flip .bo-news-content { order: 1; }

  .bo-news-visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    min-height: 300px;
    padding: 30px;
    overflow: hidden;
    background:
      radial-gradient(420px 300px at 30% 20%, var(--a28), transparent 70%),
      var(--panel-b);
  }

  .bo-news-visual::before,
  .bo-news-visual::after {
    content: "";
    position: absolute;
    border: 1px solid var(--a28);
    border-radius: 50%;
    pointer-events: none;
    animation: boRing 7s ease-in-out infinite alternate;
  }

  .bo-news-visual::before { width: 320px; height: 320px; right: -120px; top: -110px; }
  .bo-news-visual::after  { width: 240px; height: 240px; left: -100px; bottom: -120px; animation-delay: -3s; }

  @keyframes boRing {
    from { transform: scale(1); opacity: .5; }
    to   { transform: scale(1.28); opacity: 1; }
  }

  .bo-news-certificate {
    position: relative;
    z-index: 2;
    display: block;
    width: 100%;
    max-width: 100%;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 24px 60px -24px rgba(0,0,0,.6);
  }

  .bo-news-placeholder {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 390px;
    padding: 35px 20px;
    border: 1px solid var(--a55);
    outline: 1px solid var(--a28);
    outline-offset: 7px;
    color: #fff;
    text-align: center;
  }

  .bo-news-brand { font-size: 12px; letter-spacing: 2.6px; }

  .bo-news-platinum {
    margin-top: 26px;
    color: var(--accent2);
    font-family: var(--serif);
    font-size: clamp(38px, 4.5vw, 58px);
    font-weight: 400;
  }

  .bo-news-partner { margin-top: 10px; font-size: 12px; letter-spacing: 3px; }

  .bo-news-accent {
    width: 56px;
    height: 2px;
    margin: 24px auto 0;
    background: var(--accent);
  }

  .bo-news-content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    min-width: 0;
    padding: 44px 44px;
  }

  .bo-news-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 20px;
  }

  .bo-news-badge {
    display: inline-flex;
    padding: 7px 12px;
    border: 1px solid var(--b30);
    border-radius: 999px;
    background: var(--b14);
    color: var(--accent2);
    font-size: 12px;
    letter-spacing: .08em;
  }

  .bo-news-category,
  .bo-news-date {
    color: var(--muted);
    font-size: 13px;
  }

  .bo-news-story-title {
    margin: 0 0 16px;
    color: var(--ink);
    font-family: var(--serif);
    font-size: clamp(28px, 3vw, 42px);
    font-weight: 400;
    line-height: 1.15;
    letter-spacing: -0.01em;
    overflow-wrap: anywhere;
  }

  .bo-news-story-description {
    margin: 0;
    color: var(--text);
    font-size: 16px;
    line-height: 1.8;
    white-space: pre-line;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 9;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* ---------- section headers ---------- */

  .bo-news-section { margin-top: 84px; }

  .bo-news-section-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 30px;
  }

  .bo-news-section-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    color: var(--accent2);
    font-size: 13px;
    letter-spacing: .1em;
  }

  .bo-news-section-eyebrow::before {
    content: "";
    width: 34px;
    height: 1px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
  }

  .bo-news-section-heading {
    margin: 0 0 12px;
    color: var(--ink);
    font-family: var(--serif);
    font-size: clamp(34px, 4vw, 54px);
    font-weight: 400;
    line-height: 1.08;
    letter-spacing: -0.015em;
  }

  .bo-news-section-description {
    max-width: 560px;
    margin: 0;
    color: var(--text);
    font-size: 16px;
    line-height: 1.75;
  }

  /* ---------- moments carousel ---------- */

  .bo-moments-nav { display: flex; gap: 10px; flex: none; }

  .bo-moments-arrow {
    width: 46px;
    height: 46px;
    border: 1px solid var(--line);
    border-radius: 50%;
    background: rgba(255,255,255,.05);
    color: var(--ink);
    font-size: 18px;
    cursor: pointer;
    transition: border-color .25s ease, background .25s ease, opacity .25s ease, transform .3s var(--ease);
  }

  .bo-moments-arrow:hover:not(:disabled) {
    border-color: var(--accent);
    background: var(--a16);
    transform: scale(1.08);
  }

  .bo-moments-arrow:disabled { opacity: .3; cursor: not-allowed; }

  .bo-moments-track {
    display: flex;
    gap: 18px;
    padding: 8px 2px 18px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .bo-moments-track::-webkit-scrollbar { display: none; }

  .bo-moment {
    position: relative;
    flex: 0 0 auto;
    width: min(78vw, 400px);
    height: 460px;
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: 20px;
    background: var(--panel-b);
    text-align: left;
    cursor: pointer;
    scroll-snap-align: start;
    transition: border-color .35s ease, transform .5s var(--ease), box-shadow .5s ease;
  }

  .bo-moment:hover {
    border-color: var(--a55);
    transform: translateY(-8px);
    box-shadow: 0 26px 50px -22px var(--a55);
  }

  .bo-moment-img,
  .bo-moment-placeholder {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .bo-moment-img {
    display: block;
    object-fit: cover;
    transition: transform 1.2s var(--ease);
  }

  .bo-moment:hover .bo-moment-img { transform: scale(1.1); }

  .bo-moment-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent);
    font-family: var(--serif);
    font-size: 28px;
  }

  .bo-moment-text {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 70px 22px 22px;
    background: linear-gradient(180deg, transparent, rgba(2,8,10,.9) 62%);
  }

  .bo-moment-category {
    display: inline-block;
    margin-bottom: 8px;
    color: var(--accent2);
    font-size: 12px;
    letter-spacing: .1em;
  }

  .bo-moment-title {
    margin: 0;
    color: #fff;
    font-family: var(--serif);
    font-size: 25px;
    font-weight: 400;
    line-height: 1.22;
  }

  .bo-moment-caption {
    margin: 8px 0 0;
    color: rgba(255,255,255,.78);
    font-size: 14px;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* ---------- more news ---------- */

  .bo-news-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
  }

  .bo-news-card {
    overflow: hidden;
    border: 1px solid var(--line);
    border-radius: 18px;
    background: linear-gradient(135deg, var(--panel-a), var(--panel-b));
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    transition: transform .5s var(--ease), border-color .35s ease, box-shadow .5s ease;
  }

  .bo-news-card:hover {
    transform: translateY(-8px);
    border-color: var(--a55);
    box-shadow: 0 26px 50px -24px var(--a55);
  }

  .bo-news-card-image {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 210px;
    overflow: hidden;
    background: var(--panel-b);
  }

  .bo-news-card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1s var(--ease);
  }

  .bo-news-card:hover .bo-news-card-image img { transform: scale(1.08); }

  .bo-news-card-placeholder {
    color: var(--accent);
    font-family: var(--serif);
    font-size: 30px;
  }

  .bo-news-card-body { padding: 26px; }

  .bo-news-card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 13px;
    color: var(--muted);
    font-size: 12px;
  }

  .bo-news-card-title {
    margin: 0 0 12px;
    color: var(--ink);
    font-family: var(--serif);
    font-size: 26px;
    font-weight: 400;
    line-height: 1.22;
    overflow-wrap: anywhere;
  }

  .bo-news-card-description {
    margin: 0;
    color: var(--text);
    font-size: 15px;
    line-height: 1.75;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .bo-news-empty {
    margin-top: 25px;
    padding: 28px;
    border: 1px dashed rgba(255,255,255,.18);
    border-radius: 14px;
    background: rgba(255,255,255,.03);
    color: var(--muted);
    font-size: 15px;
    line-height: 1.8;
    text-align: center;
  }

  /* ---------- lightbox ---------- */

  .bo-lightbox {
    position: fixed;
    z-index: 99999;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 30px;
    background: rgba(3, 10, 12, .95);
    animation: boFade .3s ease;
  }

  @keyframes boFade { from { opacity: 0; } to { opacity: 1; } }

  .bo-lightbox-content {
    position: relative;
    width: min(100%, 1050px);
    max-height: 90vh;
    text-align: center;
  }

  .bo-lightbox-image {
    display: block;
    max-width: 100%;
    max-height: 78vh;
    margin: 0 auto;
    object-fit: contain;
    border-radius: 8px;
  }

  .bo-lightbox-title {
    margin: 16px 0 0;
    color: #fff;
    font-family: var(--serif);
    font-size: 20px;
  }

  .bo-lightbox-btn {
    position: absolute;
    width: 42px;
    height: 42px;
    border: 1px solid rgba(255,255,255,.35);
    border-radius: 50%;
    background: rgba(255,255,255,.06);
    color: #fff;
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
    transition: background .25s ease;
  }

  .bo-lightbox-btn:hover { background: rgba(255,255,255,.16); }
  .bo-lightbox-close { top: -52px; right: 0; }
  .bo-lightbox-prev  { top: 40%; left: -56px; }
  .bo-lightbox-next  { top: 40%; right: -56px; }

  /* ---------- responsive ---------- */

  @media (max-width: 1000px) {
    .bo-news-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .bo-lightbox-prev { left: 8px; }
    .bo-lightbox-next { right: 8px; }
  }

  @media (max-width: 900px) {
    .bo-hero { display: block; min-height: 0; padding: 32px 22px 56px; }
    .bo-hero-inner { min-height: 0; }
    .bo-logo { position: relative; margin-bottom: 8px; }
    .bo-hero-copy { padding-top: 0; }
    .bo-news-heading { white-space: normal; }

    .bo-hero-photo {
      position: relative;
      top: auto;
      right: auto;
      width: 100%;
      margin-top: 40px;
      transform: none;
      animation: none;
      -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 34%);
      mask-image: linear-gradient(180deg, transparent 0%, #000 34%);
    }

    .bo-news-inner { padding: 8px 22px 72px; }
    .bo-news-featured { grid-template-columns: minmax(0, 1fr); }
    .bo-news-featured.is-flip .bo-news-visual,
    .bo-news-featured.is-flip .bo-news-content { order: 0; }
    .bo-news-visual { min-height: 260px; }
    .bo-news-content { padding: 32px 26px; }
    .bo-news-section { margin-top: 64px; }
  }

  @media (max-width: 560px) {
    .bo-hero { padding: 26px 16px 44px; }
    .bo-news-inner { padding: 8px 16px 60px; }
    .bo-news-jump button { padding: 15px 26px; font-size: 16px; }
    .bo-news-visual { min-height: 230px; padding: 22px; }
    .bo-news-content { padding: 26px 22px; }
    .bo-news-grid { grid-template-columns: 1fr; }
    .bo-news-section-head { align-items: flex-start; flex-direction: column; gap: 18px; }
    .bo-moment { height: 400px; }
    .bo-lightbox { padding: 16px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .bo-news *, .bo-news *::before, .bo-news *::after {
      animation: none !important;
      transition: none !important;
    }
    .bo-ready [data-reveal] { opacity: 1 !important; transform: none !important; }
    .bo-moments-track { scroll-behavior: auto; }
    .bo-hero-photo { transform: translateY(-50%); }
  }
`;

export default function BeOnlineNews(props: Props) {
  const [articles, setArticles] = React.useState<NewsArticle[]>([]);
  const [gallery, setGallery] = React.useState<GalleryImage[]>([]);

  const [newsLoading, setNewsLoading] = React.useState(true);
  const [galleryLoading, setGalleryLoading] = React.useState(true);

  const [newsError, setNewsError] = React.useState("");
  const [galleryError, setGalleryError] = React.useState("");

  const [selectedImage, setSelectedImage] =
    React.useState<GalleryImage | null>(null);

  const [ready, setReady] = React.useState(false);
  const [edge, setEdge] = React.useState({ start: true, end: false });
  const [heroIdx, setHeroIdx] = React.useState(0);

  const rootRef = React.useRef<HTMLDivElement>(null);
  const newsRef = React.useRef<HTMLElement>(null);
  const momentsRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const heroImgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const controller = new AbortController();

    async function loadNews() {
      try {
        setNewsLoading(true);
        setNewsError("");

        const response = await fetch(NEWS_ENDPOINT, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load news articles.");
        }

        const result = await response.json();

        if (result.success === false) {
          throw new Error(
            result.message || "The news API returned an error."
          );
        }

        const data = unwrapResponse(result);

        setArticles(
          data.filter(
            (article: NewsArticle) => article.status !== "draft"
          )
        );
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setNewsError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading news."
        );
      } finally {
        if (!controller.signal.aborted) {
          setNewsLoading(false);
        }
      }
    }

    async function loadGallery() {
      try {
        setGalleryLoading(true);
        setGalleryError("");

        const response = await fetch(GALLERY_ENDPOINT, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load gallery images.");
        }

        const result = await response.json();

        if (result.success === false) {
          throw new Error(
            result.message || "The gallery API returned an error."
          );
        }

        const data = unwrapResponse(result);

        const publishedImages = data.filter(
          (image: GalleryImage) => image.status !== "draft"
        );

        publishedImages.sort(
          (a: GalleryImage, b: GalleryImage) =>
            (a.display_order || 0) - (b.display_order || 0)
        );

        setGallery(publishedImages);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setGalleryError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading the gallery."
        );
      } finally {
        if (!controller.signal.aborted) {
          setGalleryLoading(false);
        }
      }
    }

    loadNews();
    loadGallery();

    return () => controller.abort();
  }, []);

  // Lightbox: Escape closes, arrows move between photos.
  const selectedIndex = selectedImage
    ? gallery.findIndex((image) => image.id === selectedImage.id)
    : -1;

  const stepImage = React.useCallback(
    (dir: 1 | -1) => {
      if (!gallery.length || selectedIndex < 0) return;
      const next = (selectedIndex + dir + gallery.length) % gallery.length;
      setSelectedImage(gallery[next]);
    },
    [gallery, selectedIndex]
  );

  React.useEffect(() => {
    if (!selectedImage) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedImage(null);
      if (event.key === "ArrowRight") stepImage(1);
      if (event.key === "ArrowLeft") stepImage(-1);
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage, stepImage]);

  // Enable scroll animations once running in the browser.
  React.useEffect(() => {
    setReady(true);
  }, []);

  // Reveal blocks as they enter the viewport.
  React.useEffect(() => {
    if (!ready || !rootRef.current) return;

    const items = Array.from(
      rootRef.current.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.setAttribute("data-in", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-in", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ready, articles, gallery, newsLoading, galleryLoading]);

  // Carousel arrow state.
  const updateEdge = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdge({
      start: track.scrollLeft < 4,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
    });
  }, []);

  React.useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, [updateEdge, gallery]);

  const scrollMoments = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: "smooth" });
  };

  const jumpTo = (ref: React.RefObject<HTMLElement>) => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    ref.current?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  // ALL featured stories are shown (stacked). If none is marked featured,
  // the first article is used so the section is never empty.
  const featuredList = React.useMemo(() => {
    const flagged = articles.filter((article) => article.is_featured);
    return flagged.length ? flagged : articles.slice(0, 1);
  }, [articles]);

  const featuredIds = React.useMemo(
    () => new Set(featuredList.map((article) => article.id)),
    [featuredList]
  );

  const moreArticles = articles.filter(
    (article) => !featuredIds.has(article.id)
  );

  // If the hero image failed before React attached onError (SSR), move on once.
  React.useEffect(() => {
    const el = heroImgRef.current;
    if (el && el.complete && el.naturalWidth === 0 && !props.heroImage) {
      setHeroIdx((i) => i + 1);
    }
  }, [heroIdx, props.heroImage]);

  // Hero photo: custom upload wins, otherwise /images/man-image.*
  const heroSrc =
    props.heroImage || HERO_IMAGE_CANDIDATES[heroIdx] || null;

  const rootStyle = {
    ...(props.bgColor ? { "--bg": props.bgColor } : {}),
    ...(props.accent ? { "--accent": props.accent } : {}),
    ...(props.accent2 ? { "--accent2": props.accent2 } : {}),
    ...props.style,
  } as React.CSSProperties;

  return (
    <div
      ref={rootRef}
      className={`bo-news${ready ? " bo-ready" : ""}`}
      style={rootStyle}
    >
      <style>{styles}</style>

      <div className="bo-news-bg" aria-hidden="true">
        <div className="bo-news-orb bo-news-orb-1" />
        <div className="bo-news-orb bo-news-orb-2" />
        <div className="bo-news-orb bo-news-orb-3" />
        <div className="bo-news-grid-bg" />
        <div className="bo-news-sheen" />
        <div className="bo-news-vignette" />
      </div>

      {/* ============ HERO ============ */}

      <header className="bo-hero">
        {/* animated circuit lines */}
        <svg
          className="bo-circuit"
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {[
            "M1000 56 H1180 L1212 30 H1440",
            "M1030 92 H1230 L1272 134 H1440",
            "M1440 520 H1400 L1378 542 V690 L1340 728 H1270",
            "M0 660 H160 L192 692 H290",
            "M26 540 V690 L92 752 H200 L240 782 H330",
            "M0 214 H196",
          ].map((d, i) => (
            <g key={i}>
              <path className="bo-c" d={d} />
              <path
                className={`bo-c-flow${i % 3 === 2 ? " gold" : ""}`}
                d={d}
                pathLength={1000}
                style={{ animationDelay: `${-i * 0.9}s`, animationDuration: `${4.8 + (i % 3)}s` }}
              />
            </g>
          ))}
          {[
            [1000, 56],
            [1030, 92],
            [1270, 728],
            [290, 692],
            [330, 782],
            [196, 214],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              className="bo-c-dot"
              cx={cx}
              cy={cy}
              r={4}
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
        </svg>

        {/* rising glow particles */}
        <div className="bo-particles" aria-hidden="true">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className={`bo-particle${p.gold ? " gold" : ""}`}
              style={
                {
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  "--dur": `${p.dur}s`,
                  "--delay": `${p.delay}s`,
                  "--dx": `${p.dx}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* hero photo */}
        {heroSrc && (
          <div className="bo-hero-photo" aria-hidden="true">
            <img
              key={heroSrc}
              src={heroSrc}
              alt=""
              loading="eager"
              ref={heroImgRef}
              onError={(e) => {
                if (props.heroImage) return;
                const failed = e.currentTarget.getAttribute("src");
                setHeroIdx((i) =>
                  HERO_IMAGE_CANDIDATES[i] === failed ? i + 1 : i
                );
              }}
            />
          </div>
        )}

        <div className="bo-hero-inner">
          <div className="bo-hero-copy">
            <h1 className="bo-news-heading" data-reveal>
              {props.heading || "News & Gallery"}
            </h1>

            <p className="bo-news-description" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
              {props.description ||
                "Exploring new moments, insights, and milestones at BeOnline."}
            </p>

            <div className="bo-news-jump" data-reveal style={{ "--d": "240ms" } as React.CSSProperties}>
              <button type="button" onClick={() => jumpTo(newsRef)}>
                Read News
              </button>

              <button type="button" onClick={() => jumpTo(momentsRef)}>
                View Gallery
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="bo-news-inner">
        {/* NEWS (featured stories — any number) */}

        <section ref={newsRef} aria-label="News and announcements">
          {newsLoading && (
            <div className="bo-news-empty">
              Loading BeOnline news and announcements...
            </div>
          )}

          {!newsLoading && newsError && (
            <div className="bo-news-empty">
              {newsError} Please try again later.
            </div>
          )}

          {!newsLoading && !newsError && featuredList.length === 0 && (
            <div className="bo-news-empty">
              No news articles have been published yet.
            </div>
          )}

          {!newsLoading && !newsError && featuredList.length > 0 && (
            <div className="bo-news-featured-list">
              {featuredList.map((featured, index) => {
                const featuredImage = getArticleImage(featured);
                const visualSrc = featuredImage || props.certificate;

                return (
                  <article
                    key={featured.id}
                    className={`bo-news-featured${index % 2 === 1 ? " is-flip" : ""}`}
                    data-reveal
                  >
                    <div className="bo-news-visual">
                      {visualSrc ? (
                        <img
                          src={visualSrc}
                          alt={featured.title}
                          className="bo-news-certificate"
                          style={{
                            height: props.certificateHeight || 320,
                            objectFit: props.certificateFit || "contain",
                          }}
                        />
                      ) : (
                        <div className="bo-news-placeholder">
                          <div className="bo-news-brand">BeOnline</div>
                          <div className="bo-news-platinum">Platinum</div>
                          <div className="bo-news-partner">PARTNER</div>
                          <div className="bo-news-accent" />
                        </div>
                      )}
                    </div>

                    <div className="bo-news-content">
                      <div className="bo-news-meta">
                        <span className="bo-news-badge">
                          {featured.is_featured ? "Featured" : "Announcement"}
                        </span>

                        <span className="bo-news-category">
                          {featured.category || "Company News"}
                        </span>

                        {featured.published_at && (
                          <span className="bo-news-date">
                            {formatDate(featured.published_at)}
                          </span>
                        )}
                      </div>

                      <h2 className="bo-news-story-title">{featured.title}</h2>

                      <p className="bo-news-story-description">
                        {featured.excerpt || featured.content}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* MOMENTS WITH BEONLINE */}

        <section
          ref={momentsRef}
          className="bo-news-section"
          aria-label="Moments with BeOnline"
        >
          <div className="bo-news-section-head" data-reveal>
            <div>
              <div className="bo-news-section-eyebrow">Gallery</div>

              <h2 className="bo-news-section-heading">
                {props.galleryHeading || "Moments with BeOnline"}
              </h2>

              <p className="bo-news-section-description">
                {props.galleryDescription ||
                  "Explore moments, events, partnerships, and experiences from the BeOnline community."}
              </p>
            </div>

            {!galleryLoading && !galleryError && gallery.length > 1 && (
              <div className="bo-moments-nav">
                <button
                  type="button"
                  className="bo-moments-arrow"
                  onClick={() => scrollMoments(-1)}
                  disabled={edge.start}
                  aria-label="Previous photos"
                >
                  ←
                </button>

                <button
                  type="button"
                  className="bo-moments-arrow"
                  onClick={() => scrollMoments(1)}
                  disabled={edge.end}
                  aria-label="Next photos"
                >
                  →
                </button>
              </div>
            )}
          </div>

          {galleryLoading && (
            <div className="bo-news-empty">Loading gallery images...</div>
          )}

          {!galleryLoading && galleryError && (
            <div className="bo-news-empty">
              {galleryError}
              <br />
              The gallery will be available once its API is connected.
            </div>
          )}

          {!galleryLoading && !galleryError && gallery.length === 0 && (
            <div className="bo-news-empty">
              Gallery photos will appear here as they are published.
            </div>
          )}

          {!galleryLoading && !galleryError && gallery.length > 0 && (
            <div
              className="bo-moments-track"
              ref={trackRef}
              onScroll={updateEdge}
              data-reveal
            >
              {gallery.map((image) => {
                const imageUrl = getGalleryImage(image);

                return (
                  <button
                    type="button"
                    className="bo-moment"
                    key={image.id}
                    onClick={() => setSelectedImage(image)}
                    aria-label={`View ${image.title || "gallery image"}`}
                  >
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={
                          image.alt_text ||
                          image.title ||
                          "BeOnline gallery"
                        }
                        className="bo-moment-img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="bo-moment-placeholder">BeOnline</div>
                    )}

                    <div className="bo-moment-text">
                      {image.category && (
                        <span className="bo-moment-category">
                          {image.category}
                        </span>
                      )}

                      <h3 className="bo-moment-title">
                        {image.title || "BeOnline Moments"}
                      </h3>

                      {image.caption && (
                        <p className="bo-moment-caption">{image.caption}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* MORE NEWS */}

        {!newsLoading && !newsError && moreArticles.length > 0 && (
          <section className="bo-news-section" aria-label="More news">
            <div className="bo-news-section-head" data-reveal>
              <div>
                <div className="bo-news-section-eyebrow">More from BeOnline</div>
              </div>
            </div>

            <div className="bo-news-grid">
              {moreArticles.map((article, i) => {
                const articleImage = getArticleImage(article);

                return (
                  <article
                    className="bo-news-card"
                    key={article.id}
                    data-reveal
                    style={{ "--d": `${(i % 3) * 110}ms` } as React.CSSProperties}
                  >
                    <div className="bo-news-card-image">
                      {articleImage ? (
                        <img
                          src={articleImage}
                          alt={article.title}
                          loading="lazy"
                        />
                      ) : (
                        <div className="bo-news-card-placeholder">
                          BeOnline
                        </div>
                      )}
                    </div>

                    <div className="bo-news-card-body">
                      <div className="bo-news-card-meta">
                        <span>{article.category || "Company News"}</span>

                        {article.published_at && (
                          <span>{formatDate(article.published_at)}</span>
                        )}
                      </div>

                      <h3 className="bo-news-card-title">{article.title}</h3>

                      <p className="bo-news-card-description">
                        {article.excerpt || article.content}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* GALLERY LIGHTBOX */}

      {selectedImage && getGalleryImage(selectedImage) && (
        <div
          className="bo-lightbox"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <div
            className="bo-lightbox-content"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <button
              type="button"
              className="bo-lightbox-btn bo-lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              ×
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  className="bo-lightbox-btn bo-lightbox-prev"
                  onClick={() => stepImage(-1)}
                  aria-label="Previous image"
                >
                  ←
                </button>

                <button
                  type="button"
                  className="bo-lightbox-btn bo-lightbox-next"
                  onClick={() => stepImage(1)}
                  aria-label="Next image"
                >
                  →
                </button>
              </>
            )}

            <img
              src={getGalleryImage(selectedImage)!}
              alt={
                selectedImage.alt_text ||
                selectedImage.title ||
                "BeOnline gallery image"
              }
              className="bo-lightbox-image"
            />

            {selectedImage.title && (
              <p className="bo-lightbox-title">{selectedImage.title}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

BeOnlineNews.defaultProps = {
  heading: "News & Gallery",
  description: "Exploring new moments, insights, and milestones at BeOnline.",
  galleryHeading: "Moments with BeOnline",
  galleryDescription:
    "Explore moments, events, partnerships, and experiences from the BeOnline community.",
  certificate: "",
  certificateFit: "contain",
  certificateHeight: 320,
  heroImage: "",
  logo: "",
  bgColor: "#2BB5C4",
  accent: "#ffffff",
  accent2: "#e8c47c",
} as Partial<Props>;

addPropertyControls(BeOnlineNews, {
  heading: {
    type: ControlType.String,
    title: "Heading",
    defaultValue: "News & Gallery",
  },
  description: {
    type: ControlType.String,
    title: "Subtitle",
    defaultValue: "Exploring new moments, insights, and milestones at BeOnline.",
    displayTextArea: true,
  },
  heroImage: {
    type: ControlType.Image,
    title: "Hero Image",
  },
  logo: {
    type: ControlType.Image,
    title: "Logo",
  },
  bgColor: {
    type: ControlType.Color,
    title: "Background",
    defaultValue: "#2BB5C4",
  },
  accent: {
    type: ControlType.Color,
    title: "Accent",
    defaultValue: "#ffffff",
  },
  accent2: {
    type: ControlType.Color,
    title: "Accent 2",
    defaultValue: "#e8c47c",
  },
  galleryHeading: {
    type: ControlType.String,
    title: "Gallery Heading",
    defaultValue: "Moments with BeOnline",
  },
  galleryDescription: {
    type: ControlType.String,
    title: "Gallery Description",
    defaultValue:
      "Explore moments, events, partnerships, and experiences from the BeOnline community.",
    displayTextArea: true,
  },
  certificate: {
    type: ControlType.Image,
    title: "Fallback Certificate",
  },
  certificateFit: {
    type: ControlType.Enum,
    title: "Image Fit",
    options: ["contain", "cover"],
    optionTitles: ["Show Full Image", "Fill / Crop"],
    defaultValue: "contain",
  },
  certificateHeight: {
    type: ControlType.Number,
    title: "Image Height",
    defaultValue: 320,
    min: 180,
    max: 600,
    step: 10,
    unit: "px",
  },
});
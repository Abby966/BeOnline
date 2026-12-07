"use client";

/**
 * BeOnline ICT Solutions PLC — Our Work
 * Dynamic projects loaded from the Laravel API.
 *
 * Design: premium editorial style using the BeOnline logo colours
 * (deep navy, teal, soft aqua) with Cormorant Garamond + Jost.
 * Motion: slow atmospheric hero, masked headline reveal, scroll reveals,
 * cursor-aware cards. CSS-only, transform/opacity, reduced-motion safe.
 */

import * as React from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";

/* Elegant type pairing (same as the Services page) */
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

type Props = {
  style?: React.CSSProperties;
  name?: any;
  /** Optional manual pull-up in px to close a gap above the section. Auto-detected if omitted. */
  pullUp?: number;
  /** Optional hero photo URL (or data URI). Leave empty for a clean navy hero. */
  bgImage?: string;
};

type ApiProject = {
  id: number;
  title: string;
  client: string;
  year: number | null;
  category: string;
  description: string | null;
  status: "ongoing" | "completed";
  completed_at: string | null;
  created_at: string;
  updated_at: string;
  status_started_at?: string | null;
};

const API_URL = "https://api.beonlineict.com/api/projects";

const filters = ["All work", "Network", "Security", "Cloud", "Data center"];
const PAGE_SIZE = 8;

function pageList(current: number, total: number): (number | "gap")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const out: (number | "gap")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) out.push("gap");

  for (let n = start; n <= end; n++) {
    out.push(n);
  }

  if (end < total - 1) out.push("gap");

  out.push(total);
  return out;
}

/**
 * HERO PHOTO
 * The large embedded photo from your previous file was not copied here.
 * To keep it, replace the line below with your existing line:
 *   const BG_IMAGE = "data:image/jpeg;base64,....";
 * Or pass a normal file path instead, for example
 *   <WorkCarousel bgImage="/images/work-hero.jpg" />
 * If it stays empty, the hero is a clean deep-navy panel with fine wave lines.
 */
const BG_IMAGE = "";

const css = `
/* =========================================
   OUR WORK — elegant editorial design
   Logo colours: deep navy, teal, soft aqua
   ========================================= */

.work-section {
  --ink: #102e49;
  --ink-deep: #0b2238;
  --slate: #3d5a73;
  --teal: #159eae;
  --teal-soft: #51a5b8;
  --aqua: #7cc6d3;
  --tint: #e6f3f6;
  --text: #4a6070;
  --line: rgba(16, 46, 73, 0.14);
  --ease: cubic-bezier(.22, 1, .36, 1);

  width: 100vw;
  max-width: 100vw;
  margin-left: calc(50% - 50vw);
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  overflow: clip;
  isolation: isolate;
  --nav-pad: 0px;
  color: var(--ink);
  background: #f3f9fb;
  font-family: var(--font-sans), "Helvetica Neue", Arial, sans-serif;
  font-weight: 300;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

.work-section,
.work-section *,
.work-section *::before,
.work-section *::after {
  box-sizing: border-box;
}

.work-section button,
.work-section input {
  font-family: inherit;
}

.work-section em {
  font-style: italic;
  font-weight: 400;
}

/* ACCESSIBILITY */

.work-sr-only {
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

/* =========================================
   HERO — deep navy, optional photo, fine wave
   lines that echo the BeOnline logo
   ========================================= */

.work-hero {
  position: relative;
  z-index: 0;
  overflow: hidden;
  color: #fff;
  padding: calc(clamp(56px, 8vw, 120px) + var(--nav-pad)) clamp(24px, 7vw, 120px)
    clamp(120px, 13vw, 180px);
  background: linear-gradient(165deg, var(--ink-deep) 0%, var(--ink) 58%, #16405f 100%);
}

.work-photo {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(100%, 860px);
  overflow: hidden;
  opacity: .55;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 55%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 55%);
}

.work-bg-img {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  filter: saturate(.85);
}

.work-bg-tint {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(11,34,56,.45) 0%, rgba(11,34,56,.78) 100%);
}

.work-waves {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.work-waves path {
  fill: none;
  stroke: var(--aqua);
  stroke-width: 1;
  opacity: .18;
}

.work-waves path:nth-child(2) { opacity: .14; }
.work-waves path:nth-child(3) { opacity: .1; }
.work-waves path:nth-child(4) { opacity: .07; }
.work-waves path:nth-child(5) { opacity: .05; }

.work-hero-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
}

.work-hero-inner > * {
  animation: workRise .95s var(--ease) both;
}
.work-hero-inner > *:nth-child(2) { animation-delay: .1s; }
.work-hero-inner > *:nth-child(3) { animation-delay: .22s; }
.work-hero-inner > *:nth-child(4) { animation-delay: .36s; }

@keyframes workRise {
  from { opacity: 0; transform: translate3d(0, 18px, 0); }
  to   { opacity: 1; transform: translate3d(0, 0, 0); }
}

.work-kicker {
  display: flex;
  align-items: center;
  gap: 18px;
  margin: 0 0 clamp(24px, 3vw, 36px);
  color: var(--aqua);
  font-size: 13px;
  letter-spacing: .3em;
  text-transform: uppercase;
}

.work-kicker:before {
  content: "";
  width: 56px;
  height: 1px;
  background: var(--aqua);
}

.work-title {
  max-width: 980px;
  margin: 0;
  color: #fff;
  font-family: var(--font-serif), Georgia, "Times New Roman", serif;
  font-size: clamp(42px, 7vw, 100px);
  line-height: 1.02;
  letter-spacing: -.02em;
  font-weight: 300;
  text-wrap: balance;
}

.work-title em {
  color: var(--aqua);
}

.work-lede {
  max-width: 580px;
  margin: clamp(26px, 3vw, 40px) 0 0;
  color: rgba(255,255,255,.78);
  font-size: clamp(16px, 1.4vw, 20px);
  line-height: 1.7;
}

.work-meta {
  display: flex;
  align-items: center;
  gap: 56px;
  margin: clamp(44px, 6vw, 80px) 0 0;
  padding-top: 28px;
  border-top: 1px solid rgba(255,255,255,.2);
}

.work-meta-item strong {
  display: block;
  color: #fff;
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(40px, 4.4vw, 62px);
  line-height: 1;
  letter-spacing: -.01em;
  font-weight: 300;
  font-variant-numeric: lining-nums;
}

.work-meta-item span {
  display: block;
  margin-top: 12px;
  font-size: 13px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: rgba(255,255,255,.66);
}

/* =========================================
   PAPER — white sheet lifting over the hero
   ========================================= */

.work-paper {
  position: relative;
  z-index: 2;
  margin-top: -56px;
  padding: clamp(56px, 7vw, 100px) clamp(20px, 6vw, 96px) clamp(70px, 9vw, 120px);
  background: #fff;
  border-radius: 32px 32px 0 0;
  box-shadow: 0 -18px 50px rgba(11, 34, 56, .2);
}

.work-inner {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
}

/* SECTION HEADINGS */

.work-status-block { margin: 0 0 clamp(72px, 9vw, 120px); }

.work-section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin: 0 0 clamp(28px, 3.4vw, 48px);
  padding-bottom: 22px;
  border-bottom: 1px solid var(--line);
}

.work-section-kicker {
  display: block;
  color: var(--teal);
  font-size: 13px;
  letter-spacing: .3em;
  text-transform: uppercase;
}

.work-section-heading h3 {
  margin: 12px 0 0;
  color: var(--ink);
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(34px, 3.8vw, 56px);
  line-height: 1.05;
  letter-spacing: -.015em;
  font-weight: 300;
}

.work-section-count {
  padding-bottom: 6px;
  color: var(--slate);
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(17px, 1.5vw, 22px);
  font-style: italic;
  white-space: nowrap;
}

/* =========================================
   CURRENT PROJECTS
   Open editorial columns: no boxes, a teal
   rule that grows on hover
   ========================================= */

.work-current-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(40px, 4vw, 64px) clamp(32px, 4vw, 64px);
}

.work-current-item {
  position: relative;
  min-width: 0;
  padding-top: 28px;
  border-top: 1px solid var(--line);
}

.work-current-item:before {
  content: "";
  position: absolute;
  top: -1px;
  left: 0;
  width: 56px;
  height: 1px;
  background: var(--teal);
  transition: width .8s var(--ease);
}

.work-current-top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 26px;
  color: var(--teal);
  font-size: 13px;
  letter-spacing: .2em;
  text-transform: uppercase;
}

.work-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--teal);
  box-shadow: 0 0 0 4px rgba(21,158,174,.16);
}

.work-current-item h4 {
  margin: 0 0 16px;
  color: var(--ink);
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(26px, 2.4vw, 34px);
  line-height: 1.15;
  letter-spacing: -.01em;
  font-weight: 400;
}

.work-current-item p {
  margin: 0 0 28px;
  color: var(--text);
  font-size: 16px;
  line-height: 1.8;
}

.work-current-bottom {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.work-current-bottom strong {
  color: var(--ink);
  font-size: 13px;
  font-weight: 400;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.work-current-bottom span {
  color: var(--teal-soft);
  font-family: var(--font-serif), Georgia, serif;
  font-size: 19px;
  font-style: italic;
}

@media (hover: hover) {
  .work-current-item:hover:before { width: 100%; }
}

/* =========================================
   COMPLETED PROJECTS — an editorial index
   ========================================= */

.work-archive { margin-top: 0; }
.work-archive-heading { margin-bottom: clamp(26px, 3vw, 36px); }

/* FILTERS AND SEARCH */

.work-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  margin-bottom: clamp(28px, 3vw, 44px);
  scroll-margin-top: 24px;
}

.work-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.work-filter {
  padding: 10px 20px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: transparent;
  color: var(--slate);
  font-size: 14px;
  letter-spacing: .02em;
  cursor: pointer;
  transition: color .3s ease, background .3s ease, border-color .3s ease;
}

.work-filter:hover {
  color: var(--ink);
  border-color: var(--teal);
}

.work-filter[aria-pressed="true"] {
  color: #fff;
  background: var(--ink);
  border-color: var(--ink);
}

.work-search {
  width: min(320px, 100%);
  height: 46px;
  padding: 0 2px;
  border: 0;
  border-bottom: 1px solid rgba(16,46,73,.3);
  border-radius: 0;
  background: transparent;
  color: var(--ink);
  font-size: 16px;
  font-weight: 300;
  outline: none;
  transition: border-color .3s ease, box-shadow .3s ease;
}

.work-search::placeholder { color: #7a8e9c; }

.work-search:focus {
  border-bottom-color: var(--teal);
  box-shadow: 0 1px 0 0 var(--teal);
}

.work-filter:focus-visible,
.work-search:focus-visible,
.work-nav:focus-visible,
.work-page:focus-visible,
.work-button:focus-visible {
  outline: 2px solid var(--teal);
  outline-offset: 4px;
}

/* LIST */

.work-list-head,
.work-row {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr) 200px;
  gap: 28px;
}

.work-list-head {
  padding: 0 0 16px;
  color: var(--slate);
  font-size: 13px;
  letter-spacing: .2em;
  text-transform: uppercase;
}

.work-list-head span:last-child { text-align: right; }

.work-rows { display: flex; flex-direction: column; }

.work-row {
  position: relative;
  align-items: start;
  padding: clamp(28px, 3.2vw, 42px) 0;
  border-top: 1px solid var(--line);
  cursor: default;
}

.work-row:last-child { border-bottom: 1px solid var(--line); }

/* teal rule drawn across the top of a row on hover */
.work-row:before {
  content: "";
  position: absolute;
  top: -1px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--teal);
  transition: width .9s var(--ease);
}

.work-year {
  color: var(--teal);
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(28px, 2.6vw, 38px);
  font-style: italic;
  line-height: 1.1;
  font-variant-numeric: lining-nums;
  transition: transform .5s var(--ease);
}

.work-project { min-width: 0; }

.work-project strong {
  display: block;
  color: var(--ink);
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(25px, 2.3vw, 34px);
  font-weight: 400;
  line-height: 1.18;
  letter-spacing: -.01em;
  transition: color .4s ease;
}

.work-project small {
  display: block;
  max-width: 780px;
  margin-top: 12px;
  color: var(--text);
  font-size: 16px;
  line-height: 1.75;
}

.work-project span {
  display: block;
  margin-top: 16px;
  color: var(--slate);
  font-size: 13px;
  letter-spacing: .18em;
  text-transform: uppercase;
}

.work-cat-inline { display: none !important; }

.work-tag {
  justify-self: end;
  text-align: right;
  color: var(--teal-soft);
  font-family: var(--font-serif), Georgia, serif;
  font-size: 20px;
  font-style: italic;
  line-height: 1.3;
}

@media (hover: hover) {
  .work-row:hover:before { width: 100%; }
  .work-row:hover .work-year { transform: translateX(6px); }
  .work-row:hover .work-project strong { color: var(--teal); }
}

.work-empty {
  padding: 40px 0;
  color: var(--text);
  font-family: var(--font-serif), Georgia, serif;
  font-size: 22px;
  font-style: italic;
  line-height: 1.6;
}

/* CALM REVEAL: a soft fade-up, one after another */

.work-ready .work-row[data-side],
.work-ready .work-current-item[data-side] {
  opacity: 0;
  transform: translate3d(0, 28px, 0);
  transition: opacity .9s var(--ease), transform .9s var(--ease);
  transition-delay: var(--d, 0ms);
  will-change: opacity, transform;
}

.work-ready .work-current-item[data-side] {
  transition-delay: calc(var(--i, 0) * 120ms);
}

.work-ready .work-row[data-in="true"],
.work-ready .work-current-item[data-in="true"] {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

/* PAGINATION */

.work-pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 30px;
}

.work-count {
  margin: 0;
  color: var(--slate);
  font-size: 15px;
  letter-spacing: .03em;
  font-variant-numeric: lining-nums;
}

.work-count b { color: var(--ink); font-weight: 500; }

.work-pager-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.work-pages {
  display: flex;
  align-items: center;
  gap: 6px;
}

.work-page {
  min-width: 40px;
  height: 40px;
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--slate);
  font-size: 16px;
  font-variant-numeric: lining-nums;
  cursor: pointer;
  transition: color .3s ease, background .3s ease;
}

.work-page:hover {
  color: var(--ink);
  background: var(--tint);
}

.work-page[aria-current="page"] {
  color: #fff;
  background: var(--ink);
}

.work-gap {
  min-width: 24px;
  text-align: center;
  color: var(--slate);
}

.work-page-status {
  display: none;
  color: var(--slate);
  font-size: 15px;
  letter-spacing: .1em;
  font-variant-numeric: lining-nums;
}

.work-nav {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 8px;
  border: 0;
  background: transparent;
  color: var(--ink);
  font-size: 13px;
  letter-spacing: .16em;
  text-transform: uppercase;
  cursor: pointer;
  transition: opacity .3s ease, color .3s ease;
}

.work-nav:not(:disabled):hover { color: var(--teal); }

.work-nav i {
  display: inline-block;
  width: 22px;
  height: 1px;
  position: relative;
  background: var(--teal);
  transition: transform .4s var(--ease);
}

.work-nav i:after {
  content: "";
  position: absolute;
  top: -3px;
  width: 6px;
  height: 6px;
  border-top: 1px solid var(--teal);
  border-right: 1px solid var(--teal);
}

.work-nav-next i:after { right: 0; transform: rotate(45deg); }
.work-nav-prev i:after { left: 0;  transform: rotate(-135deg); }

.work-nav:disabled { opacity: .3; cursor: not-allowed; }

@media (hover: hover) {
  .work-nav-next:not(:disabled):hover i { transform: translateX(5px); }
  .work-nav-prev:not(:disabled):hover i { transform: translateX(-5px); }
}

/* =========================================
   CLOSING
   ========================================= */

.work-closing {
  position: relative;
  z-index: 2;
  padding: clamp(80px, 10vw, 140px) 24px clamp(90px, 11vw, 150px);
  text-align: center;
  background: linear-gradient(180deg, #ffffff 0%, var(--tint) 100%);
}

.work-closing-line {
  display: block;
  width: 56px;
  height: 1px;
  margin: 0 auto 28px;
  background: var(--teal);
}

.work-closing-eyebrow {
  margin: 0 0 18px;
  color: var(--teal);
  font-size: 13px;
  letter-spacing: .3em;
  text-transform: uppercase;
}

.work-closing h2 {
  max-width: 780px;
  margin: 0 auto;
  color: var(--ink);
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(36px, 5.4vw, 72px);
  line-height: 1.05;
  letter-spacing: -.02em;
  font-weight: 300;
  text-wrap: balance;
}

.work-closing h2 em { color: var(--teal); }

.work-button {
  display: inline-block;
  margin-top: 42px;
  padding: 18px 44px;
  border: 1px solid var(--ink);
  color: var(--ink);
  background: transparent;
  text-decoration: none;
  font-size: 13px;
  letter-spacing: .18em;
  text-transform: uppercase;
  transition: background .35s ease, color .35s ease, border-color .35s ease;
}

.work-button:hover {
  color: #fff;
  background: var(--teal);
  border-color: var(--teal);
}

/* =========================================
   TABLET
   ========================================= */

@media (max-width: 1000px) {
  .work-hero { padding-left: 36px; padding-right: 36px; }
  .work-paper { padding-left: 36px; padding-right: 36px; }
  .work-current-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .work-controls { align-items: flex-start; flex-direction: column; }
  .work-search { width: 100%; }
  .work-list-head,
  .work-row { grid-template-columns: 90px minmax(0, 1fr) 160px; gap: 22px; }
}

/* =========================================
   MOBILE
   ========================================= */

@media (max-width: 760px) {
  .work-hero {
    padding: calc(48px + var(--nav-pad)) 22px 110px;
  }

  .work-photo {
    width: 100%;
    opacity: .35;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .work-kicker { letter-spacing: .22em; }
  .work-title { font-size: clamp(40px, 12vw, 56px); }
  .work-lede { font-size: 16px; }
  .work-meta { gap: 32px; margin-top: 40px; padding-top: 22px; }
  .work-meta-item strong { font-size: 40px; }
  .work-meta-item span { font-size: 12px; line-height: 1.5; }

  .work-paper {
    margin-top: -40px;
    padding: 48px 20px 70px;
    border-radius: 24px 24px 0 0;
  }

  .work-status-block { margin-bottom: 64px; }
  .work-section-heading { align-items: flex-start; flex-direction: column; gap: 10px; }
  .work-section-count { padding-bottom: 0; }

  .work-current-grid { grid-template-columns: 1fr; gap: 40px; }

  .work-filters { gap: 6px; }
  .work-filter { padding: 9px 15px; font-size: 14px; }

  .work-list-head { display: none; }

  .work-row {
    grid-template-columns: 60px minmax(0, 1fr);
    gap: 14px;
    padding: 26px 0;
  }

  .work-year { font-size: 24px; }
  .work-project strong { font-size: 24px; }
  .work-project small { font-size: 15px; }
  .work-tag { display: none; }
  .work-cat-inline { display: block !important; }

  .work-pager { flex-direction: column-reverse; align-items: stretch; gap: 18px; }
  .work-count { text-align: center; }
  .work-pager-controls { justify-content: space-between; }
  .work-pages { display: none; }
  .work-page-status { display: block; }
  .work-nav { padding: 0; }

  .work-button { width: 100%; max-width: 360px; padding: 18px 20px; }
}

/* ACCESSIBILITY */

@media (forced-colors: active) {
  .work-row,
  .work-current-item,
  .work-section-heading { border-color: CanvasText; }
  .work-nav i { background: CanvasText; }
}

@media (prefers-reduced-motion: reduce) {
  .work-section *,
  .work-section *:before,
  .work-section *:after {
    animation: none !important;
    transition: none !important;
  }
  .work-ready .work-row[data-side],
  .work-ready .work-current-item[data-side] {
    opacity: 1 !important;
    transform: none !important;
  }
}
`;

/* =========================================
   MOTION LAYER
   Slow atmosphere, masked headline reveal,
   scroll reveals, cursor-aware cards.
   transform + opacity only.
   ========================================= */

const motionCss = `
.work-section { --ease-soft: cubic-bezier(.16, 1, .3, 1); }

/* --- Hero: atmosphere --- */
.work-aurora { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.work-aurora i { position: absolute; border-radius: 50%; will-change: transform; }
.work-aurora i:nth-child(1) {
  width: min(60vw, 760px); aspect-ratio: 1; right: -12%; top: -30%;
  background: radial-gradient(circle, rgba(21,158,174,.42), transparent 66%);
  animation: workDriftA 26s ease-in-out infinite alternate;
}
.work-aurora i:nth-child(2) {
  width: min(50vw, 620px); aspect-ratio: 1; left: -14%; bottom: -34%;
  background: radial-gradient(circle, rgba(124,198,211,.24), transparent 66%);
  animation: workDriftB 34s ease-in-out infinite alternate;
}
.work-aurora i:nth-child(3) {
  width: min(40vw, 480px); aspect-ratio: 1; left: 38%; top: 8%;
  background: radial-gradient(circle, rgba(22,64,95,.7), transparent 68%);
  animation: workDriftA 40s ease-in-out infinite alternate-reverse;
}
@keyframes workDriftA { to { transform: translate3d(-7%, 9%, 0) scale(1.16); } }
@keyframes workDriftB { to { transform: translate3d(9%, -8%, 0) scale(1.12); } }

.work-geo {
  position: absolute; right: -10%; top: -8%;
  width: min(72vw, 840px); height: auto;
  fill: none; stroke: var(--aqua); stroke-width: 1; opacity: .15;
  pointer-events: none;
  transform: translate3d(0, calc(var(--sy, 0) * -.1px), 0);
}
.work-geo * { vector-effect: non-scaling-stroke; transform-box: fill-box; transform-origin: center; }
.work-geo .g1 { animation: workSpin 180s linear infinite; }
.work-geo .g2 { opacity: .7; }
.work-geo .g3 { animation: workSpin 140s linear infinite reverse; }
@keyframes workSpin { to { transform: rotate(360deg); } }

/* waves sway very slowly, each at its own pace */
.work-waves path { transform-box: fill-box; animation: workSway 22s ease-in-out infinite alternate; }
.work-waves path:nth-child(2) { animation-duration: 26s; animation-delay: -4s; }
.work-waves path:nth-child(3) { animation-duration: 30s; animation-delay: -8s; }
.work-waves path:nth-child(4) { animation-duration: 34s; animation-delay: -12s; }
.work-waves path:nth-child(5) { animation-duration: 38s; animation-delay: -16s; }
@keyframes workSway { from { transform: translate3d(-2.5%, 0, 0); } to { transform: translate3d(2.5%, 14px, 0); } }

/* hero photo: reveal, then slow drift */
.work-bg-img {
  animation: workPhotoIn 2.4s var(--ease-soft) both, workKen 32s ease-in-out 2.4s infinite alternate;
}
@keyframes workPhotoIn { from { opacity: 0; transform: scale(1.18); } to { opacity: 1; transform: scale(1.08); } }
@keyframes workKen { from { transform: scale(1.08); } to { transform: scale(1.17) translate3d(-1.5%, 1%, 0); } }

/* --- Hero: text sequence --- */
.work-hero-inner {
  transform: translate3d(0, calc(var(--sy, 0) * .1px), 0);
}
.work-section .work-hero-inner > .work-title { animation: none; }
.work-line { display: block; overflow: hidden; padding: 0 .1em .14em 0; margin-bottom: -.14em; }
.work-line > span {
  display: block;
  animation: workLine 1.3s var(--ease-soft) .15s backwards;
}
.work-line:nth-child(2) > span { animation-delay: .32s; }
@keyframes workLine { from { transform: translate3d(0, 112%, 0); } to { transform: none; } }

.work-section .work-title em { color: #8fd6e2; padding: 0 .1em; margin: 0 -.1em; }
@supports ((-webkit-background-clip: text) or (background-clip: text)) {
  .work-section .work-title em {
    background: linear-gradient(100deg, #8fd6e2 0%, #8fd6e2 40%, #fff 50%, #8fd6e2 60%, #8fd6e2 100%);
    background-size: 250% 100%;
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: workShine 11s ease-in-out 1.8s infinite;
  }
}
@keyframes workShine { 0%, 100% { background-position: 100% 0; } 50% { background-position: 0% 0; } }

.work-section .work-hero-inner > .work-lede { animation: workFade 1.2s var(--ease-soft) .8s backwards; }
.work-section .work-hero-inner > .work-meta { animation: workFade 1.2s var(--ease-soft) 1s backwards; border-top-color: transparent; position: relative; }
.work-meta::before {
  content: ""; position: absolute; top: -1px; left: 0; width: 100%; height: 1px;
  background: rgba(255,255,255,.22); transform-origin: left;
  animation: workDraw 1.8s var(--ease-soft) 1.1s backwards;
}
@keyframes workFade { from { opacity: 0; transform: translate3d(0, 22px, 0); } to { opacity: 1; transform: none; } }
@keyframes workDraw { from { transform: scaleX(0); } to { transform: scaleX(1); } }

/* --- Scroll reveals (headings, closing) --- */
.work-ready [data-reveal] {
  opacity: 0; transform: translate3d(0, 26px, 0);
  transition: opacity 1.1s var(--ease-soft), transform 1.1s var(--ease-soft);
  transition-delay: calc(var(--r, 0) * 110ms);
  will-change: opacity, transform;
}
.work-ready [data-reveal][data-in="true"] { opacity: 1; transform: none; }

.work-section-heading { position: relative; }
.work-section-heading::after {
  content: ""; position: absolute; left: 0; bottom: -1px; height: 1px; width: 0;
  background: var(--teal); transition: width 1.6s var(--ease-soft) .35s;
}
.work-section-heading[data-in="true"]::after { width: 96px; }

/* --- Current projects: lifting panel --- */
.work-current-item { isolation: isolate; }
.work-current-item::after {
  content: ""; position: absolute; z-index: -1; inset: 12px -22px -22px; border-radius: 18px;
  background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), rgba(21,158,174,.1), transparent 62%), #fff;
  box-shadow: 0 30px 60px -30px rgba(16,46,73,.35), 0 0 0 1px rgba(16,46,73,.06);
  opacity: 0; transform: translate3d(0, 10px, 0) scale(.985);
  transition: opacity .6s var(--ease-soft), transform .8s var(--ease-soft);
}
.work-current-item h4 { transition: transform .7s var(--ease-soft), color .4s ease; }
.work-status-dot { animation: workPulse 3.4s ease-out infinite; }
@keyframes workPulse {
  0%   { box-shadow: 0 0 0 0 rgba(21,158,174,.35); }
  70%, 100% { box-shadow: 0 0 0 9px rgba(21,158,174,0); }
}

/* --- Completed rows: cursor spotlight, title underline --- */
.work-row { isolation: isolate; }
.work-row::after {
  content: ""; position: absolute; z-index: -1; inset: 0 -14px; border-radius: 14px;
  background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(21,158,174,.09), transparent 65%);
  opacity: 0; transition: opacity .6s ease;
}
.work-project strong {
  width: fit-content; max-width: 100%; padding-bottom: 4px;
  background: linear-gradient(var(--teal), var(--teal)) 0 100% / 0 1px no-repeat;
  transition: color .4s ease, background-size .9s var(--ease-soft);
}
.work-tag { transition: transform .7s var(--ease-soft); }

@media (hover: hover) {
  .work-current-item:hover::after, .work-row:hover::after { opacity: 1; transform: none; }
  .work-current-item:hover h4 { transform: translate3d(6px, 0, 0); color: var(--teal); }
  .work-row:hover .work-project strong { background-size: 100% 1px; }
  .work-row:hover .work-tag { transform: translate3d(-6px, 0, 0); }
}

/* --- Buttons and controls --- */
.work-section .work-button {
  position: relative; overflow: hidden; isolation: isolate;
  transition: color .5s var(--ease-soft), border-color .5s var(--ease-soft), transform .5s var(--ease-soft), box-shadow .5s var(--ease-soft);
}
.work-button::before {
  content: ""; position: absolute; inset: 0; z-index: -1; background: var(--teal);
  transform: translate3d(-101%, 0, 0); transition: transform .65s var(--ease-soft);
}
.work-section .work-button:hover {
  background: transparent; color: #fff; border-color: var(--teal);
  transform: translate3d(0, -2px, 0); box-shadow: 0 16px 30px -16px rgba(21,158,174,.65);
}
.work-button:hover::before { transform: none; }

.work-filter { transition: color .3s ease, background .4s ease, border-color .3s ease, transform .4s var(--ease-soft); }
.work-filter:hover { transform: translate3d(0, -1px, 0); }
.work-filter:active { transform: scale(.97); }
.work-page { transition: color .3s ease, background .3s ease, transform .4s var(--ease-soft); }
.work-page:hover { transform: translate3d(0, -2px, 0); }

/* --- Mobile: lighter atmosphere --- */
@media (max-width: 760px) {
  .work-geo { width: 110vw; right: -35%; opacity: .1; }
  .work-aurora i:nth-child(3) { display: none; }
}

/* --- Network field (hero centrepiece) --- */
.work-net {
  position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;
  -webkit-mask-image: linear-gradient(90deg, rgba(0,0,0,.28) 0%, #000 62%);
  mask-image: linear-gradient(90deg, rgba(0,0,0,.28) 0%, #000 62%);
}
@media (max-width: 760px) {
  .work-net { -webkit-mask-image: none; mask-image: none; opacity: .55; }
}

/* --- Legibility: stronger contrast on every small text --- */
.work-title { text-shadow: 0 2px 36px rgba(11,34,56,.5); }
.work-lede { color: rgba(255,255,255,.92); }
.work-meta-item span { color: rgba(255,255,255,.88); }
.work-meta { flex-wrap: wrap; row-gap: 28px; }
.work-section-kicker, .work-closing-eyebrow, .work-current-top { color: #0e7f8c; }
.work-tag, .work-current-bottom span { color: #2a7f96; }

/* --- Reduced motion: everything visible, nothing moving --- */
@media (prefers-reduced-motion: reduce) {
  .work-line > span { transform: none !important; }
  .work-ready [data-reveal] { opacity: 1 !important; transform: none !important; }
  .work-section .work-title em { background: none; -webkit-text-fill-color: currentColor; }
  .work-hero-inner { transform: none; opacity: 1; }
  .work-geo { transform: none; }
  .work-section-heading::after { width: 96px; }
  .work-meta::before { transform: none; }
  /* Static project content — no hover interactions */
.work-current-item:hover:before,
.work-row:hover:before {
  width: 56px !important;
}

.work-row:hover .work-year {
  transform: none !important;
}

.work-row:hover .work-project strong {
  color: var(--ink) !important;
}

.work-current-item,
.work-row {
  cursor: default !important;
}

/* Remove cursor-follow spotlight */
.work-section .work-paper {
  --pointer-x: 0;
  --pointer-y: 0;
}
  
}
`;
/* =========================================
   LIGHT PAGE BACKGROUND
   The page now sits on a light photo (public/images/pro-bg.webp),
   so the hero switches from white-on-navy to navy-on-light and the
   white sheet becomes a soft frosted panel.
   ========================================= */

const bgCss = `
.work-section {
  /* flip the palette for a dark background */
  --ink: #ffffff;
  --slate: rgba(255,255,255,.78);
  --text: rgba(255,255,255,.84);
  --teal: #5fd0dd;
  --teal-soft: #8fd6e2;
  --line: rgba(255,255,255,.2);
  --tint: rgba(255,255,255,.1);

  background-color: #050f1c; /* matches the dark image while it loads */
  isolation: isolate;
}

/* Background pinned to the viewport: never stretches as the page grows */
.work-section::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(rgba(5,15,28,.45), rgba(5,15,28,.45)),
    url("/images/pro-bg.webp") right center / cover no-repeat;
}

/* Remove overlays and competing backgrounds */
.work-section .work-hero,
.work-section .work-paper,
.work-section .work-closing {
  background: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border-radius: 0;
}

/* Remove decorative effects */
.work-section .work-aurora,
.work-section .work-geo,
.work-section .work-waves,
.work-section .work-net,
.work-section .work-photo,
.work-section .work-bg-tint {
  display: none !important;
}

/* Hardcoded colours that the variables don't reach */
.work-section .work-section-kicker,
.work-section .work-closing-eyebrow,
.work-section .work-current-top { color: var(--teal-soft); }

.work-section .work-tag,
.work-section .work-current-bottom span { color: var(--teal-soft); }

.work-section .work-search::placeholder { color: rgba(255,255,255,.55); }
.work-section .work-search { border-bottom-color: rgba(255,255,255,.4); }

/* Selected filter / page: white pill with dark text */
.work-section .work-filter[aria-pressed="true"],
.work-section .work-page[aria-current="page"] {
  background: #fff;
  color: #0b2238;
  border-color: #fff;
}

/* Hover panel on current projects: dark glass instead of white */
.work-section .work-current-item::after {
  background:
    radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), rgba(21,158,174,.18), transparent 62%),
    rgba(8,24,42,.72);
  box-shadow: 0 30px 60px -30px rgba(0,0,0,.6), 0 0 0 1px rgba(255,255,255,.08);
}

.work-section .work-button:hover { color: #fff; }
/* =========================================
   NO HOVER ON NON-CLICKABLE ITEMS
   ========================================= */
.work-section .work-current-item:hover::after,
.work-section .work-row:hover::after { opacity: 0 !important; }

.work-section .work-current-item:hover h4 { color: var(--ink); }
.work-section .work-row:hover .work-year { transform: none; }
.work-section .work-row:hover .work-project strong {
  color: var(--ink);
  background-size: 0 1px;
}
.work-section .work-row:hover .work-tag { transform: none; }

/* =========================================
   AMBIENT MOTION (always on, no pointer needed)
   ========================================= */

/* 1. A soft teal light travels along the top rule of every row and card */
.work-section .work-row::before,
.work-section .work-current-item::before {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--teal), transparent);
  background-size: 28% 100%;
  background-repeat: no-repeat;
  background-position: -40% 0;
  transition: none;
  animation: workSweep 7s ease-in-out infinite;
}
.work-section .work-row:nth-child(2n)::before { animation-delay: -2s; }
.work-section .work-row:nth-child(3n)::before { animation-delay: -4s; }
.work-section .work-current-item:nth-child(2n)::before { animation-delay: -2.5s; }
.work-section .work-current-item:nth-child(3n)::before { animation-delay: -5s; }

@keyframes workSweep {
  0%   { background-position: -40% 0; }
  60%, 100% { background-position: 140% 0; }
}

/* 2. Years and capability tags drift gently */
.work-section .work-year { animation: workFloat 6s ease-in-out infinite alternate; }
.work-section .work-tag  { animation: workDrift 7s ease-in-out infinite alternate; }
.work-section .work-row:nth-child(2n) .work-year { animation-delay: -2s; }
.work-section .work-row:nth-child(3n) .work-year { animation-delay: -4s; }
.work-section .work-row:nth-child(2n) .work-tag  { animation-delay: -3s; }

@keyframes workFloat { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, -5px, 0); } }
@keyframes workDrift { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-6px, 0, 0); } }

/* 3. Current-project titles breathe, staggered */
.work-section .work-current-item h4 { animation: workFloat 7s ease-in-out infinite alternate; }
.work-section .work-current-item:nth-child(2n) h4 { animation-delay: -2.5s; }
.work-section .work-current-item:nth-child(3n) h4 { animation-delay: -5s; }

/* 4. Heading underline slowly pulses once revealed */
.work-section .work-section-heading[data-in="true"]::after {
  animation: workGrow 5s ease-in-out 2s infinite alternate;
}
@keyframes workGrow { from { width: 96px; } to { width: 180px; } }

@media (prefers-reduced-motion: reduce) {
  .work-section .work-row::before,
  .work-section .work-current-item::before,
  .work-section .work-year,
  .work-section .work-tag,
  .work-section .work-current-item h4,
  .work-section .work-section-heading::after { animation: none !important; }
}
  /* =========================================
   NAVBAR: same dark background, glass style
   (only while this page is open)
   ========================================= */

/* The page behind the nav uses the same image and veil as the section,
   both fixed, so there is no seam between nav and hero */
body.work-dark {
  background:
    linear-gradient(rgba(5,15,28,.45), rgba(5,15,28,.45)),
    url("/images/pro-bg.webp") right center / cover no-repeat fixed,
    #050f1c !important;
}

/* Make the bar itself transparent */
body.work-dark header:not(.work-hero),
body.work-dark [role="banner"],
body.work-dark nav:not(.work-pager) {
  background: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
  border-color: rgba(255,255,255,.14) !important;
}

/* Light text on the nav links */
body.work-dark header:not(.work-hero) a,
body.work-dark [role="banner"] a,
body.work-dark nav:not(.work-pager) a {
  color: #fff !important;
}

/* The pill that holds the menu: dark glass */
body.work-dark header:not(.work-hero) nav,
body.work-dark nav:not(.work-pager) ul {
  background: rgba(255,255,255,.08) !important;
  border-color: rgba(255,255,255,.18) !important;
  backdrop-filter: blur(10px);
}

/* Active "Projects" item */
body.work-dark header:not(.work-hero) nav a[aria-current="page"],
body.work-dark header:not(.work-hero) nav a.active {
  background: rgba(255,255,255,.16) !important;
}
`;

/**
 * Hero centrepiece: a live network. Nodes drift, link when close, react to the
 * cursor, and small packets hop node to node like data crossing a network.
 * Pauses off-screen, static under reduced motion, capped DPR and node count.
 */
function NetworkField() {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    const c: CanvasRenderingContext2D = ctx;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    type N = { x: number; y: number; vx: number; vy: number; r: number };
    type Packet = { a: number; b: number; t0: number; hops: number };

    let w = 0;
    let h = 0;
    let link = 150;
    let raf = 0;
    let last = 0;
    let nextPacket = 0;
    let visible = true;
    let nodes: N[] = [];
    let packets: Packet[] = [];
    const mouse = { x: -9999, y: -9999, on: false };

    const neighbour = (i: number, skip: number) => {
      const n = nodes[i];
      const near: number[] = [];
      for (let j = 0; j < nodes.length; j++) {
        if (j === i || j === skip) continue;
        const dx = nodes[j].x - n.x;
        const dy = nodes[j].y - n.y;
        if (dx * dx + dy * dy < link * link) near.push(j);
      }
      return near.length ? near[Math.floor(Math.random() * near.length)] : -1;
    };

    const draw = (now: number) => {
      const dt = reduce ? 0 : Math.min(48, now - (last || now));
      last = now;
      c.clearRect(0, 0, w, h);

      for (const n of nodes) {
        if (mouse.on) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d < 190 && d > 60) {
            const f = (1 - d / 190) * 0.018 * dt;
            n.x += (dx / d) * f;
            n.y += (dy / d) * f;
          }
        }
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -20) n.x = w + 20;
        else if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        else if (n.y > h + 20) n.y = -20;
      }

      c.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 > link * link) continue;
          const a = 1 - Math.sqrt(d2) / link;
          c.strokeStyle = `rgba(124,198,211,${(a * 0.34).toFixed(3)})`;
          c.beginPath();
          c.moveTo(nodes[i].x, nodes[i].y);
          c.lineTo(nodes[j].x, nodes[j].y);
          c.stroke();
        }
      }

      if (mouse.on) {
        const g = c.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 190);
        g.addColorStop(0, "rgba(21,158,174,.16)");
        g.addColorStop(1, "rgba(21,158,174,0)");
        c.fillStyle = g;
        c.fillRect(mouse.x - 190, mouse.y - 190, 380, 380);

        for (const n of nodes) {
          const d = Math.hypot(mouse.x - n.x, mouse.y - n.y);
          if (d > 190) continue;
          c.strokeStyle = `rgba(143,214,226,${((1 - d / 190) * 0.55).toFixed(3)})`;
          c.beginPath();
          c.moveTo(n.x, n.y);
          c.lineTo(mouse.x, mouse.y);
          c.stroke();
        }
      }

      c.fillStyle = "rgba(190,232,240,.85)";
      for (const n of nodes) {
        c.beginPath();
        c.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        c.fill();
      }

      if (!reduce) {
        if (now > nextPacket && packets.length < 4 && nodes.length) {
          const a = Math.floor(Math.random() * nodes.length);
          const b = neighbour(a, -1);
          if (b >= 0) packets.push({ a, b, t0: now, hops: 2 + Math.floor(Math.random() * 3) });
          nextPacket = now + 700 + Math.random() * 900;
        }

        const spawn: Packet[] = [];
        packets = packets.filter((p) => {
          const t = (now - p.t0) / 1100;
          const A = nodes[p.a];
          const B = nodes[p.b];
          if (!A || !B) return false;
          if (t >= 1) {
            if (p.hops > 0) {
              const next = neighbour(p.b, p.a);
              if (next >= 0) spawn.push({ a: p.b, b: next, t0: now, hops: p.hops - 1 });
            }
            return false;
          }
          const e = t * t * (3 - 2 * t);
          const x = A.x + (B.x - A.x) * e;
          const y = A.y + (B.y - A.y) * e;
          c.fillStyle = "rgba(21,158,174,.28)";
          c.beginPath();
          c.arc(x, y, 7, 0, Math.PI * 2);
          c.fill();
          c.fillStyle = "rgba(255,255,255,.95)";
          c.beginPath();
          c.arc(x, y, 2.2, 0, Math.PI * 2);
          c.fill();
          return true;
        });
        packets.push(...spawn);
      }
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      w = r.width;
      h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      link = w < 760 ? 100 : 150;
      const count = Math.round(Math.min(72, Math.max(22, (w * h) / 20000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.012,
        vy: (Math.random() - 0.5) * 0.012,
        r: Math.random() * 1.4 + 0.8,
      }));
      packets = [];
      if (reduce) draw(0);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      draw(now);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };

    resize();
    if (!reduce) raf = requestAnimationFrame(loop);

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([e]) => {
            visible = e.isIntersecting;
          })
        : null;
    io?.observe(host);

    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(host);

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro?.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="work-net" aria-hidden="true" />;
}

/** Eased count-up used by the hero stats. */
function CountUp({ to }: { to: number }) {
  const [v, setV] = React.useState(0);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !to) {
      setV(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1800);
      setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);

  return <>{v}</>;
}

export default function WorkCarousel({
  style,
  pullUp,
  bgImage = BG_IMAGE,
}: Props) {
  const [apiProjects, setApiProjects] = React.useState<ApiProject[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [apiError, setApiError] = React.useState("");

  const [filter, setFilter] = React.useState("All work");
  const [query, setQuery] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [live, setLive] = React.useState(false);
  const [ready, setReady] = React.useState(false);

  const [pull, setPull] = React.useState(0);
  const [navPad, setNavPad] = React.useState(0);
  const pullRef = React.useRef(0);

  const root = React.useRef<HTMLElement>(null);
  const controlsRef = React.useRef<HTMLDivElement>(null);

  // Fetch projects from Laravel.
  React.useEffect(() => {
    const controller = new AbortController();

    async function fetchProjects() {
      try {
        setLoading(true);
        setApiError("");

        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Unable to load projects (${response.status}).`);
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("The server returned an invalid projects response.");
        }

        setApiProjects(result.data);
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }

        console.error("Projects API error:", error);

        setApiError(
          error instanceof Error
            ? error.message
            : "Unable to load projects. Please try again later."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProjects();

    return () => controller.abort();
  }, []);

  // Reveal section when it enters the viewport.
  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setLive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    if (root.current) observer.observe(root.current);

    return () => observer.disconnect();
  }, []);

  // Close the empty gap between the site nav and this section.
  React.useEffect(() => {
    const apply = (v: number, pad: number) => {
      pullRef.current = v;
      setPull(v);
      setNavPad(pad);
    };

    const findNav = (el: HTMLElement): HTMLElement | null => {
      // 1) anything fixed / sticky sitting at the top of the screen
      const stack = document.elementsFromPoint(window.innerWidth / 2, 6);
      for (const hit of stack) {
        if (el.contains(hit) || hit === document.body || hit === document.documentElement) continue;
        let node: HTMLElement | null = hit as HTMLElement;
        while (node && node !== document.body) {
          const p = getComputedStyle(node).position;
          if (p === "fixed" || p === "sticky") return node;
          node = node.parentElement;
        }
      }
      // 2) a normal in-flow header / nav
      return (
        Array.from(
          document.querySelectorAll<HTMLElement>('header, nav, [role="banner"]')
        ).find((n) => !el.contains(n)) || null
      );
    };

    const measure = () => {
      const el = root.current;
      if (!el) return;

      if (typeof pullUp === "number") {
        apply(pullUp, 0);
        return;
      }

      if (window.scrollY > 2) return; // measure only at the top of the page

      const nav = findNav(el);
      const naturalTop = el.getBoundingClientRect().top + window.scrollY + pullRef.current;

      if (!nav) {
        apply(0, 0);
        return;
      }

      const nr = nav.getBoundingClientRect();
      const p = getComputedStyle(nav).position;
      const overlay = p === "fixed" || p === "sticky";

      if (overlay) {
        // run the hero right up to the top of the screen, keep text clear of the nav
        apply(Math.min(Math.round(Math.max(naturalTop, 0)), 900), Math.round(nr.bottom));
      } else {
        const gap = naturalTop - (nr.bottom + window.scrollY);
        apply(gap > 4 ? Math.min(Math.round(gap), 900) : 0, 0);
      }
    };

    measure();
    const t1 = window.setTimeout(measure, 400);
    const t2 = window.setTimeout(measure, 1500);
    window.addEventListener("load", measure);
    window.addEventListener("resize", measure);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("load", measure);
      window.removeEventListener("resize", measure);
    };
  }, [pullUp]);

  // Separate ongoing and completed projects from the API.
  const ongoingProjects = React.useMemo(
    () => apiProjects.filter((project) => project.status === "ongoing"),
    [apiProjects]
  );

  const completedProjects = React.useMemo(
    () => apiProjects.filter((project) => project.status === "completed"),
    [apiProjects]
  );

  // Apply filters and search to completed projects.
  const q = query.trim().toLowerCase();

  const results = React.useMemo(() => {
    return completedProjects
      .filter((project) => {
        const matchesCategory =
          filter === "All work" ||
          project.category.toLowerCase() === filter.toLowerCase();

        const searchableText = [
          project.title,
          project.client,
          project.category,
          project.description ?? "",
          project.year ?? "",
        ]
          .join(" ")
          .toLowerCase();

        return matchesCategory && (!q || searchableText.includes(q));
      })
      .sort(
        (a, b) =>
          (b.year ?? 0) - (a.year ?? 0) ||
          b.id - a.id
      );
  }, [completedProjects, filter, q]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const startIdx = (current - 1) * PAGE_SIZE;
  const pageItems = results.slice(startIdx, startIdx + PAGE_SIZE);
  const from = results.length ? startIdx + 1 : 0;
  const to = startIdx + pageItems.length;

  // Enable the row reveal only once JS is running (rows stay visible otherwise).
  React.useEffect(() => {
    setReady(true);
  }, []);

  // Scroll reveal for project rows, current projects, headings and closing block.
  // They animate again when you scroll back up past them.
  React.useEffect(() => {
    if (!ready || !root.current) return;

    const rows = Array.from(
      root.current.querySelectorAll<HTMLElement>(
        ".work-row[data-side], .work-current-item[data-side], [data-reveal]"
      )
    );
    if (!rows.length) return;

    if (typeof IntersectionObserver === "undefined") {
      rows.forEach((row) => row.setAttribute("data-in", "true"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            el.setAttribute("data-in", "true");
          } else if (
            entry.rootBounds &&
            entry.boundingClientRect.top >= entry.rootBounds.bottom
          ) {
            // Row is fully below the viewport: reset so it animates on re-entry.
            el.removeAttribute("data-in");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    rows.forEach((row) => observer.observe(row));

    return () => observer.disconnect();
  }, [ready, pageItems, ongoingProjects]);

  const goTo = (n: number) => {
    const next = Math.min(Math.max(1, n), totalPages);

    if (next === current) return;

    setPage(next);

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    requestAnimationFrame(() =>
      controlsRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      })
    );
  };

  // Slow parallax: writes one CSS variable, rAF-throttled, passive listener.
  React.useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty("--sy", String(Math.min(window.scrollY, 900)));
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  // Give the whole page (including the site navbar) the dark look while on this page
React.useEffect(() => {
  document.body.classList.add("work-dark");
  return () => document.body.classList.remove("work-dark");
}, []);

  // Cursor-follow spotlight for project rows and current-project cards.
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;

    const card = (e.target as HTMLElement).closest<HTMLElement>(
      ".work-row, .work-current-item"
    );
    if (!card) return;

    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      ref={root}
      className={`work-section ${serif.variable} ${sans.variable}${live ? " work-live" : ""}${ready ? " work-ready" : ""}`}
      style={{
        ...style,
        width: "100vw",
        maxWidth: "100vw",
        marginLeft: "calc(50% - 50vw)",
        marginTop: pull ? -pull : undefined,
        ["--nav-pad" as any]: `${navPad}px`,
        height: "auto",
        minHeight: "100svh",
      }}
      aria-label="Projects"
    >
      <style>{css + motionCss + bgCss}</style>

      {/* ========== HERO ========== */}
      <header className="work-hero">
        {bgImage ? (
          <div className="work-photo" aria-hidden="true">
            <div
              className="work-bg-img"
              style={{ backgroundImage: `url("${bgImage}")` }}
            />
            <div className="work-bg-tint" />
          </div>
        ) : null}

        {/* fine flowing lines, echoing the waves in the BeOnline logo */}
        <svg
          className="work-waves"
          viewBox="0 0 1200 640"
          preserveAspectRatio="xMaxYMid slice"
          aria-hidden="true"
        >
          <path d="M-40 470C170 350 330 560 580 440S960 300 1260 400" />
          <path d="M-40 510C170 390 330 600 580 480S960 340 1260 440" />
          <path d="M-40 550C170 430 330 640 580 520S960 380 1260 480" />
          <path d="M-40 590C170 470 330 680 580 560S960 420 1260 520" />
          <path d="M-40 630C170 510 330 720 580 600S960 460 1260 560" />
        </svg>

        {/* slow atmospheric light */}
        <div className="work-aurora" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>

        {/* slow-turning geometric outlines */}
        <svg className="work-geo" viewBox="0 0 800 800" aria-hidden="true">
          <polygon
            className="g1"
            points="400,60 690,230 690,570 400,740 110,570 110,230"
          />
          <circle className="g2" cx="400" cy="400" r="250" />
          <rect className="g3" x="250" y="250" width="300" height="300" />
        </svg>

        {/* live network: nodes, links, data packets, cursor interaction */}
     

        <div className="work-hero-inner">
          <h2 className="work-title">
            <span className="work-line">
              <span>From Vision to</span>
            </span>
            <span className="work-line">
              <span>
                <em>Delivery</em>.
              </span>
            </span>
          </h2>

          <p className="work-lede">
            Explore our ongoing engagements and completed work across
            networking, cybersecurity, cloud, servers and data center infrastructure.
          </p>

          <div className="work-meta">
            <div className="work-meta-item">
              <strong>
                <p>15+</p>
              </strong>
              <span>Project experience in Ethiopia</span>
            </div>
            <div className="work-meta-item">
              <strong>
                {loading ? "—" : <CountUp to={completedProjects.length} />}
              </strong>
              <span>Projects completed</span>
            </div>
            <div className="work-meta-item">
              <strong>
                {loading ? "—" : <CountUp to={ongoingProjects.length} />}
              </strong>
              <span>Engagements in progress</span>
            </div>
          </div>
        </div>
      </header>

      {/* ========== PAPER SHEET: PROJECTS ========== */}
      <div className="work-paper" onPointerMove={onPointerMove}>
        <div className="work-inner">
          {/* CURRENT PROJECTS */}
          <section
            className="work-status-block"
            aria-labelledby="ongoing-heading"
          >
            <div className="work-section-heading" data-reveal>
              <div>
                <span className="work-section-kicker">In progress</span>
                <h3 id="ongoing-heading">Current projects</h3>
              </div>

              <span className="work-section-count">
                {loading
                  ? "Loading..."
                  : `${String(ongoingProjects.length).padStart(2, "0")} engagements`}
              </span>
            </div>

            {loading ? (
              <div className="work-empty">Loading current projects...</div>
            ) : apiError ? (
              <div className="work-empty">
                Current projects are temporarily unavailable.
              </div>
            ) : ongoingProjects.length > 0 ? (
              <div className="work-current-grid">
                {ongoingProjects.map((project, i) => (
                  <article
                    className="work-current-item"
                    key={project.id}
                    data-side="up"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <div className="work-current-top">
                      <span className="work-status-dot" />
                      <span>Ongoing</span>
                    </div>

                    <h4>{project.title}</h4>

                    <p>{project.description || "Project in progress."}</p>

                    <div className="work-current-bottom">
                      <strong>{project.client}</strong>
                      <span>{project.category}</span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="work-empty">
                There are currently no ongoing projects.
              </div>
            )}
          </section>

          {/* COMPLETED PROJECTS */}
          <section
            className="work-archive"
            aria-labelledby="archive-heading"
          >
            <div
              className="work-section-heading work-archive-heading"
              data-reveal
            >
              <div>
                <span className="work-section-kicker">Our track record</span>
                <h3 id="archive-heading">Completed projects</h3>
              </div>

              <span className="work-section-count">
                {loading
                  ? "Loading..."
                  : `${completedProjects.length} projects`}
              </span>
            </div>

            <div className="work-controls" ref={controlsRef}>
              <div
                className="work-filters"
                role="group"
                aria-label="Filter projects"
              >
                {filters.map((item) => (
                  <button
                    key={item}
                    className="work-filter"
                    type="button"
                    aria-pressed={filter === item}
                    onClick={() => {
                      setFilter(item);
                      setPage(1);
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <input
                className="work-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search projects or clients"
                aria-label="Search projects or clients"
              />
            </div>

            <p className="work-sr-only" role="status">
              {loading
                ? "Loading projects"
                : results.length
                  ? `Showing ${from} to ${to} of ${results.length} projects`
                  : "No projects found"}
            </p>

            <div className="work-list-head" aria-hidden="true">
              <span>Year</span>
              <span>Project / organization</span>
              <span>Capability</span>
            </div>

            <div className="work-rows">
              {loading ? (
                <div className="work-empty">Loading completed projects...</div>
              ) : apiError ? (
                <div className="work-empty">
                  Unable to load projects. Please refresh the page or try again later.
                </div>
              ) : pageItems.length > 0 ? (
                pageItems.map((project, index) => (
                  <div
                    className="work-row"
                    key={project.id}
                    data-side={index % 2 === 0 ? "left" : "right"}
                    style={{ "--d": `${(index % 3) * 80}ms` } as React.CSSProperties}
                  >
                    <span className="work-year">
                      {project.year ?? "—"}
                    </span>

                    <div className="work-project">
                      <strong>{project.title}</strong>

                      <small>
                        {project.description || ""}
                      </small>

                      <span>{project.client}</span>

                      <span className="work-cat-inline">
                        {project.category}
                      </span>
                    </div>

                    <span className="work-tag">
                      {project.category}
                    </span>
                  </div>
                ))
              ) : (
                <div className="work-empty">
                  {results.length === 0 && completedProjects.length > 0
                    ? "No projects match that search."
                    : "No completed projects available."}
                </div>
              )}
            </div>

            {!loading && !apiError && results.length > 0 && (
              <nav
                className="work-pager"
                aria-label="Projects pagination"
              >
                <p className="work-count">
                  Showing{" "}
                  <b>
                    {from}–{to}
                  </b>{" "}
                  of <b>{results.length}</b>
                </p>

                {totalPages > 1 && (
                  <div className="work-pager-controls">
                    <button
                      type="button"
                      className="work-nav work-nav-prev"
                      onClick={() => goTo(current - 1)}
                      disabled={current === 1}
                      aria-label="Previous page"
                    >
                      <i aria-hidden="true" />
                      Prev
                    </button>

                    <div className="work-pages">
                      {pageList(current, totalPages).map((n, idx) =>
                        n === "gap" ? (
                          <span
                            key={`gap-${idx}`}
                            className="work-gap"
                            aria-hidden="true"
                          >
                            …
                          </span>
                        ) : (
                          <button
                            key={n}
                            type="button"
                            className="work-page"
                            onClick={() => goTo(n)}
                            aria-label={`Page ${n}`}
                            aria-current={
                              n === current ? "page" : undefined
                            }
                          >
                            {n}
                          </button>
                        )
                      )}
                    </div>

                    <span className="work-page-status" aria-hidden="true">
                      {current} / {totalPages}
                    </span>

                    <button
                      type="button"
                      className="work-nav work-nav-next"
                      onClick={() => goTo(current + 1)}
                      disabled={current === totalPages}
                      aria-label="Next page"
                    >
                      Next
                      <i aria-hidden="true" />
                    </button>
                  </div>
                )}
              </nav>
            )}
          </section>
        </div>
      </div>

      {/* ========== CLOSING ========== */}
      <footer className="work-closing">
        <span
          className="work-closing-line"
          aria-hidden="true"
          data-reveal
          style={{ "--r": 0 } as React.CSSProperties}
        />
        <p
          className="work-closing-eyebrow"
          data-reveal
          style={{ "--r": 1 } as React.CSSProperties}
        >
          Your next project
        </p>
        <h2 data-reveal style={{ "--r": 2 } as React.CSSProperties}>
          Let’s build what <em>comes next</em>.
        </h2>
        <div data-reveal style={{ "--r": 3 } as React.CSSProperties}>
          <a href="/contact" className="work-button">
            Talk to an Engineer
          </a>
        </div>
      </footer>
    </section>
  );
}
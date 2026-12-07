"use client";

import * as React from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { addPropertyControls, ControlType } from "@/deframer";

/* Elegant type pairing (same as the Services, Our Work and Partners pages) */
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

interface Props {
  heading?: string;
  description?: string;
  certificate?: string;
  certificateFit?: "contain" | "cover";
  certificateHeight?: number;
  backgroundImage?: string;
  style?: React.CSSProperties;
}

/* BeOnline logo palette: deep navy, teal, soft aqua */
const C = {
  navy: "#102E49",
  slate: "#3D5A73",
  teal: "#159EAE",
  tealDeep: "#0E7F8C",
  aqua: "#7CC6D3",
  tint: "#E6F3F6",
  background: "#F3F9FB",
  white: "#FFFFFF",
  text: "#4A6070",
  muted: "#66788A",
  border: "rgba(16, 46, 73, 0.14)",
};

export default function BeOnlineNews(
  props: Props & {
    [
      DefaultPropKey in "heading" | "description" | "certificate" | "certificateFit" | "certificateHeight" | "backgroundImage"
    ]-?: Props[DefaultPropKey] extends infer DefaultPropValue
      ? DefaultPropValue extends undefined
        ? never
        : DefaultPropValue
      : never;
  },
) {
  const styles = `
        .bo-news, .bo-news * {
            box-sizing: border-box;
        }

        .bo-news {
            width: 100%;
            padding: 84px 28px 80px;
            background: ${C.background};
            color: ${C.navy};
            font-family: var(--font-sans), Jost, "Helvetica Neue", Arial, sans-serif;
            font-weight: 300;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
            text-rendering: optimizeLegibility;
            position: relative;
            isolation: isolate;
        }

        /* Full-bleed background photo (public/images/news.jpeg) */
        .bo-news::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -2;
            background: var(--bo-news-img, none) center / cover no-repeat;
            pointer-events: none;
        }

        /* Light veil so the dark text stays readable over the photo */
        .bo-news::after {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background: linear-gradient(
                180deg,
                rgba(243, 249, 251, .92) 0%,
                rgba(243, 249, 251, .72) 38%,
                rgba(243, 249, 251, .84) 100%
            );
            pointer-events: none;
        }

        .bo-news-inner {
            position: relative;
            max-width: 1180px;
            margin: 0 auto;
        }

        /* ---------- Intro ---------- */

        .bo-news-hero {
            max-width: 760px;
            margin: 0 auto 56px;
            text-align: center;
        }

        .bo-news-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 14px;
            margin-bottom: 22px;
            color: ${C.tealDeep};
            font-size: 12px;
            font-weight: 400;
            letter-spacing: .28em;
            text-transform: uppercase;
        }

        .bo-news-eyebrow::before,
        .bo-news-eyebrow::after {
            content: "";
            width: 28px;
            height: 1px;
            background: ${C.teal};
        }

        .bo-news-heading {
            margin: 0 0 22px;
            color: ${C.navy};
            font-family: var(--font-serif), "Cormorant Garamond", Georgia, "Times New Roman", serif;
            font-size: clamp(42px, 5.4vw, 66px);
            font-weight: 300;
            line-height: 1.04;
            letter-spacing: -.015em;
        }

        .bo-news-description {
            max-width: 600px;
            margin: 0 auto;
            color: ${C.text};
            font-size: 16px;
            font-weight: 300;
            line-height: 1.8;
        }

        /* ---------- Featured story ---------- */

        .bo-news-featured {
            display: grid;
            grid-template-columns: 0.92fr 1.08fr;
            min-height: 360px;
            overflow: hidden;
            border: 1px solid ${C.border};
            border-radius: 6px;
            background: ${C.white};
            transition: border-color .3s ease;
        }

        .bo-news-featured:hover {
            border-color: ${C.navy};
        }

        .bo-news-visual {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-width: 0;
            min-height: 320px;
            padding: 28px;
            overflow: hidden;
            background: ${C.tint};
            border-right: 1px solid ${C.border};
        }

        .bo-news-certificate {
            position: relative;
            display: block;
            width: 100%;
            height: 100%;
            min-height: 220px;
            max-height: 420px;
            border: 1px solid ${C.border};
            border-radius: 3px;
            background: ${C.white};
        }

        .bo-news-brand {
            color: ${C.slate};
            font-size: 12px;
            font-weight: 400;
            letter-spacing: .24em;
            text-align: center;
            text-transform: uppercase;
        }

        .bo-news-platinum {
            margin-top: 22px;
            color: ${C.navy};
            font-family: var(--font-serif), "Cormorant Garamond", Georgia, serif;
            font-size: clamp(42px, 4.6vw, 60px);
            font-style: italic;
            font-weight: 300;
            line-height: 1.02;
            text-align: center;
        }

        .bo-news-partner {
            margin-top: 10px;
            color: ${C.slate};
            font-size: 12px;
            font-weight: 400;
            letter-spacing: .3em;
            text-align: center;
            text-transform: uppercase;
        }

        .bo-news-accent {
            width: 56px;
            height: 1px;
            margin-top: 24px;
            background: ${C.teal};
        }

        .bo-news-content {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            min-width: 0;
            padding: 46px 44px;
        }

        .bo-news-meta {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 14px;
            margin-bottom: 22px;
        }

        .bo-news-badge {
            display: inline-flex;
            align-items: center;
            padding: 6px 12px;
            border: 1px solid ${C.teal};
            border-radius: 999px;
            background: transparent;
            color: ${C.tealDeep};
            font-size: 11px;
            font-weight: 400;
            letter-spacing: .16em;
            text-transform: uppercase;
        }

        .bo-news-category {
            color: ${C.muted};
            font-family: var(--font-serif), "Cormorant Garamond", Georgia, serif;
            font-size: 17px;
            font-style: italic;
            font-weight: 400;
        }

        .bo-news-story-title {
            margin: 0 0 18px;
            color: ${C.navy};
            font-family: var(--font-serif), "Cormorant Garamond", Georgia, serif;
            font-size: clamp(30px, 3.2vw, 42px);
            font-weight: 400;
            line-height: 1.12;
            letter-spacing: -.01em;
        }

        .bo-news-story-description {
            margin: 0;
            color: ${C.text};
            font-size: 15.5px;
            font-weight: 300;
            line-height: 1.85;
        }

        /* ---------- More news ---------- */

        .bo-news-section-title {
            display: block;
            margin: 64px 0 12px;
            padding-top: 28px;
            border-top: 1px solid ${C.border};
            color: ${C.navy};
            font-family: var(--font-serif), "Cormorant Garamond", Georgia, serif;
            font-size: clamp(30px, 3.4vw, 40px);
            font-weight: 300;
            line-height: 1.12;
            letter-spacing: -.01em;
        }

        .bo-news-section-description {
            margin: 0;
            color: ${C.text};
            font-size: 15.5px;
            font-weight: 300;
            line-height: 1.8;
        }

        .bo-news-empty {
            margin-top: 26px;
            padding: 28px;
            border: 1px solid ${C.border};
            border-radius: 6px;
            background: ${C.white};
            color: ${C.muted};
            font-family: var(--font-serif), "Cormorant Garamond", Georgia, serif;
            font-size: 19px;
            font-style: italic;
            font-weight: 400;
            line-height: 1.6;
            text-align: center;
        }

        /* ---------- Responsive ---------- */

        @media (max-width: 800px) {
            .bo-news-featured {
                grid-template-columns: 1fr;
            }

            .bo-news-visual {
                min-height: 270px;
                border-right: 0;
                border-bottom: 1px solid ${C.border};
            }

            .bo-news-content {
                padding: 34px 30px;
            }
        }

        @media (max-width: 560px) {
            .bo-news {
                padding: 56px 17px 46px;
            }

            .bo-news-hero {
                margin-bottom: 36px;
            }

            .bo-news-heading {
                font-size: clamp(38px, 10vw, 48px);
            }

            .bo-news-description {
                font-size: 15px;
            }

            .bo-news-visual {
                min-height: 235px;
                padding: 20px;
            }

            .bo-news-content {
                padding: 28px 22px;
            }

            .bo-news-story-title {
                font-size: 31px;
            }

            .bo-news-section-title {
                margin-top: 44px;
                font-size: 29px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .bo-news * {
                transition: none !important;
            }
        }
    `;

  return (
    <div
      className={`bo-news ${serif.variable} ${sans.variable}`}
      style={
        {
          ...props.style,
          "--bo-news-img": props.backgroundImage ? `url("${props.backgroundImage}")` : "none",
        } as React.CSSProperties
      }
    >
      <style>{styles}</style>

      <div className="bo-news-inner">
        <header className="bo-news-hero">
          <div className="bo-news-eyebrow">BeOnline Updates</div>

          <h1 className="bo-news-heading">{props.heading}</h1>

          <p className="bo-news-description">{props.description}</p>
        </header>

        <article className="bo-news-featured">
          <div
            className="bo-news-visual"
            style={{
              minHeight: props.certificate ? props.certificateHeight : undefined,
            }}
          >
            {props.certificate ? (
              <img
                src={props.certificate}
                alt="BeOnline Kaspersky Platinum Partner Certificate"
                className="bo-news-certificate"
                style={{
                  height: props.certificateHeight,
                  maxHeight: "100%",
                  objectFit: props.certificateFit,
                }}
              />
            ) : (
              <>
                <div className="bo-news-brand">BeOnline × Kaspersky</div>
                <div className="bo-news-platinum">Platinum</div>
                <div className="bo-news-partner">Partner</div>
                <div className="bo-news-accent" />
              </>
            )}
          </div>

          <div className="bo-news-content">
            <div className="bo-news-meta">
              <span className="bo-news-badge">Announcement</span>
              <span className="bo-news-category">Partner Milestone</span>
            </div>

            <h2 className="bo-news-story-title">BeOnline Achieves Platinum Partner Status with Kaspersky</h2>

            <p className="bo-news-story-description">
              We are pleased to announce that BeOnline ICT Solutions PLC has achieved Platinum Partner status
              with Kaspersky. This milestone reflects our commitment to delivering trusted cybersecurity
              solutions and helping organizations strengthen their security posture.
            </p>
          </div>
        </article>

        <section>
          <h2 className="bo-news-section-title">More from BeOnline</h2>

          <p className="bo-news-section-description">
            Stay informed about our company announcements, partnerships, and milestones.
          </p>

          <div className="bo-news-empty">
            More news and announcements will be published here as they become available.
          </div>
        </section>
      </div>
    </div>
  );
}

BeOnlineNews.defaultProps = {
  heading: "News & Announcements",
  description: "Discover the latest news, partnerships, and milestones from BeOnline ICT Solutions.",
  certificate: "",
  certificateFit: "contain",
  certificateHeight: 320,
  backgroundImage: "/images/news.jpeg",
} as Partial<Props>;

addPropertyControls(BeOnlineNews, {
  heading: {
    type: ControlType.String,
    title: "Heading",
    defaultValue: "News & Announcements",
  },
  description: {
    type: ControlType.String,
    title: "Description",
    defaultValue: "Discover the latest news, partnerships, and milestones from BeOnline ICT Solutions.",
    displayTextArea: true,
  },
  certificate: {
    type: ControlType.Image,
    title: "Certificate",
  },
  certificateFit: {
    type: ControlType.Enum,
    title: "Image Fit",
    options: ["contain", "cover"],
    optionTitles: ["Show Full Image", "Fill / Crop"],
    defaultValue: "contain",
  },
  backgroundImage: {
    type: ControlType.Image,
    title: "Background",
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
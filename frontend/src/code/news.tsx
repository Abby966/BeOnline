"use client";

import * as React from "react";
import { addPropertyControls, ControlType } from "@/deframer";

interface Props {
  heading?: string;
  description?: string;
  certificate?: string;
  certificateFit?: "contain" | "cover";
  certificateHeight?: number;
  style?: React.CSSProperties;
}

const C = {
  navy: "#102E49",
  teal: "#159EAE",
  cyan: "#35C7CF",
  background: "#F7FAFC",
  white: "#FFFFFF",
  text: "#496273",
  muted: "#718596",
  border: "#DCE8ED",
};

export default function BeOnlineNews(
  props: Props & {
    [
      DefaultPropKey in "heading" | "description" | "certificate" | "certificateFit" | "certificateHeight"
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
            padding: 76px 28px 70px;
            background: ${C.background};
            color: ${C.navy};
            font-family: Inter, sans-serif;
        }

        .bo-news-inner {
            max-width: 1180px;
            margin: 0 auto;
        }

        .bo-news-hero {
            max-width: 790px;
            margin: 0 auto 52px;
            text-align: center;
        }

        .bo-news-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 9px;
            margin-bottom: 20px;
            color: ${C.teal};
            font-size: 12px;
            font-weight: 400;
            letter-spacing: 1.8px;
            text-transform: uppercase;
        }

        .bo-news-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: ${C.cyan};
        }

        .bo-news-heading {
            margin: 0 0 20px;
            color: ${C.navy};
            font-family: "Times New Roman", Times, serif;
            font-size: clamp(42px, 5.5vw, 64px);
            font-weight: 500;
            line-height: 1.1;
            letter-spacing: -0.7px;
        }

        .bo-news-description {
            max-width: 650px;
            margin: 0 auto;
            color: ${C.text};
            font-size: 15px;
            font-weight: 400;
            line-height: 1.85;
        }

        .bo-news-featured {
            display: grid;
            grid-template-columns: 0.92fr 1.08fr;
            min-height: 365px;
            overflow: hidden;
            border: 1px solid ${C.border};
            border-radius: 16px;
            background: ${C.white};
            box-shadow: 0 12px 40px rgba(16, 46, 73, 0.035);
        }

        .bo-news-visual {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-width: 0;
            min-height: 320px;
            padding: 30px;
            overflow: hidden;
            background: ${C.navy};
        }

        .bo-news-visual::before {
            content: "";
            position: absolute;
            width: 300px;
            height: 300px;
            right: -120px;
            top: -100px;
            border: 1px solid rgba(53, 199, 207, 0.3);
            border-radius: 50%;
            pointer-events: none;
        }

        .bo-news-visual::after {
            content: "";
            position: absolute;
            width: 230px;
            height: 230px;
            left: -100px;
            bottom: -120px;
            border: 1px solid rgba(53, 199, 207, 0.22);
            border-radius: 50%;
            pointer-events: none;
        }

        .bo-news-certificate {
            position: relative;
            z-index: 2;
            display: block;
            width: 100%;
            height: 100%;
            min-height: 220px;
            max-height: 420px;
            border-radius: 4px;
            background: ${C.white};
        }

        .bo-news-brand {
            position: relative;
            z-index: 1;
            color: ${C.white};
            font-size: 12px;
            font-weight: 400;
            letter-spacing: 2.6px;
            text-align: center;
        }

        .bo-news-platinum {
            position: relative;
            z-index: 1;
            margin-top: 26px;
            color: ${C.cyan};
            font-family: "Times New Roman", Times, serif;
            font-size: clamp(38px, 4.5vw, 58px);
            font-weight: 400;
            line-height: 1.05;
            text-align: center;
        }

        .bo-news-partner {
            position: relative;
            z-index: 1;
            margin-top: 10px;
            color: ${C.white};
            font-size: 12px;
            font-weight: 400;
            letter-spacing: 3px;
            text-align: center;
        }

        .bo-news-accent {
            position: relative;
            z-index: 1;
            width: 56px;
            height: 2px;
            margin-top: 24px;
            background: ${C.teal};
        }

        .bo-news-content {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            min-width: 0;
            padding: 44px 42px;
        }

        .bo-news-meta {
            display: flex;
            align-items: center;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 22px;
        }

        .bo-news-badge {
            display: inline-flex;
            align-items: center;
            padding: 7px 11px;
            border: 1px solid rgba(21, 158, 174, 0.25);
            border-radius: 999px;
            background: rgba(21, 158, 174, 0.07);
            color: ${C.teal};
            font-size: 10px;
            font-weight: 400;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .bo-news-category {
            color: ${C.muted};
            font-size: 12px;
            font-weight: 400;
        }

        .bo-news-story-title {
            margin: 0 0 18px;
            color: ${C.navy};
            font-family: "Times New Roman", Times, serif;
            font-size: clamp(28px, 3vw, 39px);
            font-weight: 500;
            line-height: 1.18;
            letter-spacing: -0.3px;
        }

        .bo-news-story-description {
            margin: 0;
            color: ${C.text};
            font-size: 14px;
            font-weight: 400;
            line-height: 1.9;
        }

        .bo-news-section-title {
            margin: 60px 0 12px;
            color: ${C.navy};
            font-family: "Times New Roman", Times, serif;
            font-size: 31px;
            font-weight: 500;
            line-height: 1.25;
        }

        .bo-news-section-description {
            margin: 0;
            color: ${C.text};
            font-size: 14px;
            font-weight: 400;
            line-height: 1.8;
        }

        .bo-news-empty {
            margin-top: 25px;
            padding: 25px;
            border: 1px dashed ${C.border};
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.6);
            color: ${C.muted};
            font-size: 13px;
            font-weight: 400;
            line-height: 1.8;
            text-align: center;
        }

        @media (max-width: 800px) {
            .bo-news-featured {
                grid-template-columns: 1fr;
            }

            .bo-news-visual {
                min-height: 270px;
            }

            .bo-news-content {
                padding: 34px 30px;
            }
        }

        @media (max-width: 560px) {
            .bo-news {
                padding: 52px 17px 42px;
            }

            .bo-news-hero {
                margin-bottom: 34px;
            }

            .bo-news-heading {
                font-size: clamp(38px, 10vw, 48px);
            }

            .bo-news-description {
                font-size: 14px;
            }

            .bo-news-visual {
                min-height: 235px;
                padding: 22px;
            }

            .bo-news-content {
                padding: 27px 22px;
            }

            .bo-news-story-title {
                font-size: 31px;
            }

            .bo-news-section-title {
                margin-top: 42px;
                font-size: 27px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .bo-news * {
                transition: none !important;
            }
        }
    `;

  return (
    <div className="bo-news" style={props.style}>
      <style>{styles}</style>

      <div className="bo-news-inner">
        <header className="bo-news-hero">
          <div className="bo-news-eyebrow">
            <span className="bo-news-dot" />
            BeOnline Updates
          </div>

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

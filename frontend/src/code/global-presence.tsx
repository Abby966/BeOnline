"use client";

import * as React from "react";
import { addPropertyControls, ControlType } from "@/deframer";

interface Props {
  mapImage?: string;
  heading?: string;
  description?: string;
  mapWidth?: number;
  showPins?: boolean;
  showLabels?: boolean;
  usX?: number;
  usY?: number;
  middleEastX?: number;
  middleEastY?: number;
  ethiopiaX?: number;
  ethiopiaY?: number;
  style?: React.CSSProperties;
}

export default function GlobalPresenceMap(
  props: Props & {
    [
      DefaultPropKey in
        | "mapImage"
        | "heading"
        | "description"
        | "mapWidth"
        | "showPins"
        | "showLabels"
        | "usX"
        | "usY"
        | "middleEastX"
        | "middleEastY"
        | "ethiopiaX"
        | "ethiopiaY"
    ]-?: Props[DefaultPropKey] extends infer DefaultPropValue
      ? DefaultPropValue extends undefined
        ? never
        : DefaultPropValue
      : never;
  },
) {
  const {
    mapImage,
    heading,
    description,
    mapWidth,
    showPins,
    showLabels,
    usX,
    usY,
    middleEastX,
    middleEastY,
    ethiopiaX,
    ethiopiaY,
    style,
  } = props;

  const locations = [
    { x: usX, y: usY, id: "us", name: "United States" },
    {
      x: middleEastX,
      y: middleEastY,
      id: "middle-east",
      name: "Middle East",
    },
    { x: ethiopiaX, y: ethiopiaY, id: "ethiopia", name: "Ethiopia" },
  ];

  return (
    <section className="gp-section" style={style}>
      <style>{`
                .gp-section {
                    width: 100%;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 20px;
                    padding: 12px 20px;
                }

                .gp-copy {
                    width: 100%;
                    max-width: 720px;
                    text-align: center;
                    margin: 0 auto;
                }

                .gp-heading {
                    margin: 0 0 12px;
                    color: #102E49;
                    font-family: Inter, Arial, sans-serif;
                    font-size: clamp(25px, 3vw, 38px);
                    font-weight: 700;
                    line-height: 1.2;
                    letter-spacing: -0.035em;
                }

                .gp-description {
                    margin: 0 auto;
                    max-width: 650px;
                    color: #526879;
                    font-family: Inter, Arial, sans-serif;
                    font-size: 15px;
                    line-height: 1.8;
                }

                .gp-map-frame {
                    position: relative;
                    width: min(100%, var(--gp-map-width));
                    margin: 0 auto;
                    overflow: visible;
                    isolation: isolate;
                }

                .gp-map-image {
                    display: block;
                    width: 100%;
                    height: auto;
                    object-fit: contain;
                }

                .gp-map-placeholder {
                    width: 100%;
                    min-height: 180px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    padding: 24px;
                    box-sizing: border-box;
                    border: 1px dashed #159EAE;
                    border-radius: 12px;
                    color: #102E49;
                    background: #F3FAFC;
                    font: 500 14px/1.6 Inter, Arial, sans-serif;
                }

                .gp-location {
                    position: absolute;
                    z-index: 2;
                    transform: translate(-50%, -50%);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 7px;
                    pointer-events: none;
                }

                .gp-pin {
                    display: block;
                    position: relative;
                    flex-shrink: 0;
                    width: 12px;
                    height: 12px;
                    border-radius: 50%;
                    background: #35C7CF;
                    border: 2px solid #FFFFFF;
                    box-shadow:
                        0 0 0 3px rgba(21, 158, 174, 0.22),
                        0 2px 8px rgba(16, 46, 73, 0.22);
                }

                .gp-pin::after {
                    content: "";
                    position: absolute;
                    inset: -5px;
                    border: 1px solid rgba(53, 199, 207, 0.8);
                    border-radius: 50%;
                    animation: gp-pulse 2s ease-out infinite;
                }

                .gp-label {
                    display: inline-block;
                    white-space: nowrap;
                    background: #102E49;
                    color: #FFFFFF;
                    border: 1px solid rgba(53, 199, 207, 0.45);
                    border-radius: 5px;
                    padding: 5px 7px;
                    font-family: Inter, Arial, sans-serif;
                    font-size: 10px;
                    font-weight: 600;
                    line-height: 1.2;
                    box-shadow: 0 3px 10px rgba(16, 46, 73, 0.15);
                }

                @keyframes gp-pulse {
                    0% { transform: scale(0.7); opacity: 0.9; }
                    100% { transform: scale(1.8); opacity: 0; }
                }

                @media (max-width: 600px) {
                    .gp-section {
                        gap: 14px;
                        padding: 8px 12px;
                    }

                    .gp-description {
                        font-size: 13px;
                        line-height: 1.7;
                    }

                    .gp-label {
                        font-size: 8px;
                        padding: 4px 5px;
                    }

                    .gp-location {
                        gap: 5px;
                    }

                    .gp-pin {
                        width: 9px;
                        height: 9px;
                        border-width: 2px;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .gp-pin::after { animation: none; }
                }
            `}</style>

      <div className="gp-copy">
        <h2 className="gp-heading">{heading}</h2>
        <p className="gp-description">{description}</p>
      </div>

      <div
        className="gp-map-frame"
        style={
          {
            "--gp-map-width": `${mapWidth}px`,
          } as React.CSSProperties
        }
      >
        {mapImage ? (
          <img className="gp-map-image" src={mapImage} alt="World map illustrating BeOnline's global reach" />
        ) : (
          <div className="gp-map-placeholder">
            Upload your world map using the Map Image setting in the Framer properties panel.
          </div>
        )}

        {mapImage &&
          showPins &&
          locations.map((location) => (
            <div
              key={location.id}
              className="gp-location"
              style={{
                left: `${location.x}%`,
                top: `${location.y}%`,
              }}
            >
              <span className="gp-pin" />
              {showLabels && <span className="gp-label">{location.name}</span>}
            </div>
          ))}
      </div>
    </section>
  );
}

GlobalPresenceMap.defaultProps = {
  mapImage: "",
  heading: "Our Global Presence",
  description:
    "Bringing trusted technologies and expertise to businesses across Ethiopia, the Middle East, the United States, and beyond.",
  mapWidth: 250,
  showPins: true,
  showLabels: true,
  usX: 23,
  usY: 37,
  middleEastX: 56,
  middleEastY: 43,
  ethiopiaX: 58,
  ethiopiaY: 51,
} as Partial<Props>;

addPropertyControls(GlobalPresenceMap, {
  mapImage: {
    type: ControlType.Image,
    title: "Map Image",
  },
  heading: {
    type: ControlType.String,
    title: "Heading",
    defaultValue: "Our Global Presence",
  },
  description: {
    type: ControlType.String,
    title: "Description",
    defaultValue:
      "Bringing trusted technologies and expertise to businesses across Ethiopia, the Middle East, the United States, and beyond.",
    displayTextArea: true,
  },
  mapWidth: {
    type: ControlType.Number,
    title: "Map Width",
    min: 250,
    max: 1200,
    step: 25,
    defaultValue: 250,
  },
  showPins: {
    type: ControlType.Boolean,
    title: "Show Pins",
    defaultValue: true,
  },
  showLabels: {
    type: ControlType.Boolean,
    title: "Show Names",
    defaultValue: true,
  },
  usX: {
    type: ControlType.Number,
    title: "US — Horizontal %",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 23,
  },
  usY: {
    type: ControlType.Number,
    title: "US — Vertical %",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 37,
  },
  middleEastX: {
    type: ControlType.Number,
    title: "Middle East — Horizontal %",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 56,
  },
  middleEastY: {
    type: ControlType.Number,
    title: "Middle East — Vertical %",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 43,
  },
  ethiopiaX: {
    type: ControlType.Number,
    title: "Ethiopia — Horizontal %",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 58,
  },
  ethiopiaY: {
    type: ControlType.Number,
    title: "Ethiopia — Vertical %",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 51,
  },
});

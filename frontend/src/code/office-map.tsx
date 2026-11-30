"use client";

import { startTransition, useCallback, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "@/deframer";

// User request: Create a native-canvas OfficeMap component using the exact Google Maps search link, embed map via Addis Ababa Merkeb Plaza query (no invented coordinates), add address copy with clipboard feedback, and include external Get Directions action with brand styling controls.
interface MyComponentProps {
  accent?: string;
  text?: string;
  border?: string;
  background?: string;
  radius?: number;
  font?: any;
  style?: CSSProperties;
}

function OfficeMap(
  props: MyComponentProps & {
    [
      ControlDefaultKey in "accent" | "text" | "border" | "background" | "radius"
    ]-?: MyComponentProps[ControlDefaultKey] extends infer ControlDefaultValue
      ? ControlDefaultValue extends undefined
        ? never
        : ControlDefaultValue
      : never;
  },
) {
  const { accent, text, border, background, radius, font, style } = props;
  const [copyFeedback, setCopyFeedback] = useState("");
  const isStatic = useIsStaticRenderer();

  const address =
    "BeOnline ICT Solutions PLC, Gabon Street, Merkeb Plaza, 4th Floor, Office No. 402, Addis Ababa, Ethiopia";
  const directionsLink =
  "https://maps.app.goo.gl/fCxLnhi4k1qLuPi26";
  const embedSrc = useMemo(() => {
  return "https://www.google.com/maps?q=BeOnline+ICT+Solutions+PLC+Gabon+Street+Merkeb+Plaza+Addis+Ababa&output=embed";
}, []);

  const copyAddress = useCallback(async () => {
    if (typeof window !== "undefined" && typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(address);
        startTransition(() => setCopyFeedback("Address copied to clipboard."));
        return;
      } catch (error) {
        startTransition(() => setCopyFeedback("Copy failed. Please copy manually."));
        return;
      }
    }
    startTransition(() => setCopyFeedback("Clipboard is unavailable in this environment."));
  }, []);

  const mapPreviewCard = (
    <div
      style={{
        height: 220,
        width: "100%",
        borderRadius: radius,
        background: "linear-gradient(180deg, #F2F7FB 0%, #E8F0FB 100%)",
        border: `1px solid ${border}`,
        padding: 20,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          borderRadius: 999,
          padding: "6px 10px",
          background: "rgba(18,101,200,0.1)",
          color: accent,
          fontSize: 12,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          width: "max-content",
        }}
      >
        MERKEB PLAZA · GABON STREET
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        <div
          style={{ fontSize: "clamp(20px, 2vw, 22px)", lineHeight: 1.2, color: "#0B263C", fontWeight: 600 }}
        >
          Find us in Addis Ababa
        </div>
        <div style={{ color: text }}>{address}</div>
      </div>
      <a
        href={directionsLink}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: accent,
          textDecoration: "underline",
          width: "max-content",
          fontSize: 14,
        }}
      >
        Open location in Google Maps
      </a>
    </div>
  );

  return (
    <section
      style={{
        ...style,
        position: "relative",
        width: "100%",
        minHeight: "fit-content",
        border: `1px solid ${border}`,
        borderRadius: radius,
        background,
        color: text,
        padding: 14,
        boxSizing: "border-box",
        display: "grid",
        gap: 10,
        fontSize: "clamp(15px, 1vw, 16px)",
        fontWeight: font?.fontWeight,
        fontFamily: "Inter, Arial, sans-serif",
        fontStyle: font?.fontStyle,
        letterSpacing: font?.letterSpacing,
        lineHeight: 1.6,
      }}
    >
      <div style={{ fontWeight: 600, minWidth: "max-content" }}>Office Location</div>
      <div>{address}</div>
      <div
        style={{
          overflow: "hidden",
          borderRadius: radius,
          border: `1px solid ${border}`,
          background: "#FFFFFF",
          position: "relative",
          minHeight: 220,
        }}
      >
        <div style={{ position: "absolute", inset: 0 }}>{mapPreviewCard}</div>
        {!isStatic && (
          <iframe
            title="BeOnline ICT Solutions PLC office map"
            src={embedSrc}
            width="100%"
            height="220"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0, display: "block", position: "relative", zIndex: 1 }}
          />
        )}
      </div>
      <a
        href={directionsLink}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: accent,
          textDecoration: "underline",
          width: "max-content",
          fontSize: 14,
        }}
      >
        Open location in Google Maps
      </a>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={copyAddress}
          style={{
            border: `1px solid ${border}`,
            background: "#FFFFFF",
            color: text,
            borderRadius: radius,
            padding: "10px 12px",
            cursor: "pointer",
          }}
        >
          Copy Address
        </button>
        <a
          href={directionsLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            border: "none",
            background: accent,
            color: "#FFFFFF",
            borderRadius: radius,
            padding: "10px 12px",
            textDecoration: "none",
          }}
        >
          Get Directions
        </a>
      </div>
      <div aria-live="polite" style={{ fontSize: 13 }}>
        {copyFeedback}
      </div>
    </section>
  );
}
declare namespace OfficeMap {
  type ControlDefaultCheck<
    T extends {
      [
        ControlDefaultKey in "accent" | "text" | "border" | "background" | "radius"
      ]-?: MyComponentProps[ControlDefaultKey] extends infer ControlDefaultValue
        ? ControlDefaultValue extends undefined
          ? never
          : ControlDefaultValue
        : never;
    },
  > = T;
  type ControlDefaultValues = ControlDefaultCheck<{
    accent: "#1265C8";
    text: "#0B263C";
    border: "#526779";
    background: "#F2F7FB";
    radius: 12;
  }>;
  let defaultProps: {
    [
      ControlDefaultKey in "accent" | "text" | "border" | "background" | "radius"
    ]-?: MyComponentProps[ControlDefaultKey] extends infer ControlDefaultValue
      ? ControlDefaultValue extends undefined
        ? never
        : ControlDefaultValue
      : never;
  };
}
export { OfficeMap as default };

addPropertyControls(OfficeMap, {
  accent: {
    type: ControlType.Color,
    defaultValue: "#1265C8",
    title: "Accent",
  },
  text: {
    type: ControlType.Color,
    defaultValue: "#0B263C",
    title: "Text",
  },
  border: {
    type: ControlType.Color,
    defaultValue: "#526779",
    title: "Border",
  },
  background: {
    type: ControlType.Color,
    defaultValue: "#F2F7FB",
    title: "Background",
  },
  radius: {
    type: ControlType.Number,
    defaultValue: 12,
    min: 0,
    max: 40,
    step: 1,
    title: "Radius",
  },
  font: {
    type: ControlType.Font,
    controls: "extended",
    defaultFontType: "sans-serif",
    defaultValue: {
      fontSize: "15px",
      variant: "Medium",
      letterSpacing: "-0.01em",
      lineHeight: "1.3em",
    },
    title: "Font",
  },
});

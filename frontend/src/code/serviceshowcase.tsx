"use client";

import { useEffect, useState } from "react";
import { addPropertyControls, ControlType } from "@/deframer";
import { motion } from "motion/react";

interface Props {
  heading?: string;
  subtitle?: string;
  background?: string;
  accent?: string;
  cardBackground?: string;
  textColor?: string;
  interval?: number;
  speed?: number;
  cardWidth?: number;
  cardHeight?: number;
  gap?: number;
  image1?: string;
  image2?: string;
  image3?: string;
  image4?: string;
  image5?: string;
  image6?: string;
  image7?: string;
  image8?: string;
  image9?: string;
  destination1?: string;
  destination2?: string;
  destination3?: string;
  destination4?: string;
  destination5?: string;
  destination6?: string;
  destination7?: string;
  destination8?: string;
  destination9?: string;

  // Also given by instances (property controls, layout):
  style?: import("react").CSSProperties;
}

const services = [
  {
    title: "Network & IT Infrastructure",
    description:
      "Build reliable, secure, and scalable IT infrastructure that keeps your business connected and running efficiently.",
  },
  {
    title: "Cloud & Collaboration",
    description: "Empower your team with cloud solutions, Microsoft 365, and modern collaboration tools.",
  },
  {
    title: "Cybersecurity",
    description:
      "Protect your organization with advanced security solutions, threat detection, and proactive risk management.",
  },
  {
    title: "IT Service Management",
    description:
      "Improve IT service delivery, streamline workflows, and manage incidents and requests more effectively.",
  },
  {
    title: "Managed IT Services",
    description:
      "Keep your IT environment running smoothly with ongoing monitoring, maintenance, and technical support.",
  },
  {
    title: "Identity & Access Management",
    description:
      "Secure digital identities and control access to business systems, applications, and sensitive information.",
  },
  {
    title: "IT Monitoring & Observability",
    description:
      "Gain visibility into your IT environment, detect issues early, and improve system performance and reliability.",
  },
  {
    title: "Data Protection & Business Continuity",
    description:
      "Safeguard critical data with backup, recovery, and continuity solutions that help your business stay resilient.",
  },
  {
    title: "IT Consulting & Solution Implementation",
    description:
      "Turn business requirements into practical technology solutions through expert consulting and implementation.",
  },
];

export default function ServicesOverview(
  props: Props & {
    [
      DefaultPropKey in
        | "heading"
        | "subtitle"
        | "background"
        | "accent"
        | "cardBackground"
        | "textColor"
        | "interval"
        | "speed"
        | "cardWidth"
        | "cardHeight"
        | "gap"
        | "image1"
        | "image2"
        | "image3"
        | "image4"
        | "image5"
        | "image6"
        | "image7"
        | "image8"
        | "image9"
        | "destination1"
        | "destination2"
        | "destination3"
        | "destination4"
        | "destination5"
        | "destination6"
        | "destination7"
        | "destination8"
        | "destination9"
    ]-?: Props[DefaultPropKey] extends infer DefaultPropValue
      ? DefaultPropValue extends undefined
        ? never
        : DefaultPropValue
      : never;
  },
) {
  const {
    heading,
    subtitle,
    background,
    accent,
    cardBackground,
    textColor,
    interval,
    speed,
    cardWidth,
    cardHeight,
    gap,
    image1,
    image2,
    image3,
    image4,
    image5,
    image6,
    image7,
    image8,
    image9,
    destination1,
    destination2,
    destination3,
    destination4,
    destination5,
    destination6,
    destination7,
    destination8,
    destination9,
  } = props;

  const images = [image1, image2, image3, image4, image5, image6, image7, image8, image9];

  const destinations = [
    destination1,
    destination2,
    destination3,
    destination4,
    destination5,
    destination6,
    destination7,
    destination8,
    destination9,
  ];

  const total = services.length;

  // The strip shows 3 copies of the services. We start in the middle copy and
  // always move in one direction, then silently jump back by one copy so the
  // loop is endless and never rewinds across all the cards.
  const [position, setPosition] = useState(total);
  const [jumping, setJumping] = useState(false);
  const activeIndex = position % total;

  const goTo = (index: number) => {
    setPosition((p) => {
      let d = index - (p % total);
      if (d > total / 2) d -= total;
      if (d < -total / 2) d += total;
      return p + d;
    });
  };

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [viewportWidth, setViewportWidth] = useState(1200);
  const [viewportHeight, setViewportHeight] = useState(800);

  useEffect(() => {
    const update = () => {
      setViewportWidth(window.innerWidth);
      setViewportHeight(window.innerHeight);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Re-enable animation right after the invisible jump.
  useEffect(() => {
    if (!jumping) return;
    const t = setTimeout(() => setJumping(false), 50);
    return () => clearTimeout(t);
  }, [jumping]);

  // Auto-advance
  useEffect(() => {
    if (hoveredIndex !== null) return;
    const timer = setInterval(
      () => {
        setPosition((p) => p + 1);
      },
      Math.max(1, interval) * 1000,
    );
    return () => clearInterval(timer);
  }, [interval, hoveredIndex]);

  const mobile = viewportWidth < 600;
  const width = mobile ? Math.min(cardWidth * 0.78, 245) : Math.min(cardWidth, viewportWidth * 0.32);
  const height = Math.min(mobile ? cardHeight * 0.88 : cardHeight, viewportHeight * (mobile ? 0.43 : 0.48));
  const step = width + gap;
  const cards = [...services, ...services, ...services];

  return (
    <section
      style={{
        width: "100vw",
        height: "auto",
        minHeight: "max(640px, 100vh)",
        overflow: "hidden",
        position: "relative",
        background,
        color: textColor,
        fontFamily: "Inter, Arial, sans-serif",
        boxSizing: "border-box",
        paddingTop: mobile ? 28 : "6vh",
        paddingBottom: 84,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          textAlign: "center",
          width: "100%",
          maxWidth: 900,
          padding: "0 22px",
          boxSizing: "border-box",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            color: accent,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: 3,
            marginBottom: 14,
          }}
        >
          WHAT WE DO
        </div>

        <h2
          style={{
            fontSize: mobile ? 30 : "clamp(32px, 4vw, 48px)",
            lineHeight: 1.15,
            letterSpacing: "-1.2px",
            fontWeight: 750,
            margin: 0,
          }}
        >
          {heading}
        </h2>

        <p
          style={{
            fontSize: mobile ? 14 : 16,
            lineHeight: 1.7,
            opacity: 0.76,
            maxWidth: 600,
            margin: "16px auto 0",
          }}
        >
          {subtitle}
        </p>
      </div>

      {/* Full-width card strip */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: height + 50,
          flexShrink: 0,
          marginTop: mobile ? 12 : 18,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 5,
            pointerEvents: "none",
            background: `linear-gradient(90deg, ${background}, transparent 12%, transparent 88%, ${background})`,
          }}
        />

        <motion.div
          animate={{ x: -(position * step) }}
          transition={jumping ? { duration: 0 } : { duration: speed, ease: [0.45, 0, 0.2, 1] }}
          onAnimationComplete={() => {
            if (position >= total * 2) {
              setJumping(true);
              setPosition(position - total);
            } else if (position < total) {
              setJumping(true);
              setPosition(position + total);
            }
          }}
          style={{
            display: "flex",
            alignItems: "center",
            gap,
            position: "absolute",
            left: `calc(50% - ${width / 2}px)`,
            top: "50%",
            marginTop: -(height / 2),
          }}
        >
          {cards.map((item, cardIndex) => {
            const index = cardIndex % total;
            const isActive = index === activeIndex;
            const isHovered = hoveredIndex === index;
            const image = images[index];

            return (
              <motion.div
                key={`${cardIndex}-${item.title}`}
                animate={{
                  scale: isActive || isHovered ? 1 : 0.88,
                  opacity: isActive || isHovered ? 1 : 0.78,
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                onClick={() => {
                  goTo(index);
                  const destination = destinations[index];
                  if (destination) {
                    window.location.assign(destination);
                  }
                }}
                style={{
                  flex: "0 0 auto",
                  width,
                  height,
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 22,
                  boxSizing: "border-box",
                  background: cardBackground,
                  border: `1px solid ${isActive ? accent : `${accent}55`}`,
                  boxShadow: isActive ? `0 22px 55px ${accent}35` : "0 8px 25px rgba(16,46,73,0.10)",
                  cursor: "pointer",
                }}
              >
                {image ? (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundImage: `linear-gradient(180deg, rgba(16,46,73,0.08), rgba(16,46,73,0.88)), url("${image}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: `radial-gradient(circle at 80% 15%, ${accent}30, transparent 45%), linear-gradient(145deg, ${cardBackground}, ${background})`,
                    }}
                  />
                )}

                <div
                  style={{
                    position: "relative",
                    zIndex: 1,
                    height: "100%",
                    padding: mobile ? 19 : 25,
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                  }}
                >
                  <div
                    style={{
                      color: "#FFFFFF",
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: 1.7,
                      marginBottom: 12,
                    }}
                  >
                    SERVICE {String(index + 1).padStart(2, "0")}
                  </div>

                  <h3
                    style={{
                      margin: 0,
                      fontSize: isActive ? 25 : 20,
                      lineHeight: 1.3,
                      fontWeight: 800,
                      letterSpacing: "-0.4px",
                      color: "#FFFFFF",
                    }}
                  >
                    {item.title}
                  </h3>

                  {(isActive || isHovered) && (
                    <p
                      style={{
                        fontSize: 14,
                        lineHeight: 1.7,
                        margin: "14px 0 0",
                        color: "#FFFFFF",
                        fontWeight: 450,
                      }}
                    >
                      {item.description}
                    </p>
                  )}

                  {!isActive && !isHovered && (
                    <div
                      style={{
                        fontSize: 11,
                        marginTop: 12,
                        color: "#FFFFFF",
                        fontWeight: 750,
                        letterSpacing: 0.5,
                      }}
                    >
                      HOVER TO DISCOVER →
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Navigation controls */}
      <div
        style={{
          position: "relative",
          zIndex: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          padding: "8px 0 16px",
          flexShrink: 0,
        }}
      >
        <button
          onClick={() => setPosition((p) => p - 1)}
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            border: `1px solid ${accent}80`,
            background: cardBackground,
            color: textColor,
            fontSize: 22,
            cursor: "pointer",
          }}
          aria-label="Previous service"
        >
          ←
        </button>

        {services.map((item, index) => (
          <button
            key={item.title}
            onClick={() => goTo(index)}
            aria-label={`Feature ${item.title}`}
            style={{
              width: index === activeIndex ? 25 : 8,
              height: 8,
              padding: 0,
              border: "none",
              borderRadius: 20,
              background: index === activeIndex ? accent : `${accent}55`,
              cursor: "pointer",
              transition: "width 0.4s ease, background 0.4s ease",
            }}
          />
        ))}

        <button
          onClick={() => setPosition((p) => p + 1)}
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            border: `1px solid ${accent}80`,
            background: cardBackground,
            color: textColor,
            fontSize: 22,
            cursor: "pointer",
          }}
          aria-label="Next service"
        >
          →
        </button>
      </div>
    </section>
  );
}

ServicesOverview.defaultProps = {
  heading: "Technology that moves business forward",
  subtitle:
    "Explore the solutions that help organizations build secure, connected, and resilient IT environments.",
  background: "#F6FAFC",
  accent: "#159EAE",
  cardBackground: "#FFFFFF",
  textColor: "#102E49",
  interval: 4,
  speed: 0.9,
  cardWidth: 300,
  cardHeight: 350,
  gap: 30,
  image1: "",
  image2: "",
  image3: "",
  image4: "",
  image5: "",
  image6: "",
  image7: "",
  image8: "",
  image9: "",
  destination1: "",
  destination2: "",
  destination3: "",
  destination4: "",
  destination5: "",
  destination6: "",
  destination7: "",
  destination8: "",
  destination9: "",
} as Partial<Props>;

addPropertyControls(ServicesOverview, {
  heading: { type: ControlType.String, title: "Heading" },
  subtitle: {
    type: ControlType.String,
    title: "Subtitle",
    displayTextArea: true,
  },
  background: { type: ControlType.Color, title: "Background" },
  accent: { type: ControlType.Color, title: "Accent" },
  cardBackground: { type: ControlType.Color, title: "Card" },
  textColor: { type: ControlType.Color, title: "Text" },
  interval: {
    type: ControlType.Number,
    title: "Interval (s)",
    min: 1,
    max: 10,
    step: 1,
  },
  speed: {
    type: ControlType.Number,
    title: "Slide Speed (s)",
    min: 0.1,
    max: 2,
    step: 0.1,
  },
  cardWidth: {
    type: ControlType.Number,
    title: "Card Width",
    min: 220,
    max: 420,
    step: 10,
  },
  cardHeight: {
    type: ControlType.Number,
    title: "Card Height",
    min: 260,
    max: 450,
    step: 10,
  },
  gap: {
    type: ControlType.Number,
    title: "Card Gap",
    min: 10,
    max: 80,
    step: 5,
  },
  image1: { type: ControlType.Image, title: "Network Image" },
  image2: { type: ControlType.Image, title: "Cloud Image" },
  image3: { type: ControlType.Image, title: "Security Image" },
  image4: { type: ControlType.Image, title: "ITSM Image" },
  image5: { type: ControlType.Image, title: "Managed IT Image" },
  image6: { type: ControlType.Image, title: "Identity Image" },
  image7: { type: ControlType.Image, title: "Monitoring Image" },
  image8: { type: ControlType.Image, title: "Data Protection Image" },
  image9: { type: ControlType.Image, title: "Consulting Image" },

  // Add a destination URL for each service in Framer's Properties panel.
  destination1: { type: ControlType.Link, title: "Network Destination" },
  destination2: { type: ControlType.Link, title: "Cloud Destination" },
  destination3: { type: ControlType.Link, title: "Security Destination" },
  destination4: { type: ControlType.Link, title: "ITSM Destination" },
  destination5: { type: ControlType.Link, title: "Managed IT Destination" },
  destination6: { type: ControlType.Link, title: "Identity Destination" },
  destination7: { type: ControlType.Link, title: "Monitoring Destination" },
  destination8: {
    type: ControlType.Link,
    title: "Data Protection Destination",
  },
  destination9: { type: ControlType.Link, title: "Consulting Destination" },
});
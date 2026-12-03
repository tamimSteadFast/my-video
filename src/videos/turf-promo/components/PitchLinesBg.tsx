import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TURF_THEME } from "../theme";

interface PitchLinesBgProps {
  mood?: "night" | "tense" | "calm";
  drawDurationFrames?: number;
}

/**
 * Animated SVG pitch-line geometry matching Turf/src/components/PitchLines.tsx
 * with Floodlight Editorial radial glow and subtle 1px grid.
 */
export const PitchLinesBg: React.FC<PitchLinesBgProps> = ({
  mood = "night",
  drawDurationFrames = 90,
}) => {
  const frame = useCurrentFrame();

  const drawProgress = interpolate(frame, [0, drawDurationFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slowDriftY = interpolate(frame, [0, 900], [0, -24], {
    extrapolateRight: "clamp",
  });

  const glowColor =
    mood === "tense"
      ? "rgba(216, 106, 90, 0.14)"
      : mood === "calm"
        ? "rgba(62, 143, 99, 0.22)"
        : "rgba(62, 143, 99, 0.14)";

  const amberGlow =
    mood === "tense"
      ? "rgba(242, 181, 78, 0.10)"
      : "rgba(242, 181, 78, 0.06)";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TURF_THEME.bg,
        overflow: "hidden",
      }}
    >
      {/* Top floodlight radial wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 80% 45% at 50% 8%, ${glowColor} 0%, transparent 70%), radial-gradient(circle at 80% 22%, ${amberGlow} 0%, transparent 55%)`,
        }}
      />

      {/* Subtle 1px editorial pitch grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, ${TURF_THEME.line}44 1px, transparent 1px), linear-gradient(to bottom, ${TURF_THEME.line}44 1px, transparent 1px)`,
          backgroundSize: "90px 90px",
          opacity: 0.45,
        }}
      />

      {/* Animated CenterCircle & PenaltyArc geometry */}
      <svg
        viewBox="0 0 1080 1920"
        fill="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: `translateY(${slowDriftY}px)`,
        }}
      >
        <g
          stroke={mood === "tense" ? TURF_THEME.full : TURF_THEME.brandBright}
          strokeOpacity={0.22}
          strokeWidth={1.5}
          strokeDasharray="1"
          strokeDashoffset={drawProgress}
        >
          {/* Outer pitch touchline */}
          <rect x="64" y="96" width="952" height="1728" rx="4" pathLength={1} />
          {/* Halfway line */}
          <line x1="64" y1="960" x2="1016" y2="960" pathLength={1} />
          {/* Center circle */}
          <circle cx="540" cy="960" r="220" pathLength={1} />
          <circle cx="540" cy="960" r="5" pathLength={1} />
          {/* Top penalty box & arc */}
          <rect x="240" y="96" width="600" height="220" pathLength={1} />
          <rect x="380" y="96" width="320" height="84" pathLength={1} />
          <path d="M 430 316 A 120 120 0 0 0 650 316" pathLength={1} />
          {/* Bottom penalty box & arc */}
          <rect x="240" y="1604" width="600" height="220" pathLength={1} />
          <rect x="380" y="1740" width="320" height="84" pathLength={1} />
          <path d="M 430 1604 A 120 120 0 0 1 650 1604" pathLength={1} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SSH_COLORS, SSH_FONTS } from "../theme";

interface AnimatedArrowProps {
  width?: number;
  direction?: "right" | "left" | "both";
  startFrame?: number;
  durationFrames?: number;
  color?: string;
  label?: string;
  stepNumber?: number;
  active?: boolean;
}

export const AnimatedArrow: React.FC<AnimatedArrowProps> = ({
  width = 440,
  direction = "right",
  startFrame = 0,
  durationFrames = 34,
  color = SSH_COLORS.accent,
  label,
  stepNumber,
  active = true,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  if (progress <= 0.01) {
    return <div style={{ width, height: 64 }} />;
  }

  const lineLen = width - 44;
  const dashOffset = lineLen * (1 - progress);
  const headOpacity = interpolate(progress, [0.72, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulsePos = ((frame - startFrame) * 3.8) % Math.max(1, lineLen);
  const dotX = direction === "left" ? width - 22 - pulsePos : 22 + pulsePos;

  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
        opacity: active ? 1 : 0.42,
      }}
    >
      {label ? (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: `${color}1A`,
            border: `1px solid ${color}66`,
            opacity: interpolate(progress, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
            translate: `0px ${(1 - progress) * 10}px`,
          }}
        >
          {stepNumber !== undefined ? (
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                backgroundColor: color,
                color: "#060913",
                fontFamily: SSH_FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {stepNumber}
            </span>
          ) : null}
          <span
            style={{
              fontFamily: SSH_FONTS.english,
              fontSize: 16,
              fontWeight: 600,
              color: SSH_COLORS.text,
              letterSpacing: "0.01em",
            }}
          >
            {label}
          </span>
        </div>
      ) : null}

      <svg width={width} height={24} viewBox={`0 0 ${width} 24`} fill="none">
        {/* Glow track */}
        <line
          x1={direction === "left" ? width - 22 : 22}
          y1="12"
          x2={direction === "left" ? 22 : width - 22}
          y2="12"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          opacity={0.22 * progress}
          strokeDasharray={lineLen}
          strokeDashoffset={dashOffset}
        />

        {/* Sharp arrow shaft */}
        <line
          x1={direction === "left" ? width - 22 : 22}
          y1="12"
          x2={direction === "left" ? 22 : width - 22}
          y2="12"
          stroke={color}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray={lineLen}
          strokeDashoffset={dashOffset}
        />

        {/* Right arrowhead */}
        {(direction === "right" || direction === "both") && (
          <path
            d={`M ${width - 32} 5 L ${width - 18} 12 L ${width - 32} 19`}
            stroke={color}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={headOpacity}
          />
        )}

        {/* Left arrowhead */}
        {(direction === "left" || direction === "both") && (
          <path
            d="M 32 5 L 18 12 L 32 19"
            stroke={color}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={headOpacity}
          />
        )}

        {/* Flowing packet bead once drawn */}
        {progress >= 0.95 && active ? (
          <circle cx={dotX} cy="12" r="4.5" fill="#F8FAFC" stroke={color} strokeWidth="2" />
        ) : null}
      </svg>
    </div>
  );
};

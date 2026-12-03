import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SSH_COLORS, SSH_SPRING } from "../theme";

interface LockAnimationProps {
  size?: number;
  /** Frame when lock snaps shut (or opens) */
  lockFrame?: number;
  locked?: boolean;
  color?: string;
  showPulseRing?: boolean;
}

export const LockAnimation: React.FC<LockAnimationProps> = ({
  size = 96,
  lockFrame = 0,
  locked = true,
  color = SSH_COLORS.successBright,
  showPulseRing = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - lockFrame);
  const lockSpring = spring({
    frame: localFrame,
    fps,
    config: SSH_SPRING.slam,
  });

  // Shackle drops down cleanly as it locks
  const shackleY = locked ? interpolate(lockSpring, [0, 1], [-14, 0]) : -14;
  const bodyScale = locked
    ? 1 + Math.sin(Math.min(1, localFrame / 18) * Math.PI) * 0.08
    : 1;

  const ringProgress = interpolate(localFrame, [6, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringRadius = interpolate(ringProgress, [0, 1], [34, 58]);
  const ringOpacity = interpolate(ringProgress, [0, 0.2, 1], [0, 0.75, 0]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      style={{ overflow: "visible" }}
    >
      {/* Expanding verification ring */}
      {showPulseRing && locked && localFrame > 4 ? (
        <circle
          cx="60"
          cy="64"
          r={ringRadius}
          stroke={color}
          strokeWidth="2.5"
          opacity={ringOpacity}
        />
      ) : null}

      {/* Ambient aura */}
      <circle
        cx="60"
        cy="64"
        r="44"
        fill={color}
        opacity={locked ? 0.14 * lockSpring : 0.06}
      />

      <g
        style={{
          transformOrigin: "60px 66px",
          transform: `scale(${bodyScale})`,
        }}
      >
        {/* Shackle */}
        <path
          d="M 40 54 V 38 C 40 26.5 48.8 18 60 18 C 71.2 18 80 26.5 80 38 V 54"
          stroke={color}
          strokeWidth="7.5"
          strokeLinecap="round"
          transform={`translate(0, ${shackleY})`}
        />

        {/* Padlock body */}
        <rect
          x="29"
          y="50"
          width="62"
          height="50"
          rx="12"
          fill="#0F172A"
          stroke={color}
          strokeWidth="3.5"
        />

        {/* Keyhole */}
        <circle cx="60" cy="70" r="6.5" fill={color} />
        <rect x="57" y="74" width="6" height="12" rx="3" fill={color} />
      </g>
    </svg>
  );
};

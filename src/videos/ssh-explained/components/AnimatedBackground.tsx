import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SSH_COLORS } from "../theme";

interface AnimatedBackgroundProps {
  /** Primary glow tint override */
  primaryColor?: string;
  /** Secondary accent glow tint override */
  accentColor?: string;
  /** Grid opacity (0-1) */
  gridOpacity?: number;
  /** Show drifting deterministic ambient particles */
  showParticles?: boolean;
  /** Optional subtle danger/alert ambiance (0-1) */
  alertIntensity?: number;
}

const PARTICLE_SEEDS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  nx: (i * 0.61803398875 + 0.13) % 1,
  ny: (i * 0.38196601125 + 0.27) % 1,
  r: 1.6 + (i % 4) * 0.85,
  speedX: (i % 2 === 0 ? 1 : -1) * (0.08 + (i % 5) * 0.035),
  speedY: -0.12 - (i % 4) * 0.05,
  isAccent: i % 3 === 0,
  phase: i * 0.7,
}));

export const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({
  primaryColor = SSH_COLORS.primary,
  accentColor = SSH_COLORS.accent,
  gridOpacity = 0.08,
  showParticles = true,
  alertIntensity = 0,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Gentle orbital motion for atmospheric gradients
  const orb1X = 24 + Math.sin(frame * 0.008) * 6;
  const orb1Y = 22 + Math.cos(frame * 0.006) * 5;
  const orb2X = 78 + Math.cos(frame * 0.007) * 6;
  const orb2Y = 74 + Math.sin(frame * 0.009) * 5;

  // Subtle parallax drift on grid
  const gridOffsetX = (frame * 0.22) % 64;
  const gridOffsetY = (frame * 0.14) % 64;

  const alertGlow = interpolate(alertIntensity, [0, 1], [0, 0.22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SSH_COLORS.bg,
        overflow: "hidden",
      }}
    >
      {/* Deep gradient base */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 90% 80% at ${orb1X}% ${orb1Y}%, ${primaryColor}24 0%, transparent 62%),
                       radial-gradient(ellipse 85% 75% at ${orb2X}% ${orb2Y}%, ${accentColor}1E 0%, transparent 60%),
                       linear-gradient(180deg, #090D1C 0%, ${SSH_COLORS.bg} 45%, #070B16 100%)`,
        }}
      />

      {/* Optional subtle alert ambiance */}
      {alertGlow > 0.005 ? (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 42%, rgba(244, 63, 94, ${alertGlow}) 0%, transparent 68%)`,
          }}
        />
      ) : null}

      {/* Technical dot & line grid */}
      <svg
        width={width}
        height={height}
        style={{
          position: "absolute",
          inset: 0,
          opacity: gridOpacity,
          pointerEvents: "none",
        }}
      >
        <defs>
          <pattern
            id="ssh-tech-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${gridOffsetX} ${gridOffsetY})`}
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke={SSH_COLORS.textSecondary}
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="1.4" fill={SSH_COLORS.accentBright} opacity="0.6" />
          </pattern>
        </defs>
        <rect width={width} height={height} fill="url(#ssh-tech-grid)" />
      </svg>

      {/* Deterministic floating particles scaled to active viewport */}
      {showParticles ? (
        <svg
          width={width}
          height={height}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
          }}
        >
          {PARTICLE_SEEDS.map((p) => {
            const baseX = p.nx * (width - 80) + 40;
            const baseY = p.ny * (height - 80) + 40;
            const px = (((baseX + frame * p.speedX) % width) + width) % width;
            const py = (((baseY + frame * p.speedY) % height) + height) % height;
            const twinkle = 0.22 + 0.35 * (Math.sin(frame * 0.03 + p.phase) * 0.5 + 0.5);
            return (
              <circle
                key={p.id}
                cx={px}
                cy={py}
                r={p.r}
                fill={p.isAccent ? accentColor : primaryColor}
                opacity={twinkle}
              />
            );
          })}
        </svg>
      ) : null}

      {/* Cinematic subtle vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 76% 74% at 50% 50%, transparent 48%, rgba(4, 7, 16, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

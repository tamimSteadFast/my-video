import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SSH_COLORS, SSH_FONTS, SSH_SPRING } from "../theme";

interface KeyBadgeProps {
  variant: "public" | "private";
  size?: number;
  delayFrames?: number;
  highlighted?: boolean;
  subtitle?: string;
}

export const KeyAuthentication: React.FC<KeyBadgeProps> = ({
  variant,
  size = 76,
  delayFrames = 0,
  highlighted = false,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SSH_SPRING.snappy,
  });

  const isPublic = variant === "public";
  const color = isPublic ? SSH_COLORS.accentBright : SSH_COLORS.warningBright;
  const bg = isPublic ? SSH_COLORS.accentSoft : SSH_COLORS.warningSoft;
  const border = isPublic ? SSH_COLORS.accentBorder : SSH_COLORS.warningBorder;
  const floatY = highlighted ? Math.sin(frame * 0.1) * 4 : 0;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "14px 20px",
        borderRadius: 16,
        backgroundColor: bg,
        border: `1.5px solid ${highlighted ? color : border}`,
        boxShadow: highlighted ? `0 0 28px ${color}44` : "none",
        scale: `${interpolate(appear, [0, 1], [0.85, highlighted ? 1.04 : 1])}`,
        opacity: appear,
        translate: `0px ${floatY}px`,
      }}
    >
      <svg width={size} height={Math.round(size * 0.56)} viewBox="0 0 90 50" fill="none">
        {/* Key bow (ring) */}
        <circle cx="22" cy="25" r="14" stroke={color} strokeWidth="4.5" fill="#0B1020" />
        <circle cx="22" cy="25" r="5" fill={color} opacity={isPublic ? 0.45 : 0.95} />

        {/* Key shaft */}
        <line x1="36" y1="25" x2="80" y2="25" stroke={color} strokeWidth="4.5" strokeLinecap="round" />

        {/* Distinct teeth pattern for Public vs Private */}
        {isPublic ? (
          <>
            <line x1="60" y1="25" x2="60" y2="36" stroke={color} strokeWidth="4.2" strokeLinecap="round" />
            <line x1="72" y1="25" x2="72" y2="39" stroke={color} strokeWidth="4.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <line x1="54" y1="25" x2="54" y2="37" stroke={color} strokeWidth="4.2" strokeLinecap="round" />
            <line x1="64" y1="25" x2="64" y2="33" stroke={color} strokeWidth="4.2" strokeLinecap="round" />
            <line x1="74" y1="25" x2="74" y2="39" stroke={color} strokeWidth="4.2" strokeLinecap="round" />
          </>
        )}
      </svg>

      <div>
        <div
          style={{
            fontFamily: SSH_FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            color,
            letterSpacing: "0.06em",
          }}
        >
          {isPublic ? "PUBLIC KEY" : "PRIVATE KEY"}
        </div>
        <div
          style={{
            fontFamily: SSH_FONTS.mono,
            fontSize: 13,
            color: SSH_COLORS.textSecondary,
            marginTop: 2,
          }}
        >
          {subtitle ?? (isPublic ? "id_ed25519.pub (On Server)" : "id_ed25519 (Secret · Local)")}
        </div>
      </div>
    </div>
  );
};

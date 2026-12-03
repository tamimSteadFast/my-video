import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SSH_COLORS, SSH_FONTS } from "../theme";
import { TextReveal } from "./TextReveal";

interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  delayFrames?: number;
  align?: "left" | "center";
  accentColor?: string;
  titleSize?: number;
  isBangla?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  badge,
  title,
  subtitle,
  delayFrames = 0,
  align = "left",
  accentColor = SSH_COLORS.accent,
  titleSize = 54,
  isBangla = false,
}) => {
  const frame = useCurrentFrame();

  const barWidth = interpolate(frame, [delayFrames + 8, delayFrames + 42], [0, 108], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const badgeOpacity = interpolate(frame, [delayFrames, delayFrames + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align,
        gap: 10,
      }}
    >
      {badge ? (
        <div
          style={{
            opacity: badgeOpacity,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: `${accentColor}1C`,
            border: `1px solid ${accentColor}55`,
            fontFamily: SSH_FONTS.mono,
            fontSize: 14,
            fontWeight: 600,
            color: accentColor,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: accentColor,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
          {badge}
        </div>
      ) : null}

      <TextReveal delayFrames={delayFrames + 4} durationFrames={30}>
        <div
          style={{
            fontFamily: isBangla ? SSH_FONTS.bangla : SSH_FONTS.english,
            fontSize: titleSize,
            fontWeight: 700,
            color: SSH_COLORS.text,
            lineHeight: 1.15,
            letterSpacing: isBangla ? "0em" : "-0.02em",
          }}
        >
          {title}
        </div>
      </TextReveal>

      {subtitle ? (
        <TextReveal delayFrames={delayFrames + 14} durationFrames={28} yOffset={22}>
          <div
            style={{
              fontFamily: SSH_FONTS.bangla,
              fontSize: 25,
              fontWeight: 500,
              color: SSH_COLORS.textSecondary,
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </div>
        </TextReveal>
      ) : null}

      <div
        style={{
          marginTop: 4,
          height: 4,
          width: barWidth,
          borderRadius: 999,
          background: `linear-gradient(90deg, ${SSH_COLORS.primary}, ${accentColor})`,
          boxShadow: `0 0 16px ${accentColor}66`,
        }}
      />
    </div>
  );
};

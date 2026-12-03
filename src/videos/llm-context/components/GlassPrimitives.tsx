import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CTX_C, CTX_DISPLAY, CTX_MONO } from "../config";

export const SPRING_CINEMATIC = { damping: 24, stiffness: 120, mass: 0.9 };
export const SPRING_SNAP = { damping: 20, stiffness: 180, mass: 0.75 };

export const GlassPanel: React.FC<{
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly accent?: string;
  readonly glow?: boolean;
  readonly borderRadius?: number;
}> = ({
  children,
  style,
  accent = CTX_C.electric,
  glow = false,
  borderRadius = 24,
}) => (
  <div
    style={{
      position: "relative",
      borderRadius,
      background:
        "linear-gradient(155deg, rgba(11, 24, 58, 0.92) 0%, rgba(5, 12, 32, 0.94) 100%)",
      border: `1.5px solid ${accent}48`,
      boxShadow: glow
        ? `0 22px 54px rgba(0, 0, 0, 0.62), 0 0 34px ${accent}28, inset 0 1px 0 rgba(255,255,255,0.12)`
        : "0 18px 44px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
      overflow: "hidden",
      ...style,
    }}
  >
    {/* Subtle top electric specular highlight */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 24,
        right: 24,
        height: 1.5,
        background: `linear-gradient(90deg, transparent, ${accent}99, transparent)`,
        pointerEvents: "none",
      }}
    />
    {children}
  </div>
);

export const GlowingBadge: React.FC<{
  readonly label: string;
  readonly accent?: string;
  readonly dot?: boolean;
  readonly style?: React.CSSProperties;
}> = ({ label, accent = CTX_C.electric, dot = true, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "8px 18px",
      borderRadius: 999,
      background: `${accent}1A`,
      border: `1.5px solid ${accent}66`,
      boxShadow: `0 0 24px ${accent}26`,
      fontFamily: CTX_MONO,
      fontSize: 18,
      fontWeight: 700,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: accent,
      ...style,
    }}
  >
    {dot ? (
      <span
        style={{
          width: 9,
          height: 9,
          borderRadius: "50%",
          backgroundColor: accent,
          boxShadow: `0 0 12px ${accent}`,
          flexShrink: 0,
        }}
      />
    ) : null}
    <span>{label}</span>
  </div>
);

export const TokenChip: React.FC<{
  readonly text: string;
  readonly tokenId?: number;
  readonly accent?: string;
  readonly delayFrames?: number;
  readonly compact?: boolean;
}> = ({
  text,
  tokenId,
  accent = CTX_C.electric,
  delayFrames = 0,
  compact = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_SNAP,
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: compact ? 6 : 10,
        padding: compact ? "6px 12px" : "10px 16px",
        borderRadius: 12,
        background: `linear-gradient(135deg, ${accent}24, rgba(7, 17, 43, 0.92))`,
        border: `1.5px solid ${accent}72`,
        boxShadow: `0 8px 22px rgba(0,0,0,0.4), 0 0 16px ${accent}25`,
        opacity: interpolate(pop, [0, 1], [0, 1]),
        scale: interpolate(pop, [0, 1], [0.82, 1]),
        translate: `0px ${interpolate(pop, [0, 1], [14, 0])}px`,
      }}
    >
      <span
        style={{
          fontFamily: CTX_MONO,
          fontSize: compact ? 18 : 24,
          fontWeight: 700,
          color: CTX_C.text,
        }}
      >
        {text}
      </span>
      {tokenId !== undefined ? (
        <span
          style={{
            fontFamily: CTX_MONO,
            fontSize: compact ? 13 : 16,
            fontWeight: 600,
            color: accent,
            opacity: 0.9,
          }}
        >
          #{tokenId}
        </span>
      ) : null}
    </div>
  );
};

export const SectionHeader: React.FC<{
  readonly eyebrow: string;
  readonly title: string;
  readonly accentWord?: string;
  readonly accent?: string;
  readonly center?: boolean;
}> = ({
  eyebrow,
  title,
  accentWord,
  accent = CTX_C.electric,
  center = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_CINEMATIC });

  const parts = accentWord ? title.split(accentWord) : [title];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: center ? "center" : "flex-start",
        textAlign: center ? "center" : "left",
        gap: 12,
        opacity: interpolate(enter, [0, 1], [0, 1]),
        translate: `0px ${interpolate(enter, [0, 1], [18, 0])}px`,
      }}
    >
      <GlowingBadge label={eyebrow} accent={accent} />
      <div
        style={{
          fontFamily: CTX_DISPLAY,
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
          color: CTX_C.text,
          textShadow: "0 10px 30px rgba(0,0,0,0.65)",
        }}
      >
        {accentWord && parts.length > 1 ? (
          <>
            {parts[0]}
            <span
              style={{
                color: accent,
                textShadow: `0 0 28px ${accent}66`,
              }}
            >
              {accentWord}
            </span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </div>
    </div>
  );
};

export const DataPulseSvg: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly pathD: string;
  readonly accent?: string;
  readonly progress?: number;
  readonly active?: boolean;
}> = ({
  width,
  height,
  pathD,
  accent = CTX_C.electric,
  progress = 1,
  active = true,
}) => {
  const frame = useCurrentFrame();
  const dashOffset = -(frame * 3.4);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ overflow: "visible", pointerEvents: "none" }}
    >
      <path
        d={pathD}
        fill="none"
        stroke="rgba(148, 163, 184, 0.2)"
        strokeWidth={3}
        strokeLinecap="round"
      />
      {active ? (
        <>
          <path
            d={pathD}
            fill="none"
            stroke={accent}
            strokeWidth={6}
            strokeOpacity={0.22 * progress}
            strokeLinecap="round"
          />
          <path
            d={pathD}
            fill="none"
            stroke={accent}
            strokeWidth={3}
            strokeDasharray="16 20"
            strokeDashoffset={dashOffset}
            strokeOpacity={0.95 * progress}
            strokeLinecap="round"
          />
        </>
      ) : null}
    </svg>
  );
};

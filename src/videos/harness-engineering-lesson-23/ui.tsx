import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, HE_BANGLA, HE_DISPLAY, HE_MONO, HE_SAFE } from "./config";

export const SNAPPY = { damping: 14, stiffness: 150, mass: 0.78 };
export const HEAVY = { damping: 18, stiffness: 105, mass: 1 };
export const BOUNCY = { damping: 11, stiffness: 160, mass: 0.8 };

/** Spring 0→1 starting at `delay` frames */
export const useSpring = (delay = 0, config = SNAPPY) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config });
};

/** Smooth eased 0→1 progress between frame `from` and `to` */
export const useProgress = (from: number, to: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
};

/** Scene wrapper: smooth fade/scale transition, subtle cinematic push-in, mobile safe-zone box */
export const SceneShell: React.FC<{ children: React.ReactNode; duration: number }> = ({
  children,
  duration,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 9, duration - 9, duration], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterY = interpolate(frame, [0, 12], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const zoom = interpolate(frame, [0, duration], [1, 1.035]);
  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill style={{ transform: `translateY(${enterY}px) scale(${zoom})` }}>
        <div
          style={{
            position: "absolute",
            top: HE_SAFE.top + 48,
            bottom: HE_SAFE.bottom + 145,
            left: HE_SAFE.left,
            right: HE_SAFE.right,
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 85) * 65;
  const drift2 = Math.cos(frame / 110) * 50;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }}>
      <div
        style={{
          position: "absolute",
          width: 920,
          height: 920,
          left: -300 + drift,
          top: 180 + drift2,
          borderRadius: "50%",
          background: C.violet,
          opacity: 0.14,
          filter: "blur(135px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          right: -300 - drift,
          top: 980 - drift2,
          borderRadius: "50%",
          background: C.cyan,
          opacity: 0.14,
          filter: "blur(135px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 620,
          height: 620,
          left: 240,
          top: -180,
          borderRadius: "50%",
          background: C.amber,
          opacity: 0.09,
          filter: "blur(120px)",
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          backgroundPosition: `0 ${frame * 0.55}px`,
        }}
      />
    </AbsoluteFill>
  );
};

export const Title: React.FC<{
  children: React.ReactNode;
  color?: string;
  delay?: number;
  size?: number;
}> = ({ children, color = C.text, delay = 0, size = 68 }) => {
  const s = useSpring(delay, HEAVY);
  return (
    <div
      style={{
        fontFamily: HE_DISPLAY,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.12,
        color,
        textAlign: "center",
        opacity: s,
        transform: `translateY(${(1 - s) * 40}px) scale(${0.92 + 0.08 * s})`,
        textShadow: "0 8px 40px rgba(0,0,0,0.65)",
      }}
    >
      {children}
    </div>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  delay?: number;
  color?: string;
  style?: React.CSSProperties;
  tilt?: number;
}> = ({ children, delay = 0, color = C.cyan, style, tilt = 6 }) => {
  const s = useSpring(delay);
  const frame = useCurrentFrame();
  const float = Math.sin((frame + delay * 3) / 24) * 4;
  return (
    <div
      style={{
        opacity: s,
        transform: `perspective(1200px) rotateX(${(1 - s) * tilt}deg) translateY(${(1 - s) * 48 + float}px) scale(${0.88 + 0.12 * s})`,
        background: C.card,
        border: `1.5px solid ${C.border}`,
        borderTop: `3px solid ${color}`,
        borderRadius: 24,
        boxShadow: `0 24px 52px -14px rgba(0,0,0,0.65), 0 0 40px ${color}26`,
        backdropFilter: "blur(10px)",
        padding: 24,
        color: C.text,
        fontFamily: HE_DISPLAY,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Chip: React.FC<{
  children: React.ReactNode;
  color?: string;
  delay?: number;
  mono?: boolean;
  size?: number;
}> = ({ children, color = C.cyan, delay = 0, mono, size = 24 }) => {
  const s = useSpring(delay);
  return (
    <span
      style={{
        display: "inline-block",
        opacity: s,
        transform: `scale(${0.65 + 0.35 * s})`,
        padding: "8px 20px",
        borderRadius: 999,
        background: `${color}22`,
        border: `2px solid ${color}`,
        color,
        fontFamily: mono ? HE_MONO : HE_DISPLAY,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: mono ? 2 : 0.5,
      }}
    >
      {children}
    </span>
  );
};

export const Label: React.FC<{ children: React.ReactNode; color?: string; delay?: number }> = ({
  children,
  color = C.muted,
  delay = 0,
}) => {
  const s = useSpring(delay);
  return (
    <div
      style={{
        opacity: s,
        fontFamily: HE_MONO,
        fontWeight: 700,
        fontSize: 24,
        letterSpacing: 4,
        color,
        textAlign: "center",
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
};

export const Center: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 24 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap,
    }}
  >
    {children}
  </div>
);

/** Glowing "Harness Frame" signature container motif for Lesson 23 */
export const HarnessFrame: React.FC<{
  children: React.ReactNode;
  color?: string;
  label?: string;
  rightLabel?: string;
  rightColor?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({
  children,
  color = C.cyan,
  label = "AGENT HARNESS",
  rightLabel,
  rightColor = C.amber,
  delay = 0,
  style,
}) => {
  const s = useSpring(delay, HEAVY);
  const frame = useCurrentFrame();
  const pulse = 0.22 + 0.08 * Math.sin(frame / 18);
  const glowHex = Math.round(pulse * 255)
    .toString(16)
    .padStart(2, "0");
  return (
    <div
      style={{
        opacity: s,
        transform: `scale(${0.92 + 0.08 * s})`,
        border: `2.5px solid ${color}`,
        borderRadius: 28,
        background: "rgba(9, 15, 36, 0.9)",
        boxShadow: `0 0 56px ${color}${glowHex}, inset 0 0 34px ${color}18`,
        padding: "20px 26px 26px",
        position: "relative",
        width: 860,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
          borderBottom: `1px solid ${color}40`,
          paddingBottom: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: color,
              boxShadow: `0 0 12px ${color}`,
            }}
          />
          <span style={{ fontFamily: HE_MONO, fontWeight: 700, fontSize: 21, color, letterSpacing: 2 }}>
            {label}
          </span>
        </div>
        {rightLabel ? (
          <span style={{ fontFamily: HE_MONO, fontWeight: 700, fontSize: 20, color: rightColor }}>
            {rightLabel}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
};

export { HE_BANGLA, HE_DISPLAY, HE_MONO };

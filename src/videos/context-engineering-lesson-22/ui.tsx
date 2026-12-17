import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CE_BANGLA, CE_DISPLAY, CE_MONO, CE_SAFE } from "./config";

export const SNAPPY = { damping: 14, stiffness: 140, mass: 0.8 };
export const HEAVY = { damping: 18, stiffness: 100, mass: 1 };

/** Spring 0 -> 1 starting at `delay` frames */
export const useSpring = (delay = 0, config = SNAPPY) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config });
};

/** Clamped eased progress 0 -> 1 between `from` and `to` frames */
export const useProgress = (from: number, to: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
};

/** Scene wrapper: smooth fade in/out, subtle camera push-in, safe-zone content box */
export const SceneShell: React.FC<{ children: React.ReactNode; duration: number }> = ({
  children,
  duration,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 10, duration - 10, duration], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom = interpolate(frame, [0, duration], [1, 1.035]);
  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <div
          style={{
            position: "absolute",
            top: CE_SAFE.top + 48,
            bottom: CE_SAFE.bottom + 135,
            left: CE_SAFE.left,
            right: CE_SAFE.right,
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Deep cinematic neural-calibration atmospheric background */
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 60;
  const driftY = Math.cos(frame / 110) * 40;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }}>
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          left: -300 + drift,
          top: 180 + driftY,
          borderRadius: "50%",
          background: C.amber,
          opacity: 0.11,
          filter: "blur(140px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          right: -280 - drift,
          top: 980 - driftY,
          borderRadius: "50%",
          background: C.cyan,
          opacity: 0.13,
          filter: "blur(135px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 650,
          height: 650,
          left: 220,
          top: -180,
          borderRadius: "50%",
          background: C.violet,
          opacity: 0.1,
          filter: "blur(130px)",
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

export const Title: React.FC<{ children: React.ReactNode; color?: string; delay?: number; size?: number }> = ({
  children,
  color = C.text,
  delay = 0,
  size = 62,
}) => {
  const s = useSpring(delay, HEAVY);
  return (
    <div
      style={{
        fontFamily: CE_DISPLAY,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.15,
        color,
        textAlign: "center",
        opacity: s,
        transform: `translateY(${(1 - s) * 42}px) scale(${0.92 + 0.08 * s})`,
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
}> = ({ children, delay = 0, color = C.cyan, style, tilt = 7 }) => {
  const s = useSpring(delay);
  const frame = useCurrentFrame();
  const float = Math.sin((frame + delay * 3) / 24) * 3.5;
  return (
    <div
      style={{
        opacity: s,
        transform: `perspective(1200px) rotateX(${(1 - s) * tilt}deg) translateY(${(1 - s) * 48 + float}px) scale(${0.88 + 0.12 * s})`,
        background: C.card,
        border: `1.5px solid ${C.border}`,
        borderTop: `3px solid ${color}`,
        borderRadius: 24,
        boxShadow: `0 26px 52px -14px rgba(0,0,0,0.65), 0 0 42px ${color}2B`,
        backdropFilter: "blur(10px)",
        padding: 24,
        color: C.text,
        fontFamily: CE_DISPLAY,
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
        padding: "10px 22px",
        borderRadius: 999,
        background: `${color}22`,
        border: `2px solid ${color}`,
        color,
        fontFamily: mono ? CE_MONO : CE_DISPLAY,
        fontWeight: 700,
        fontSize: size,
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
        fontFamily: CE_MONO,
        fontWeight: 700,
        fontSize: 22,
        letterSpacing: 3.5,
        color,
        textAlign: "center",
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
};

export const Center: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 22 }) => (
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

/** Glowing console frame for AI UI mockups & system diagrams */
export const ConsoleFrame: React.FC<{
  children: React.ReactNode;
  color?: string;
  label?: string;
  rightLabel?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, color = C.amber, label = "CONTEXT ENGINE", rightLabel, delay = 0, style }) => {
  const s = useSpring(delay, HEAVY);
  const frame = useCurrentFrame();
  const pulse = 0.24 + 0.1 * Math.sin(frame / 18);
  return (
    <div
      style={{
        opacity: s,
        transform: `scale(${0.9 + 0.1 * s})`,
        border: `2.5px solid ${color}`,
        borderRadius: 28,
        background: "rgba(9, 14, 34, 0.9)",
        boxShadow: `0 0 56px ${color}${Math.round(pulse * 255).toString(16).padStart(2, "0")}, inset 0 0 32px ${color}1A`,
        padding: "20px 26px 26px",
        position: "relative",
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
          <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 21, color, letterSpacing: 2 }}>
            {label}
          </span>
        </div>
        {rightLabel ? (
          <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 20, color: C.cyan }}>
            {rightLabel}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
};

export { CE_BANGLA, CE_MONO };

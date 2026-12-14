import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RAG_BANGLA, RAG_DISPLAY, RAG_MONO, RAG_SAFE } from "./config";

export const SNAPPY = { damping: 14, stiffness: 140, mass: 0.8 };
export const HEAVY = { damping: 18, stiffness: 100, mass: 1 };

/** spring 0→1 starting at `delay` frames */
export const useSpring = (delay = 0, config = SNAPPY) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config });
};

export const useProgress = (from: number, to: number) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
};

/** Scene wrapper: fades in/out, slow zoom, safe-zone content box */
export const SceneShell: React.FC<{ children: React.ReactNode; duration: number; accent?: string }> = ({
  children,
  duration,
  accent = C.amber,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8, duration - 8, duration], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom = interpolate(frame, [0, duration], [1, 1.05]);
  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <div
          style={{
            position: "absolute",
            top: RAG_SAFE.top,
            bottom: RAG_SAFE.bottom + 130,
            left: RAG_SAFE.left,
            right: RAG_SAFE.right,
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
  const drift = Math.sin(frame / 90) * 60;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)` }}>
      <div style={{ position: "absolute", width: 900, height: 900, left: -300 + drift, top: 200, borderRadius: "50%", background: C.violet, opacity: 0.16, filter: "blur(130px)" }} />
      <div style={{ position: "absolute", width: 800, height: 800, right: -300 - drift, top: 1000, borderRadius: "50%", background: C.cyan, opacity: 0.13, filter: "blur(130px)" }} />
      <div style={{ position: "absolute", width: 600, height: 600, left: 300, top: -200, borderRadius: "50%", background: C.amber, opacity: 0.1, filter: "blur(120px)" }} />
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          backgroundPosition: `0 ${frame * 0.6}px`,
        }}
      />
    </AbsoluteFill>
  );
};

export const Title: React.FC<{ children: React.ReactNode; color?: string; delay?: number; size?: number }> = ({
  children,
  color = C.text,
  delay = 0,
  size = 76,
}) => {
  const s = useSpring(delay, HEAVY);
  return (
    <div
      style={{
        fontFamily: RAG_DISPLAY,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.15,
        color,
        textAlign: "center",
        opacity: s,
        transform: `translateY(${(1 - s) * 50}px) scale(${0.9 + 0.1 * s})`,
        textShadow: "0 8px 40px rgba(0,0,0,0.6)",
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
}> = ({ children, delay = 0, color = C.cyan, style, tilt = 10 }) => {
  const s = useSpring(delay);
  const frame = useCurrentFrame();
  const float = Math.sin((frame + delay * 3) / 22) * 6;
  return (
    <div
      style={{
        opacity: s,
        transform: `perspective(1200px) rotateX(${(1 - s) * tilt}deg) translateY(${(1 - s) * 60 + float}px) scale(${0.85 + 0.15 * s})`,
        background: C.card,
        border: `1.5px solid ${C.border}`,
        borderTop: `3px solid ${color}`,
        borderRadius: 24,
        boxShadow: `0 30px 60px -15px rgba(0,0,0,0.65), 0 0 50px ${color}33`,
        backdropFilter: "blur(10px)",
        padding: 26,
        color: C.text,
        fontFamily: RAG_DISPLAY,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Chip: React.FC<{ children: React.ReactNode; color?: string; delay?: number; mono?: boolean; size?: number }> = ({
  children,
  color = C.cyan,
  delay = 0,
  mono,
  size = 30,
}) => {
  const s = useSpring(delay);
  return (
    <span
      style={{
        display: "inline-block",
        opacity: s,
        transform: `scale(${0.6 + 0.4 * s})`,
        padding: "10px 22px",
        borderRadius: 999,
        background: `${color}22`,
        border: `2px solid ${color}`,
        color,
        fontFamily: mono ? RAG_MONO : RAG_DISPLAY,
        fontWeight: 700,
        fontSize: size,
      }}
    >
      {children}
    </span>
  );
};

export const Label: React.FC<{ children: React.ReactNode; color?: string; delay?: number }> = ({ children, color = C.muted, delay = 0 }) => {
  const s = useSpring(delay);
  return (
    <div style={{ opacity: s, fontFamily: RAG_MONO, fontWeight: 700, fontSize: 28, letterSpacing: 4, color, textAlign: "center", textTransform: "uppercase" }}>
      {children}
    </div>
  );
};

/** Vertical animated connector arrow */
export const DownArrow: React.FC<{ delay?: number; color?: string; height?: number }> = ({ delay = 0, color = C.amber, height = 70 }) => {
  const p = useProgress(delay, delay + 14);
  return (
    <div style={{ height, display: "flex", justifyContent: "center" }}>
      <div style={{ width: 6, height: height * p, background: color, borderRadius: 3, position: "relative", boxShadow: `0 0 16px ${color}` }}>
        <div style={{ position: "absolute", bottom: -8, left: -10, borderLeft: "13px solid transparent", borderRight: "13px solid transparent", borderTop: `18px solid ${color}`, opacity: p }} />
      </div>
    </div>
  );
};

export const Center: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 30 }) => (
  <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap }}>
    {children}
  </div>
);

export const Emoji: React.FC<{ children: string; size?: number }> = ({ children, size = 72 }) => (
  <span style={{ fontSize: size, lineHeight: 1 }}>{children}</span>
);

export { RAG_BANGLA, RAG_MONO };

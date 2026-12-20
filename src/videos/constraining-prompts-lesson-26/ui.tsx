import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, CP26_BANGLA, CP26_DISPLAY, CP26_MONO, CP26_SAFE } from "./config";

export const SNAPPY = { damping: 14, stiffness: 155, mass: 0.78 };
export const HEAVY = { damping: 18, stiffness: 108, mass: 1 };
export const BOUNCY = { damping: 11, stiffness: 165, mass: 0.8 };

export const springAt = (
  frame: number,
  fps: number,
  delay = 0,
  config = SNAPPY
) => spring({ frame: frame - delay, fps, config });

export const progressAt = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

export const useSpring = (delay = 0, config = SNAPPY) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return springAt(frame, fps, delay, config);
};

export const useProgress = (from: number, to: number) => {
  const frame = useCurrentFrame();
  return progressAt(frame, from, to);
};

/** Scene wrapper: purposeful optical transition (enter lift + subtle zoom + clean exit fade) within mobile safe-zone */
export const SceneShell: React.FC<{
  children: React.ReactNode;
  duration: number;
}> = ({ children, duration }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, 10, duration - 10, duration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const enterY = interpolate(frame, [0, 14], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const enterScale = interpolate(frame, [0, 14], [0.972, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const driftZoom = interpolate(frame, [0, duration], [1, 1.024]);

  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill
        style={{
          transform: `translateY(${enterY}px) scale(${enterScale * driftZoom})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: CP26_SAFE.top + 48,
            bottom: CP26_SAFE.bottom + 148,
            left: CP26_SAFE.left,
            right: CP26_SAFE.right,
            display: "flex",
            flexDirection: "column",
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
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 100%)`,
      }}
    >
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
          opacity: 0.15,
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
          opacity: 0.08,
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

export const Badge: React.FC<{
  children: React.ReactNode;
  color?: string;
  delay?: number;
}> = ({ children, color = C.cyan, delay = 0 }) => {
  const s = useSpring(delay, SNAPPY);
  return (
    <div
      style={{
        alignSelf: "flex-start",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 20px",
        borderRadius: 999,
        background: `${color}1C`,
        border: `1.5px solid ${color}77`,
        color,
        fontFamily: CP26_MONO,
        fontWeight: 700,
        fontSize: 22,
        letterSpacing: 2.2,
        textTransform: "uppercase",
        opacity: s,
        transform: `translateY(${(1 - s) * 14}px) scale(${0.94 + s * 0.06})`,
        boxShadow: `0 0 24px ${color}26`,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 10px ${color}`,
        }}
      />
      {children}
    </div>
  );
};

export const Title: React.FC<{
  children: React.ReactNode;
  color?: string;
  delay?: number;
  size?: number;
}> = ({ children, color = C.text, delay = 4, size = 60 }) => {
  const s = useSpring(delay, HEAVY);
  return (
    <div
      style={{
        fontFamily: CP26_DISPLAY,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.12,
        letterSpacing: -1.2,
        color,
        opacity: s,
        transform: `translateY(${(1 - s) * 26}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const SubtitleLine: React.FC<{
  children: React.ReactNode;
  delay?: number;
  color?: string;
}> = ({ children, delay = 10, color = C.muted }) => {
  const s = useSpring(delay, SNAPPY);
  return (
    <div
      style={{
        fontFamily: CP26_BANGLA,
        fontWeight: 600,
        fontSize: 29,
        lineHeight: 1.38,
        color,
        opacity: s,
        transform: `translateY(${(1 - s) * 16}px)`,
      }}
    >
      {children}
    </div>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  accent?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, accent = C.cyan, delay = 0, style }) => {
  const s = useSpring(delay, SNAPPY);
  return (
    <div
      style={{
        background: C.card,
        border: `1.5px solid ${accent}44`,
        borderRadius: 24,
        padding: "24px 26px",
        boxShadow: `0 18px 44px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)`,
        opacity: s,
        transform: `translateY(${(1 - s) * 24}px) scale(${0.96 + s * 0.04})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

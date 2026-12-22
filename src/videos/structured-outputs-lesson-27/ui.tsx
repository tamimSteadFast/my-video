import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  C,
  SO27_BANGLA,
  SO27_DISPLAY,
  SO27_MONO,
  SO27_SAFE,
} from "./config";

export const SNAPPY = { damping: 14, stiffness: 158, mass: 0.78 };
export const HEAVY = { damping: 18, stiffness: 110, mass: 1 };
export const BOUNCY = { damping: 11, stiffness: 170, mass: 0.8 };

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

/** Scene wrapper: purposeful optical transition (enter rise + micro zoom + clean exit lift) within Reels safe-zone */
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
  const enterY = interpolate(frame, [0, 14], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exitY = interpolate(frame, [duration - 10, duration], [0, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const enterScale = interpolate(frame, [0, 14], [0.97, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const driftZoom = interpolate(frame, [0, duration], [1, 1.022]);

  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill
        style={{
          transform: `translateY(${enterY + exitY}px) scale(${
            enterScale * driftZoom
          })`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: SO27_SAFE.top + 38,
            bottom: SO27_SAFE.bottom + 150,
            left: SO27_SAFE.left,
            right: SO27_SAFE.right,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const FLOATING_GLYPHS = [
  { text: "{ }", x: 78, y: 310, speed: 0.42, amp: 24, size: 42, color: C.cyan },
  { text: "[ ]", x: 860, y: 520, speed: 0.34, amp: 28, size: 36, color: C.violet },
  { text: "</>", x: 110, y: 1210, speed: 0.38, amp: 22, size: 34, color: C.amber },
  { text: "=>", x: 840, y: 1340, speed: 0.45, amp: 20, size: 36, color: C.green },
];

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
      {/* Ambient cinematic color orbs */}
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
          width: 840,
          height: 840,
          right: -300 - drift,
          top: 960 - drift2,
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

      {/* Animated engineering grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.036) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.036) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          backgroundPosition: `0 ${frame * 0.55}px`,
        }}
      />

      {/* Subtle ambient code/structure glyphs */}
      {FLOATING_GLYPHS.map((g, idx) => {
        const yOff = Math.sin(frame * 0.025 * g.speed + idx * 1.7) * g.amp;
        return (
          <div
            key={g.text}
            style={{
              position: "absolute",
              left: g.x,
              top: g.y + yOff,
              fontFamily: SO27_MONO,
              fontWeight: 700,
              fontSize: g.size,
              color: g.color,
              opacity: 0.07,
              pointerEvents: "none",
              userSelect: "none",
            }}
          >
            {g.text}
          </div>
        );
      })}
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
        fontFamily: SO27_MONO,
        fontWeight: 700,
        fontSize: 21,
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
}> = ({ children, color = C.text, delay = 4, size = 56 }) => {
  const s = useSpring(delay, HEAVY);
  return (
    <div
      style={{
        fontFamily: SO27_DISPLAY,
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
        fontFamily: SO27_BANGLA,
        fontWeight: 600,
        fontSize: 27,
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
        border: `1.5px solid ${accent}4A`,
        borderRadius: 24,
        padding: "22px 24px",
        boxShadow: `0 18px 44px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.09)`,
        opacity: s,
        transform: `translateY(${(1 - s) * 24}px) scale(${0.96 + s * 0.04})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Animated vertical SVG signal conduit with flowing energy packet */
export const FlowConnector: React.FC<{
  height?: number;
  color?: string;
  fromFrame?: number;
  label?: string;
}> = ({ height = 44, color = C.cyan, fromFrame = 0, label }) => {
  const frame = useCurrentFrame();
  const draw = progressAt(frame, fromFrame, fromFrame + 18);
  const pulsePos = ((frame - fromFrame) * 3.2) % Math.max(height, 1);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        height,
        opacity: draw,
      }}
    >
      <svg width={36} height={height} viewBox={`0 0 36 ${height}`}>
        <line
          x1={18}
          y1={2}
          x2={18}
          y2={height - 10}
          stroke={`${color}44`}
          strokeWidth={3}
          strokeDasharray="5 5"
        />
        <line
          x1={18}
          y1={2}
          x2={18}
          y2={2 + (height - 12) * draw}
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
        />
        {draw > 0.7 && (
          <circle
            cx={18}
            cy={Math.min(height - 12, Math.max(4, pulsePos))}
            r={4.5}
            fill={color}
          />
        )}
        <polygon
          points={`11,${height - 12} 25,${height - 12} 18,${height - 2}`}
          fill={color}
          opacity={draw}
        />
      </svg>
      {label ? (
        <span
          style={{
            fontFamily: SO27_MONO,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 1.5,
            color,
            padding: "4px 12px",
            borderRadius: 999,
            background: `${color}18`,
            border: `1px solid ${color}55`,
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
};

/** Sleek dark code editor window frame */
export const CodeWindow: React.FC<{
  filename: string;
  statusLabel?: string;
  statusColor?: string;
  accent?: string;
  delay?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  filename,
  statusLabel,
  statusColor = C.green,
  accent = C.cyan,
  delay = 0,
  children,
  style,
}) => {
  const s = useSpring(delay, SNAPPY);
  return (
    <div
      style={{
        background: C.editor,
        border: `1.5px solid ${accent}55`,
        borderRadius: 22,
        padding: "18px 22px",
        boxShadow: `0 18px 46px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.08)`,
        opacity: s,
        transform: `translateY(${(1 - s) * 22}px) scale(${0.97 + s * 0.03})`,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.10)",
          paddingBottom: 11,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", gap: 7 }}>
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: C.red,
              }}
            />
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: C.amber,
              }}
            />
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: C.green,
              }}
            />
          </div>
          <span
            style={{
              fontFamily: SO27_MONO,
              fontSize: 17,
              fontWeight: 700,
              color: C.muted,
              marginLeft: 6,
            }}
          >
            {filename}
          </span>
        </div>
        {statusLabel ? (
          <span
            style={{
              fontFamily: SO27_MONO,
              fontSize: 15,
              fontWeight: 700,
              padding: "4px 12px",
              borderRadius: 999,
              background: `${statusColor}22`,
              border: `1px solid ${statusColor}66`,
              color: statusColor,
            }}
          >
            {statusLabel}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
};

import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  C,
  FC31_BANGLA,
  FC31_DEV_HERO,
  FC31_DISPLAY,
  FC31_MONO,
  FC31_SAFE,
} from "./config";

export const SNAPPY = { damping: 14, stiffness: 215, mass: 0.7 };
export const PUNCH = { damping: 12, stiffness: 265, mass: 0.65 };
export const HEAVY = { damping: 18, stiffness: 145, mass: 0.95 };

export const springAt = (
  frame: number,
  fps: number,
  delay = 0,
  config = SNAPPY
) => spring({ frame: Math.max(0, frame - delay), fps, config });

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

/**
 * Fast, purposeful whip/push/zoom transition wrapper.
 * - `instantEnter`: true for Scene 1 (Frame 0 = immediate pattern interrupt, NO fade-in!)
 * - `seamlessLoopExit`: true for Scene 6 so it smoothly resolves to Frame 0's hero composition.
 */
export const SceneShell: React.FC<{
  children: React.ReactNode;
  duration: number;
  instantEnter?: boolean;
  seamlessLoopExit?: boolean;
  direction?: "left" | "up" | "zoom";
}> = ({
  children,
  duration,
  instantEnter = false,
  seamlessLoopExit = false,
  direction = "left",
}) => {
  const frame = useCurrentFrame();

  const enterDur = 7;
  const exitDur = 6;

  const enterProgress = instantEnter
    ? 1
    : interpolate(frame, [0, enterDur], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });

  const exitProgress = seamlessLoopExit
    ? 0
    : interpolate(frame, [duration - exitDur, duration], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.cubic),
      });

  const txEnter = direction === "left" ? (1 - enterProgress) * 90 : 0;
  const tyEnter = direction === "up" ? (1 - enterProgress) * 70 : 0;
  const scaleEnter = direction === "zoom" ? 0.92 + enterProgress * 0.08 : 1;

  const txExit = direction === "left" ? -exitProgress * 75 : 0;
  const tyExit = direction === "up" ? -exitProgress * 55 : 0;

  // Continuous subtle camera push-in so no frame is ever static
  const driftZoom = interpolate(frame, [0, duration], [1, 1.034]);
  const opacity = instantEnter
    ? 1 - exitProgress * 0.85
    : Math.min(1, enterProgress * 1.4) * (1 - exitProgress * 0.85);

  return (
    <AbsoluteFill style={{ opacity }}>
      <AbsoluteFill
        style={{
          transform: `translate3d(${txEnter + txExit}px, ${tyEnter + tyExit}px, 0) scale(${
            scaleEnter * driftZoom
          })`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: FC31_SAFE.top,
            bottom: FC31_SAFE.bottom + 150,
            left: FC31_SAFE.left,
            right: FC31_SAFE.right,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Consistent dark navy studio backdrop featuring our signature young Bangladeshi developer
 * character in dark hoodie + laptop + neon cyan-purple rim light across every scene.
 */
export const StudioBackdrop: React.FC<{
  heroVisibility?: number;
  zoomScale?: number;
}> = ({ heroVisibility = 0.32, zoomScale = 1.0 }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 52) * 18;
  const driftY = Math.cos(frame / 68) * 14;
  const subtleZoom = zoomScale + Math.sin(frame / 85) * 0.015;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${C.bg} 0%, ${C.bg2} 55%, #040712 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Consistent Developer Character Plate */}
      <AbsoluteFill
        style={{
          opacity: heroVisibility,
          transform: `scale(${subtleZoom}) translate3d(${driftX * 0.4}px, ${driftY * 0.3}px, 0)`,
        }}
      >
        <Img
          src={staticFile(FC31_DEV_HERO)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 32%",
          }}
        />
      </AbsoluteFill>

      {/* Dark navy gradient veil to guarantee 100% text & code contrast */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,9,22,0.84) 0%, rgba(5,9,22,0.52) 38%, rgba(5,9,22,0.68) 68%, rgba(4,7,18,0.94) 100%)",
        }}
      />

      {/* Neon Cyan & Purple ambient rim light orbs */}
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          left: -260 + driftX * 2,
          top: 240 + driftY * 2,
          borderRadius: "50%",
          background: C.cyan,
          opacity: 0.13,
          filter: "blur(130px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          right: -260 - driftX * 2,
          top: 860 - driftY * 2,
          borderRadius: "50%",
          background: C.purple,
          opacity: 0.15,
          filter: "blur(135px)",
        }}
      />

      {/* Subtle moving engineering grid */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          backgroundPosition: `0 ${frame * 0.7}px`,
        }}
      />
    </AbsoluteFill>
  );
};

/** Subtle "AI শিখি" corner brand mark — never covers content, no lesson number */
export const BrandLogo: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 132,
      left: FC31_SAFE.left,
      zIndex: 88,
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "7px 16px",
      borderRadius: 999,
      background: "rgba(6, 11, 26, 0.72)",
      border: "1px solid rgba(34, 211, 238, 0.35)",
      backdropFilter: "blur(8px)",
    }}
  >
    <span
      style={{
        width: 9,
        height: 9,
        borderRadius: "50%",
        background: `linear-gradient(135deg, ${C.cyan}, ${C.purple})`,
        boxShadow: `0 0 10px ${C.cyan}`,
      }}
    />
    <span
      style={{
        fontFamily: FC31_BANGLA,
        fontWeight: 700,
        fontSize: 22,
        letterSpacing: 0.4,
        color: C.text,
      }}
    >
      AI শিখি
    </span>
  </div>
);

/** Compact developer mini-presence badge (consistent character anchor in UI-heavy scenes) */
export const DevBadge: React.FC<{
  label: string;
  accent?: string;
  delay?: number;
}> = ({ label, accent = C.cyan, delay = 0 }) => {
  const s = useSpring(delay, SNAPPY);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "8px 18px 8px 10px",
        borderRadius: 999,
        background: "rgba(8, 14, 34, 0.88)",
        border: `1.5px solid ${accent}66`,
        boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
        alignSelf: "flex-start",
        opacity: s,
        transform: `translateY(${(1 - s) * 14}px) scale(${0.94 + s * 0.06})`,
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          overflow: "hidden",
          border: `2px solid ${accent}`,
          boxShadow: `0 0 12px ${accent}66`,
          flexShrink: 0,
        }}
      >
        <Img
          src={staticFile(FC31_DEV_HERO)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "52% 38%",
            transform: "scale(1.85)",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: FC31_MONO,
          fontWeight: 700,
          fontSize: 20,
          letterSpacing: 1.2,
          color: accent,
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
    </div>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  accent?: string;
  delay?: number;
  highlighted?: boolean;
  style?: React.CSSProperties;
}> = ({ children, accent = C.cyan, delay = 0, highlighted = false, style }) => {
  const s = useSpring(delay, SNAPPY);
  return (
    <div
      style={{
        background: C.card,
        border: `2px solid ${highlighted ? accent : `${accent}4A`}`,
        borderRadius: 24,
        padding: "22px 24px",
        boxShadow: highlighted
          ? `0 0 36px ${accent}38, 0 18px 44px rgba(0,0,0,0.55)`
          : "0 18px 44px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.08)",
        opacity: s,
        transform: `translateY(${(1 - s) * 20}px) scale(${
          (0.96 + s * 0.04) * (highlighted ? 1.015 : 1)
        })`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Sleek phone-readable code / JSON terminal window (code text >= 34px) */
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
  statusColor = C.cyan,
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
        border: `2px solid ${accent}66`,
        borderRadius: 24,
        padding: "20px 24px",
        boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 32px ${accent}1F`,
        opacity: s,
        transform: `translateY(${(1 - s) * 18}px) scale(${0.97 + s * 0.03})`,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
          paddingBottom: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", gap: 7 }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: C.red,
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: C.purple,
              }}
            />
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: C.cyan,
              }}
            />
          </div>
          <span
            style={{
              fontFamily: FC31_MONO,
              fontSize: 20,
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
              fontFamily: FC31_MONO,
              fontSize: 18,
              fontWeight: 700,
              padding: "5px 14px",
              borderRadius: 999,
              background: `${statusColor}22`,
              border: `1.5px solid ${statusColor}88`,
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

/** Animated vertical energy conduit between diagram stages */
export const FlowConnector: React.FC<{
  height?: number;
  color?: string;
  fromFrame?: number;
  label?: string;
  reverse?: boolean;
}> = ({ height = 50, color = C.cyan, fromFrame = 0, label, reverse = false }) => {
  const frame = useCurrentFrame();
  const draw = progressAt(frame, fromFrame, fromFrame + 14);
  const travel = ((Math.max(0, frame - fromFrame) * 3.8) % Math.max(height - 14, 1)) + 4;
  const pulsePos = reverse ? height - 4 - travel : Math.min(height - 12, travel);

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
          y1={reverse ? 10 : 2}
          x2={18}
          y2={reverse ? height - 2 : height - 10}
          stroke={`${color}44`}
          strokeWidth={3.5}
          strokeDasharray="6 5"
        />
        {reverse ? (
          <line
            x1={18}
            y1={height - 2}
            x2={18}
            y2={height - 2 - (height - 12) * draw}
            stroke={color}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        ) : (
          <line
            x1={18}
            y1={2}
            x2={18}
            y2={2 + (height - 12) * draw}
            stroke={color}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        )}
        {draw > 0.6 && (
          <circle cx={18} cy={Math.max(10, pulsePos)} r={5} fill={color} />
        )}
        {reverse ? (
          <polygon
            points={`10,13 26,13 18,1`}
            fill={color}
            opacity={draw}
          />
        ) : (
          <polygon
            points={`10,${height - 13} 26,${height - 13} 18,${height - 1}`}
            fill={color}
            opacity={draw}
          />
        )}
      </svg>
      {label ? (
        <span
          style={{
            fontFamily: FC31_MONO,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 1.4,
            color,
            padding: "4px 14px",
            borderRadius: 999,
            background: `${color}1C`,
            border: `1.5px solid ${color}66`,
          }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
};

export const SectionTitle: React.FC<{
  children: React.ReactNode;
  color?: string;
  delay?: number;
  size?: number;
}> = ({ children, color = C.text, delay = 2, size = 54 }) => {
  const s = useSpring(delay, PUNCH);
  return (
    <div
      style={{
        fontFamily: FC31_DISPLAY,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.12,
        letterSpacing: -1,
        color,
        opacity: s,
        transform: `translateY(${(1 - s) * 22}px) scale(${0.95 + s * 0.05})`,
      }}
    >
      {children}
    </div>
  );
};

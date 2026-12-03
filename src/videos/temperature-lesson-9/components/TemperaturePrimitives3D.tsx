import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { SfxLayer, type SfxCue } from "../../../components/SfxLayer";
import {
  TEMP_C,
  TEMP_DISPLAY,
  TEMP_LEAD_SEC,
  TEMP_MONO,
  TEMP_SAFE_ZONE,
  getTempScene,
  type TempSceneId,
} from "../config";

export const SPRING_CINEMATIC = { damping: 24, stiffness: 115, mass: 0.95 };
export const SPRING_SNAPPY = { damping: 20, stiffness: 175, mass: 0.78 };

export const useTempVoice = (id: TempSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getTempScene(id);
  const voiceSec = Math.max(0, frame / fps - TEMP_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return { frame, fps, voiceSec, progress, scene };
};

export const SceneFrame: React.FC<{
  readonly sceneId: TempSceneId;
  readonly children: React.ReactNode;
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
  readonly sfx?: readonly SfxCue[];
  readonly camPanX?: [number, number];
  readonly camZoom?: [number, number];
}> = ({
  sceneId,
  children,
  hasVoiceover = true,
  hasSfx = true,
  sfx = [],
  camPanX = [0, 0],
  camZoom = [0.992, 1.02],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getTempScene(sceneId);

  const scale = interpolate(frame, [0, scene.sceneFrames], camZoom, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tx = interpolate(frame, [0, Math.min(45, scene.sceneFrames)], camPanX, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {hasVoiceover ? (
        <Sequence
          name={`VO · Scene ${scene.number}`}
          from={Math.round(TEMP_LEAD_SEC * fps)}
          layout="none"
        >
          <Audio src={staticFile(scene.audioFile)} volume={1} />
        </Sequence>
      ) : null}

      {hasSfx && sfx.length > 0 ? <SfxLayer cues={sfx} /> : null}

      {/* Strictly Facebook-Reels-safe content stage (880 x 1360 usable area) */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${tx}px, 0, 0) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: TEMP_SAFE_ZONE.top,
            bottom: TEMP_SAFE_ZONE.bottom,
            left: TEMP_SAFE_ZONE.left,
            right: TEMP_SAFE_ZONE.right,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const MinimalBadge: React.FC<{
  readonly text: string;
  readonly accent?: string;
  readonly size?: "sm" | "md";
  readonly delayFrames?: number;
}> = ({ text, accent = TEMP_C.blue, size = "sm", delayFrames = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: size === "md" ? "10px 22px" : "7px 16px",
        borderRadius: 999,
        background: `linear-gradient(135deg, ${accent}24 0%, rgba(4, 11, 32, 0.9) 100%)`,
        border: `1.5px solid ${accent}80`,
        boxShadow: `0 10px 28px rgba(0, 0, 0, 0.52), 0 0 22px ${accent}33`,
        fontFamily: TEMP_MONO,
        fontSize: size === "md" ? 21 : 17,
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: TEMP_C.text,
        textTransform: "uppercase",
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [12, 0])}px)`,
      }}
    >
      <span
        style={{
          width: size === "md" ? 9 : 7,
          height: size === "md" ? 9 : 7,
          borderRadius: "50%",
          backgroundColor: accent,
          boxShadow: `0 0 12px ${accent}`,
          flexShrink: 0,
        }}
      />
      <span>{text}</span>
    </div>
  );
};

export const HoloPanel3D: React.FC<{
  readonly children: React.ReactNode;
  readonly accent?: string;
  readonly tiltY?: number;
  readonly tiltX?: number;
  readonly glow?: boolean;
  readonly style?: React.CSSProperties;
}> = ({
  children,
  accent = TEMP_C.blue,
  tiltY = 0,
  tiltX = 0,
  glow = true,
  style,
}) => {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 24,
        background: `linear-gradient(160deg, rgba(10, 24, 58, 0.9) 0%, rgba(4, 10, 28, 0.94) 100%)`,
        border: `1.5px solid ${accent}66`,
        boxShadow: glow
          ? `0 22px 54px rgba(0, 0, 0, 0.65), 0 0 36px ${accent}28, inset 0 1px 0 rgba(255,255,255,0.12)`
          : `0 16px 38px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.08)`,
        transform:
          tiltY !== 0 || tiltX !== 0
            ? `perspective(1100px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`
            : undefined,
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Top specular highlight bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 24,
          right: 24,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          opacity: 0.75,
        }}
      />
      {children}
    </div>
  );
};

export const AiProcessorCore3D: React.FC<{
  readonly size?: number;
  readonly mode?: "dual" | "blue" | "orange";
  readonly coreLabel?: string;
  readonly subLabel?: string;
  readonly pulseBoost?: number;
}> = ({
  size = 310,
  mode = "dual",
  coreLabel = "LLM",
  subLabel = "CORE",
  pulseBoost = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const leftColor = mode === "orange" ? TEMP_C.orange : TEMP_C.blue;
  const rightColor = mode === "blue" ? TEMP_C.blue : TEMP_C.orange;
  const ringRotA = t * 24;
  const ringRotB = -t * 18;
  const corePulse = 0.88 + Math.sin(t * 3.4) * 0.12 * pulseBoost;

  const pins = [-66, -33, 0, 33, 66];

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Ambient split halo behind processor */}
      <div
        style={{
          position: "absolute",
          inset: -size * 0.14,
          borderRadius: "50%",
          background: `radial-gradient(circle at 35% 50%, ${leftColor}38 0%, transparent 56%), radial-gradient(circle at 65% 50%, ${rightColor}38 0%, transparent 56%)`,
          filter: "blur(22px)",
          opacity: corePulse,
        }}
      />

      <svg
        width={size}
        height={size}
        viewBox="-160 -160 320 320"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="procShell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#122654" />
            <stop offset="50%" stopColor="#071330" />
            <stop offset="100%" stopColor="#03091B" />
          </linearGradient>
          <linearGradient id="procRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={leftColor} />
            <stop offset="50%" stopColor="#94A3B8" stopOpacity="0.45" />
            <stop offset="100%" stopColor={rightColor} />
          </linearGradient>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="55%" stopColor={leftColor} stopOpacity="0.16" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Outer counter-rotating orbital telemetry rings */}
        <g transform={`rotate(${ringRotA})`}>
          <circle
            r="142"
            fill="none"
            stroke={leftColor}
            strokeWidth="1.8"
            strokeDasharray="34 22 8 22"
            opacity="0.55"
          />
        </g>
        <g transform={`rotate(${ringRotB})`}>
          <circle
            r="124"
            fill="none"
            stroke={rightColor}
            strokeWidth="1.6"
            strokeDasharray="18 28 46 28"
            opacity="0.5"
          />
        </g>

        {/* Metallic circuit pins (top, bottom, left, right) */}
        {pins.map((pos, idx) => {
          const pinGlow = 0.45 + 0.55 * Math.sin(t * 4.2 + idx * 1.1);
          return (
            <g key={pos}>
              {/* Left pins */}
              <line
                x1="-112"
                y1={pos}
                x2="-84"
                y2={pos}
                stroke={leftColor}
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity={0.45 + pinGlow * 0.45}
              />
              {/* Right pins */}
              <line
                x1="84"
                y1={pos}
                x2="112"
                y2={pos}
                stroke={rightColor}
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity={0.45 + pinGlow * 0.45}
              />
              {/* Top pins */}
              <line
                x1={pos}
                y1="-112"
                x2={pos}
                y2="-84"
                stroke={pos < 0 ? leftColor : rightColor}
                strokeWidth="3"
                strokeLinecap="round"
                opacity={0.35 + pinGlow * 0.4}
              />
              {/* Bottom pins */}
              <line
                x1={pos}
                y1="84"
                x2={pos}
                y2="112"
                stroke={pos < 0 ? leftColor : rightColor}
                strokeWidth="3"
                strokeLinecap="round"
                opacity={0.35 + pinGlow * 0.4}
              />
            </g>
          );
        })}

        {/* Main 3D beveled silicon package */}
        <rect
          x="-86"
          y="-86"
          width="172"
          height="172"
          rx="26"
          fill="url(#procShell)"
          stroke="url(#procRim)"
          strokeWidth="3"
        />

        {/* Inner recessed die frame */}
        <rect
          x="-64"
          y="-64"
          width="128"
          height="128"
          rx="18"
          fill="#040B1F"
          stroke="rgba(248, 250, 252, 0.16)"
          strokeWidth="1.5"
        />

        {/* Luminous core glow */}
        <circle r="56" fill="url(#coreGlow)" opacity={corePulse} />

        {/* Corner LED nodes */}
        <circle cx="-50" cy="-50" r="3.5" fill={leftColor} />
        <circle cx="-50" cy="50" r="3.5" fill={leftColor} />
        <circle cx="50" cy="-50" r="3.5" fill={rightColor} />
        <circle cx="50" cy="50" r="3.5" fill={rightColor} />
      </svg>

      {/* Crisp typography center label */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: TEMP_DISPLAY,
            fontSize: size * 0.145,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: TEMP_C.text,
            lineHeight: 1,
            textShadow: `0 0 22px ${leftColor}88`,
          }}
        >
          {coreLabel}
        </div>
        {subLabel ? (
          <div
            style={{
              marginTop: 6,
              fontFamily: TEMP_MONO,
              fontSize: Math.max(12, size * 0.052),
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: TEMP_C.textMuted,
            }}
          >
            {subLabel}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const ProbabilityBar3D: React.FC<{
  readonly label: string;
  readonly percent: number;
  readonly accent: string;
  readonly maxHeight?: number;
  readonly barWidth?: number;
  readonly dominant?: boolean;
  readonly showPercent?: boolean;
}> = ({
  label,
  percent,
  accent,
  maxHeight = 290,
  barWidth = 78,
  dominant = false,
  showPercent = true,
}) => {
  const clamped = Math.max(3, Math.min(100, percent));
  const fillH = Math.max(14, (clamped / 100) * maxHeight);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        width: barWidth + 24,
      }}
    >
      {showPercent ? (
        <div
          style={{
            fontFamily: TEMP_MONO,
            fontSize: dominant ? 24 : 18,
            fontWeight: 700,
            color: dominant ? TEMP_C.text : TEMP_C.textMuted,
            textShadow: dominant ? `0 0 18px ${accent}` : "none",
          }}
        >
          {Math.round(percent)}%
        </div>
      ) : null}

      {/* Vertical track */}
      <div
        style={{
          position: "relative",
          width: barWidth,
          height: maxHeight,
          borderRadius: 14,
          background: "rgba(4, 12, 32, 0.78)",
          border: `1px solid ${dominant ? `${accent}88` : "rgba(148, 163, 184, 0.16)"}`,
          display: "flex",
          alignItems: "flex-end",
          padding: 4,
          overflow: "hidden",
          boxShadow: dominant
            ? `0 0 34px ${accent}55, inset 0 0 20px ${accent}22`
            : "inset 0 2px 10px rgba(0, 0, 0, 0.55)",
        }}
      >
        {/* Glowing 3D bar column */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: fillH,
            borderRadius: 10,
            background: dominant
              ? `linear-gradient(180deg, #FFFFFF 0%, ${accent} 18%, ${accent}BB 100%)`
              : `linear-gradient(180deg, ${accent}DD 0%, ${accent}66 100%)`,
            boxShadow: dominant
              ? `0 0 28px ${accent}, 0 -4px 16px #FFFFFF88`
              : `0 0 14px ${accent}55`,
          }}
        >
          {/* Specular vertical sheen */}
          <div
            style={{
              position: "absolute",
              top: 4,
              bottom: 4,
              left: 6,
              width: "26%",
              borderRadius: 6,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.04) 100%)",
            }}
          />
        </div>
      </div>

      <div
        style={{
          fontFamily: TEMP_MONO,
          fontSize: 16,
          fontWeight: dominant ? 700 : 500,
          color: dominant ? TEMP_C.text : TEMP_C.textDim,
          letterSpacing: "0.04em",
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const TokenPathwayGraph: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly mode: "focused" | "branching";
  readonly accent: string;
  readonly tokens: readonly { readonly label: string; readonly weight: number }[];
}> = ({ width = 760, height = 220, mode, accent, tokens }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const startX = 48;
  const startY = height / 2;
  const endX = width - 130;

  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      <defs>
        <filter id={`glow-${mode}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {tokens.map((tok, i) => {
        const yStep = height / (tokens.length + 1);
        const endY = yStep * (i + 1);
        const isPrimary = mode === "focused" ? i === 0 : tok.weight > 0.14;
        const strokeW = mode === "focused" ? (i === 0 ? 5 : 1.4) : 2.2 + tok.weight * 5;
        const opacity = mode === "focused" ? (i === 0 ? 1 : 0.18) : 0.45 + tok.weight * 1.4;
        const c1x = startX + (endX - startX) * 0.45;
        const c2x = startX + (endX - startX) * 0.6;
        const d = `M ${startX} ${startY} C ${c1x} ${startY}, ${c2x} ${endY}, ${endX} ${endY}`;

        const dashOffset = -(t * (mode === "focused" ? 160 : 120 + i * 24));

        return (
          <g key={tok.label}>
            {/* Base pathway */}
            <path
              d={d}
              fill="none"
              stroke={accent}
              strokeWidth={strokeW}
              opacity={Math.min(0.95, opacity * 0.55)}
            />

            {/* Animated glowing energy pulse along pathway */}
            {isPrimary ? (
              <path
                d={d}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={Math.max(2, strokeW * 0.6)}
                strokeDasharray="28 96"
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                filter={`url(#glow-${mode})`}
                opacity={mode === "focused" ? 0.95 : 0.85}
              />
            ) : null}

            {/* Target token node */}
            <circle
              cx={endX}
              cy={endY}
              r={isPrimary ? 8 : 4.5}
              fill={isPrimary ? accent : TEMP_C.navy}
              stroke={accent}
              strokeWidth={2}
              opacity={Math.min(1, opacity)}
            />

            <text
              x={endX + 18}
              y={endY + 6}
              fill={isPrimary ? TEMP_C.text : TEMP_C.textDim}
              fontFamily={TEMP_MONO}
              fontSize={isPrimary ? 19 : 15}
              fontWeight={isPrimary ? 700 : 500}
              opacity={Math.min(1, opacity + 0.1)}
            >
              {tok.label}
            </text>
          </g>
        );
      })}

      {/* Source processor emitter node */}
      <circle
        cx={startX}
        cy={startY}
        r={14}
        fill={TEMP_C.navy}
        stroke={accent}
        strokeWidth={3.5}
      />
      <circle cx={startX} cy={startY} r={5.5} fill="#FFFFFF" />
    </svg>
  );
};

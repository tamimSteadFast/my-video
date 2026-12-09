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
  INF_C,
  INF_DISPLAY,
  INF_LEAD_SEC,
  INF_MONO,
  INF_SAFE_ZONE,
  getInfScene,
  type InfSceneId,
} from "../config";

export const SPRING_CINEMATIC = { damping: 24, stiffness: 118, mass: 0.94 };
export const SPRING_SNAPPY = { damping: 20, stiffness: 185, mass: 0.75 };
export const SPRING_LASER = { damping: 18, stiffness: 220, mass: 0.65 };

export const useInfVoice = (id: InfSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getInfScene(id);
  const voiceSec = Math.max(0, frame / fps - INF_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return { frame, fps, voiceSec, progress, scene };
};

export const SceneFrame: React.FC<{
  readonly sceneId: InfSceneId;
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
  camZoom = [0.992, 1.018],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getInfScene(sceneId);

  const scale = interpolate(frame, [0, scene.sceneFrames], camZoom, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tx = interpolate(frame, [0, Math.min(48, scene.sceneFrames)], camPanX, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {hasVoiceover ? (
        <Sequence
          name={`VO · Scene ${scene.number}`}
          from={Math.round(INF_LEAD_SEC * fps)}
          layout="none"
        >
          <Audio src={staticFile(scene.audioFile)} volume={1} />
        </Sequence>
      ) : null}

      {hasSfx && sfx.length > 0 ? <SfxLayer cues={sfx} /> : null}

      {/* Strictly Reels-safe content stage (880 x 1360 usable area) */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${tx}px, 0, 0) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: INF_SAFE_ZONE.top,
            bottom: INF_SAFE_ZONE.bottom,
            left: INF_SAFE_ZONE.left,
            right: INF_SAFE_ZONE.right,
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
}> = ({ text, accent = INF_C.cyanNeon, size = "sm", delayFrames = 0 }) => {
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
        padding: size === "md" ? "10px 22px" : "7px 18px",
        borderRadius: 999,
        background: `${accent}1A`,
        border: `1.5px solid ${accent}77`,
        boxShadow: `0 0 24px ${accent}2E`,
        fontFamily: INF_MONO,
        fontSize: size === "md" ? 20 : 17,
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: INF_C.text,
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [-12, 0])}px)`,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: accent,
          boxShadow: `0 0 12px ${accent}`,
        }}
      />
      {text}
    </div>
  );
};

export const HoloPanel3D: React.FC<{
  readonly children: React.ReactNode;
  readonly accent?: string;
  readonly glow?: boolean;
  readonly style?: React.CSSProperties;
}> = ({ children, accent = INF_C.cyan, glow = false, style }) => (
  <div
    style={{
      position: "relative",
      borderRadius: 26,
      background: `linear-gradient(155deg, ${INF_C.card} 0%, rgba(3, 10, 28, 0.95) 100%)`,
      border: `1.5px solid ${accent}${glow ? "BB" : "4A"}`,
      boxShadow: glow
        ? `0 20px 60px rgba(0, 0, 0, 0.65), 0 0 40px ${accent}38, inset 0 1px 0 rgba(186, 230, 253, 0.16)`
        : `0 16px 46px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(186, 230, 253, 0.08)`,
      backdropFilter: "blur(14px)",
      overflow: "hidden",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0,
        left: "12%",
        right: "12%",
        height: 2,
        background: `linear-gradient(90deg, transparent, ${accent}CC, transparent)`,
        opacity: glow ? 0.95 : 0.45,
        pointerEvents: "none",
      }}
    />
    {children}
  </div>
);

export const SceneTitleBlock: React.FC<{
  readonly badge: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly accent?: string;
}> = ({ badge, title, subtitle, accent = INF_C.cyanNeon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        textAlign: "center",
      }}
    >
      <MinimalBadge text={badge} accent={accent} />
      <div
        style={{
          fontFamily: INF_DISPLAY,
          fontSize: 48,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.06,
          color: INF_C.text,
          textShadow: `0 0 34px ${accent}48`,
          opacity: interpolate(titleEnter, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(titleEnter, [0, 1], [16, 0])}px)`,
        }}
      >
        {title}
      </div>
      {subtitle ? (
        <div
          style={{
            fontFamily: INF_MONO,
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: INF_C.textMuted,
            opacity: interpolate(titleEnter, [0, 1], [0, 0.92]),
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};

export const PillTag: React.FC<{
  readonly text: string;
  readonly accent: string;
  readonly active?: boolean;
}> = ({ text, accent, active = true }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      padding: "5px 14px",
      borderRadius: 999,
      background: active ? `${accent}26` : "rgba(15, 23, 42, 0.65)",
      border: `1.5px solid ${active ? accent : "rgba(148, 163, 184, 0.25)"}`,
      fontFamily: INF_MONO,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: "0.1em",
      color: active ? INF_C.text : INF_C.textDim,
    }}
  >
    {text}
  </span>
);

export type InfProcessorMode =
  | "idle"
  | "scan"
  | "predict"
  | "train"
  | "api"
  | "metrics"
  | "live";

const LAYER_X = [74, 146, 218, 286] as const;
const LAYER_NODES: readonly (readonly number[])[] = [
  [76, 130, 184],
  [58, 106, 154, 202],
  [58, 106, 154, 202],
  [96, 164],
];

/**
 * Signature Futuristic AI Processor used across Lesson 15 scenes
 * to preserve AI Engineering series visual identity with live inference beams.
 */
export const AiProcessorCore: React.FC<{
  readonly size?: number;
  readonly mode?: InfProcessorMode;
  readonly statusLabel?: string;
  readonly accent?: string;
  readonly particleSpeed?: number;
}> = ({
  size = 280,
  mode = "idle",
  statusLabel = "INFERENCE CORE",
  accent,
  particleSpeed = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const coreAccent =
    accent ??
    (mode === "scan"
      ? INF_C.crimson
      : mode === "predict" || mode === "live"
        ? INF_C.emerald
        : mode === "train"
          ? INF_C.blueBright
          : mode === "api"
            ? INF_C.skyBright
            : INF_C.cyanNeon);

  const ringRot = (t * 24 * particleSpeed) % 360;
  const counterRot = (-t * 17 * particleSpeed) % 360;
  const pulse = 0.68 + 0.32 * Math.sin(t * 4.4);

  const edges: { x1: number; y1: number; x2: number; y2: number; idx: number }[] = [];
  let edgeIdx = 0;
  for (let l = 0; l < LAYER_X.length - 1; l++) {
    const x1 = LAYER_X[l];
    const x2 = LAYER_X[l + 1];
    for (const y1 of LAYER_NODES[l]) {
      for (const y2 of LAYER_NODES[l + 1]) {
        edges.push({ x1, y1, x2, y2, idx: edgeIdx++ });
      }
    }
  }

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
      {/* Volumetric back halo */}
      <div
        style={{
          position: "absolute",
          inset: "8%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${coreAccent}55 0%, ${INF_C.blue}22 50%, transparent 74%)`,
          filter: "blur(24px)",
          opacity: 0.72 + pulse * 0.25,
          pointerEvents: "none",
        }}
      />

      <svg
        width={size}
        height={size}
        viewBox="0 0 360 360"
        style={{ overflow: "visible", position: "relative", zIndex: 2 }}
      >
        <defs>
          <linearGradient id={`infChipGrad-${mode}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0D2757" />
            <stop offset="52%" stopColor="#06142E" />
            <stop offset="100%" stopColor="#030A1C" />
          </linearGradient>
          <linearGradient id={`infRimGrad-${mode}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={coreAccent} />
            <stop offset="50%" stopColor={INF_C.blue} />
            <stop offset="100%" stopColor={INF_C.cyanBright} />
          </linearGradient>
        </defs>

        {/* Outer rotating precision telemetry ring */}
        <g transform={`rotate(${ringRot} 180 180)`}>
          <circle
            cx={180}
            cy={180}
            r={168}
            fill="none"
            stroke={coreAccent}
            strokeWidth={1.6}
            strokeDasharray="18 12 6 12"
            opacity={0.62}
          />
        </g>

        {/* Counter-rotating inner tech ring */}
        <g transform={`rotate(${counterRot} 180 180)`}>
          <circle
            cx={180}
            cy={180}
            r={154}
            fill="none"
            stroke={INF_C.blueBright}
            strokeWidth={1.4}
            strokeDasharray="40 16"
            opacity={0.44}
          />
        </g>

        {/* Metallic silicon pins */}
        {[120, 150, 180, 210, 240].map((pos, idx) => (
          <React.Fragment key={idx}>
            <line
              x1={pos}
              y1={28}
              x2={pos}
              y2={54}
              stroke={coreAccent}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.78}
            />
            <line
              x1={pos}
              y1={306}
              x2={pos}
              y2={332}
              stroke={coreAccent}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.78}
            />
            <line
              x1={28}
              y1={pos}
              x2={54}
              y2={pos}
              stroke={INF_C.cyanBright}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.78}
            />
            <line
              x1={306}
              y1={pos}
              x2={332}
              y2={pos}
              stroke={INF_C.cyanBright}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.78}
            />
          </React.Fragment>
        ))}

        {/* Octagonal Futuristic AI Processor Chassis */}
        <polygon
          points="94,48 266,48 312,94 312,266 266,312 94,312 48,266 48,94"
          fill={`url(#infChipGrad-${mode})`}
          stroke={`url(#infRimGrad-${mode})`}
          strokeWidth={3}
        />

        {/* Inner recessed silicon die */}
        <polygon
          points="106,62 254,62 298,106 298,254 254,298 106,298 62,254 62,106"
          fill="rgba(2, 8, 23, 0.86)"
          stroke={`${coreAccent}55`}
          strokeWidth={1.5}
        />

        {/* Forward-pass Neural Network Synapses + Traveling Light Particles */}
        <g transform="translate(0, 48)">
          {edges.map((e) => {
            const pPhase = (t * 0.92 * particleSpeed + e.idx * 0.17) % 1;
            const px = e.x1 + (e.x2 - e.x1) * pPhase;
            const py = e.y1 + (e.y2 - e.y1) * pPhase;
            const showParticle = e.idx % 3 === 0;
            return (
              <React.Fragment key={e.idx}>
                <line
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke={e.idx % 2 === 0 ? coreAccent : INF_C.blue}
                  strokeWidth={1.15}
                  opacity={0.28 + 0.14 * Math.sin(t * 3 + e.idx)}
                />
                {showParticle ? (
                  <circle
                    cx={px}
                    cy={py}
                    r={2.9}
                    fill={INF_C.cyanBright}
                    opacity={0.95}
                  />
                ) : null}
              </React.Fragment>
            );
          })}

          {LAYER_X.map((x, lIdx) =>
            LAYER_NODES[lIdx].map((y, nIdx) => {
              const nodePulse = 0.65 + 0.35 * Math.sin(t * 4.5 - lIdx * 0.9 + nIdx);
              return (
                <g key={`${lIdx}-${nIdx}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={9.5}
                    fill={coreAccent}
                    opacity={0.22 * nodePulse}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={5.2}
                    fill="#041028"
                    stroke={lIdx === 3 ? coreAccent : INF_C.cyanBright}
                    strokeWidth={2}
                  />
                </g>
              );
            }),
          )}
        </g>

        {/* Bottom Processor Telemetry Bar */}
        <rect
          x={104}
          y={266}
          width={152}
          height={24}
          rx={12}
          fill="rgba(3, 12, 32, 0.94)"
          stroke={`${coreAccent}88`}
          strokeWidth={1.2}
        />
        <text
          x={180}
          y={282}
          textAnchor="middle"
          fill={INF_C.text}
          fontFamily={INF_MONO}
          fontSize={11}
          fontWeight={700}
          letterSpacing={1.3}
        >
          {statusLabel}
        </text>
      </svg>
    </div>
  );
};

/**
 * Crisp octagonal STOP sign with optional computer-vision detection reticle & laser sweep.
 */
export const StopSignVector: React.FC<{
  readonly size?: number;
  readonly showReticle?: boolean;
  readonly locked?: boolean;
  readonly scanBeam?: boolean;
  readonly tagText?: string;
}> = ({
  size = 160,
  showReticle = false,
  locked = false,
  scanBeam = false,
  tagText,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const reticleColor = locked ? INF_C.emeraldBright : INF_C.cyanNeon;
  const scanY = 18 + ((t * 95) % 104);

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
      <svg
        width={size}
        height={size}
        viewBox="0 0 140 140"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="stopSignFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F43F5E" />
            <stop offset="55%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
        </defs>

        {/* Subtle outer glow */}
        <polygon
          points="48,14 92,14 126,48 126,92 92,126 48,126 14,92 14,48"
          fill="rgba(244, 63, 94, 0.22)"
          transform="scale(1.06)"
          style={{ transformOrigin: "70px 70px" }}
        />

        {/* Metallic outer octagonal rim */}
        <polygon
          points="48,16 92,16 124,48 124,92 92,124 48,124 16,92 16,48"
          fill="url(#stopSignFill)"
          stroke="#F8FAFC"
          strokeWidth={4}
          strokeLinejoin="round"
        />

        {/* Inner white ring */}
        <polygon
          points="50,22 90,22 118,50 118,90 90,118 50,118 22,90 22,50"
          fill="none"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth={2}
        />

        {/* Bold STOP lettering */}
        <text
          x={70}
          y={79}
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily={INF_DISPLAY}
          fontSize={29}
          fontWeight={700}
          letterSpacing={2}
        >
          STOP
        </text>

        {/* Computer-Vision Bounding Box Reticle */}
        {showReticle ? (
          <g>
            <path
              d="M6 26 V6 H26 M114 6 H134 V26 M134 114 V134 H114 M26 134 H6 V114"
              fill="none"
              stroke={reticleColor}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <rect
              x={6}
              y={6}
              width={128}
              height={128}
              fill="none"
              stroke={reticleColor}
              strokeWidth={1}
              strokeDasharray="6 6"
              opacity={0.45}
            />
          </g>
        ) : null}

        {/* Laser scanner line */}
        {scanBeam ? (
          <g>
            <line
              x1={10}
              y1={scanY}
              x2={130}
              y2={scanY}
              stroke={INF_C.cyanNeon}
              strokeWidth={2.5}
              opacity={0.92}
            />
            <rect
              x={10}
              y={Math.max(10, scanY - 12)}
              width={120}
              height={12}
              fill={INF_C.cyanNeon}
              opacity={0.18}
            />
          </g>
        ) : null}
      </svg>

      {tagText ? (
        <div
          style={{
            position: "absolute",
            top: -16,
            left: "50%",
            transform: "translateX(-50%)",
            padding: "3px 10px",
            borderRadius: 6,
            background: locked ? INF_C.emerald : "rgba(2, 8, 23, 0.92)",
            border: `1.5px solid ${reticleColor}`,
            fontFamily: INF_MONO,
            fontSize: 12,
            fontWeight: 700,
            color: locked ? "#020817" : reticleColor,
            whiteSpace: "nowrap",
            boxShadow: `0 0 16px ${reticleColor}66`,
          }}
        >
          {tagText}
        </div>
      ) : null}
    </div>
  );
};

/**
 * Multi-variant Traffic Sign vector glyphs for Dataset & Feature Extraction.
 */
export const TrafficSignGlyph: React.FC<{
  readonly kind: "stop" | "speed" | "yield" | "turn";
  readonly size?: number;
}> = ({ kind, size = 84 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Holographic corner reticle */}
      <path
        d="M6 20 V6 H20 M80 6 H94 V20 M94 80 V94 H80 M20 94 H6 V80"
        stroke={INF_C.cyan}
        strokeWidth={1.8}
        strokeLinecap="round"
        opacity={0.45}
      />

      {kind === "stop" ? (
        <g>
          <polygon
            points="35,16 65,16 84,35 84,65 65,84 35,84 16,65 16,35"
            fill="rgba(244, 63, 94, 0.28)"
            stroke={INF_C.crimson}
            strokeWidth={3}
          />
          <text
            x={50}
            y={56}
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily={INF_DISPLAY}
            fontSize={18}
            fontWeight={700}
          >
            STOP
          </text>
        </g>
      ) : kind === "speed" ? (
        <g>
          <circle
            cx={50}
            cy={50}
            r={33}
            fill="rgba(59, 130, 246, 0.16)"
            stroke={INF_C.crimson}
            strokeWidth={4}
          />
          <circle
            cx={50}
            cy={50}
            r={27}
            fill="rgba(2, 8, 23, 0.72)"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth={1.2}
          />
          <text
            x={50}
            y={58}
            textAnchor="middle"
            fill={INF_C.text}
            fontFamily={INF_MONO}
            fontSize={22}
            fontWeight={700}
          >
            60
          </text>
        </g>
      ) : kind === "yield" ? (
        <g>
          <polygon
            points="16,24 84,24 50,82"
            fill="rgba(245, 158, 11, 0.2)"
            stroke={INF_C.amber}
            strokeWidth={3.5}
            strokeLinejoin="round"
          />
          <text
            x={50}
            y={48}
            textAnchor="middle"
            fill={INF_C.amberBright}
            fontFamily={INF_MONO}
            fontSize={11}
            fontWeight={700}
          >
            YIELD
          </text>
        </g>
      ) : (
        <g>
          <polygon
            points="50,14 86,50 50,86 14,50"
            fill="rgba(245, 158, 11, 0.2)"
            stroke={INF_C.amberBright}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <path
            d="M42 66 V46 C42 40 46 37 52 37 H61 M55 31 L63 37 L55 43"
            stroke={INF_C.text}
            strokeWidth={3.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
};

/**
 * Futuristic Autonomous Vehicle HUD with animated road lanes & LiDAR perception cone.
 */
export const AutonomousCarHud: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly stopSignActive?: boolean;
  readonly locked?: boolean;
}> = ({ width = 760, height = 390, stopSignActive = true, locked = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const dashOffset = -(t * 140) % 60;
  const wavePhase = (t * 0.9) % 1;
  const coneColor = locked ? INF_C.emeraldBright : INF_C.cyanNeon;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: 24,
        background: "linear-gradient(180deg, rgba(4, 13, 34, 0.92) 0%, rgba(2, 8, 23, 0.96) 100%)",
        border: `1.5px solid ${INF_C.cyan}55`,
        boxShadow: `0 22px 54px rgba(0, 0, 0, 0.65), 0 0 36px ${INF_C.cyanGlow}`,
        overflow: "hidden",
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 760 390"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="lidarCone" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={coneColor} stopOpacity="0.42" />
            <stop offset="70%" stopColor={coneColor} stopOpacity="0.12" />
            <stop offset="100%" stopColor={coneColor} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="roadSurface" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071636" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#030A1C" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* Perspective Asphalt Road */}
        <polygon points="270,38 490,38 690,390 70,390" fill="url(#roadSurface)" />
        <line x1="270" y1="38" x2="70" y2="390" stroke={INF_C.blueBright} strokeWidth={2.5} opacity={0.55} />
        <line x1="490" y1="38" x2="690" y2="390" stroke={INF_C.blueBright} strokeWidth={2.5} opacity={0.55} />

        {/* Animated Center Lane Markings */}
        <line
          x1="380"
          y1="42"
          x2="380"
          y2="390"
          stroke={INF_C.amberBright}
          strokeWidth={4}
          strokeDasharray="28 32"
          strokeDashoffset={dashOffset}
          opacity={0.75}
        />

        {/* Forward LiDAR / Vision Cone radiating from Car */}
        <polygon points="380,275 190,48 570,48" fill="url(#lidarCone)" />
        {[0, 0.33, 0.66].map((offset, idx) => {
          const p = (wavePhase + offset) % 1;
          const r = 45 + p * 195;
          const alpha = (1 - p) * 0.72;
          return (
            <path
              key={idx}
              d={`M ${380 - r * 0.68} ${275 - r * 0.78} Q 380 ${275 - r * 1.05} ${380 + r * 0.68} ${275 - r * 0.78}`}
              fill="none"
              stroke={coneColor}
              strokeWidth={2}
              opacity={alpha}
            />
          );
        })}

        {/* Detection Ray to Stop Sign */}
        {stopSignActive ? (
          <line
            x1="380"
            y1="265"
            x2="548"
            y2="122"
            stroke={locked ? INF_C.emeraldBright : INF_C.crimsonBright}
            strokeWidth={2.2}
            strokeDasharray="6 6"
            opacity={0.85}
          />
        ) : null}

        {/* Futuristic Self-Driving Car Silhouette (Top-Down) */}
        <g transform="translate(332, 248)">
          {/* Underglow */}
          <ellipse cx="48" cy="70" rx="46" ry="54" fill={INF_C.cyanGlow} opacity={0.45} />
          {/* Headlight Beams */}
          <polygon points="18,12 4,0 32,0" fill={INF_C.cyanBright} opacity={0.45} />
          <polygon points="78,12 64,0 92,0" fill={INF_C.cyanBright} opacity={0.45} />
          {/* Chassis */}
          <rect
            x="14"
            y="10"
            width="68"
            height="112"
            rx="24"
            fill="#0B1F44"
            stroke={INF_C.cyanBright}
            strokeWidth={2.5}
          />
          {/* Windshield & Cabin */}
          <rect
            x="22"
            y="30"
            width="52"
            height="56"
            rx="14"
            fill="rgba(2, 8, 23, 0.9)"
            stroke={INF_C.blueBright}
            strokeWidth={1.6}
          />
          {/* Roof LiDAR Sensor Turret */}
          <circle cx="48" cy="56" r="10" fill={INF_C.cyanNeon} opacity={0.85} />
          <circle cx="48" cy="56" r="5" fill="#FFFFFF" />
          {/* Taillights */}
          <rect x="20" y="114" width="18" height="4" rx="2" fill={INF_C.crimson} />
          <rect x="58" y="114" width="18" height="4" rx="2" fill={INF_C.crimson} />
        </g>

        {/* Top HUD Telemetry Strip */}
        <rect x="18" y="16" width="215" height="30" rx="8" fill="rgba(2, 8, 23, 0.85)" stroke={`${INF_C.cyan}55`} />
        <circle cx="34" cy="31" r="4.5" fill={INF_C.emerald} />
        <text x="48" y="36" fill={INF_C.text} fontFamily={INF_MONO} fontSize="13" fontWeight="700">
          AUTOPILOT · CAM_01
        </text>
      </svg>

      {/* Road-side Stop Sign Overlay inside HUD */}
      {stopSignActive ? (
        <div style={{ position: "absolute", right: 112, top: 48 }}>
          <StopSignVector
            size={128}
            showReticle
            locked={locked}
            scanBeam={!locked}
            tagText={locked ? "STOP SIGN · 99.4%" : "OBJECT DETECTED"}
          />
        </div>
      ) : null}
    </div>
  );
};

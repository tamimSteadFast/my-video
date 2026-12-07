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
  TRN_C,
  TRN_DISPLAY,
  TRN_LEAD_SEC,
  TRN_MONO,
  TRN_SAFE_ZONE,
  getTrnScene,
  type TrnSceneId,
} from "../config";

export const SPRING_CINEMATIC = { damping: 24, stiffness: 118, mass: 0.94 };
export const SPRING_SNAPPY = { damping: 20, stiffness: 185, mass: 0.75 };
export const SPRING_LASER = { damping: 18, stiffness: 220, mass: 0.65 };

export const useTrnVoice = (id: TrnSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getTrnScene(id);
  const voiceSec = Math.max(0, frame / fps - TRN_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return { frame, fps, voiceSec, progress, scene };
};

export const SceneFrame: React.FC<{
  readonly sceneId: TrnSceneId;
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
  const scene = getTrnScene(sceneId);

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
          from={Math.round(TRN_LEAD_SEC * fps)}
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
            top: TRN_SAFE_ZONE.top,
            bottom: TRN_SAFE_ZONE.bottom,
            left: TRN_SAFE_ZONE.left,
            right: TRN_SAFE_ZONE.right,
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
}> = ({ text, accent = TRN_C.cyan, size = "sm", delayFrames = 0 }) => {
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
        fontFamily: TRN_MONO,
        fontSize: size === "md" ? 20 : 17,
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: TRN_C.text,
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
}> = ({ children, accent = TRN_C.cyan, glow = false, style }) => (
  <div
    style={{
      position: "relative",
      borderRadius: 26,
      background: `linear-gradient(155deg, ${TRN_C.card} 0%, rgba(3, 10, 28, 0.95) 100%)`,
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
}> = ({ badge, title, subtitle, accent = TRN_C.cyan }) => {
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
          fontFamily: TRN_DISPLAY,
          fontSize: 48,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.06,
          color: TRN_C.text,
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
            fontFamily: TRN_MONO,
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: TRN_C.textMuted,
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
      fontFamily: TRN_MONO,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: "0.1em",
      color: active ? TRN_C.text : TRN_C.textDim,
    }}
  >
    {text}
  </span>
);

export type ProcessorMode =
  | "idle"
  | "ingest"
  | "predict"
  | "loss"
  | "update"
  | "loop"
  | "generalize";

const LAYER_X = [74, 146, 218, 286] as const;
const LAYER_NODES: readonly (readonly number[])[] = [
  [76, 130, 184],
  [58, 106, 154, 202],
  [58, 106, 154, 202],
  [96, 164],
];

/**
 * Signature Futuristic AI Processor used across all 9 scenes
 * to preserve identical visual identity, circuit styling, and neural light flow.
 */
export const AiProcessorCore: React.FC<{
  readonly size?: number;
  readonly mode?: ProcessorMode;
  readonly statusLabel?: string;
  readonly accent?: string;
  readonly particleSpeed?: number;
}> = ({
  size = 280,
  mode = "idle",
  statusLabel = "AI NEURAL CORE",
  accent,
  particleSpeed = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const coreAccent =
    accent ??
    (mode === "loss"
      ? TRN_C.rose
      : mode === "generalize"
        ? TRN_C.emerald
        : mode === "update"
          ? TRN_C.blueBright
          : TRN_C.cyanNeon);

  const ringRot = (t * 22 * particleSpeed) % 360;
  const counterRot = (-t * 16 * particleSpeed) % 360;
  const pulse = 0.68 + 0.32 * Math.sin(t * 4.2);

  // Build synaptic connections between adjacent layers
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
          background: `radial-gradient(circle, ${coreAccent}55 0%, ${TRN_C.blue}22 50%, transparent 74%)`,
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
          <linearGradient id={`chipGrad-${mode}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0D2757" />
            <stop offset="52%" stopColor="#06142E" />
            <stop offset="100%" stopColor="#030A1C" />
          </linearGradient>
          <linearGradient id={`rimGrad-${mode}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={coreAccent} />
            <stop offset="50%" stopColor={TRN_C.blue} />
            <stop offset="100%" stopColor={TRN_C.cyanBright} />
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
            opacity={0.58}
          />
        </g>

        {/* Counter-rotating inner tech ring */}
        <g transform={`rotate(${counterRot} 180 180)`}>
          <circle
            cx={180}
            cy={180}
            r={154}
            fill="none"
            stroke={TRN_C.blueBright}
            strokeWidth={1.4}
            strokeDasharray="40 16"
            opacity={0.44}
          />
        </g>

        {/* Processor metallic silicon pins (Top, Bottom, Left, Right) */}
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
              opacity={0.75}
            />
            <line
              x1={pos}
              y1={306}
              x2={pos}
              y2={332}
              stroke={coreAccent}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.75}
            />
            <line
              x1={28}
              y1={pos}
              x2={54}
              y2={pos}
              stroke={TRN_C.blueBright}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.75}
            />
            <line
              x1={306}
              y1={pos}
              x2={332}
              y2={pos}
              stroke={TRN_C.blueBright}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.75}
            />
          </React.Fragment>
        ))}

        {/* Octagonal Futuristic AI Processor Chassis */}
        <polygon
          points="94,48 266,48 312,94 312,266 266,312 94,312 48,266 48,94"
          fill={`url(#chipGrad-${mode})`}
          stroke={`url(#rimGrad-${mode})`}
          strokeWidth={3}
        />

        {/* Inner recessed silicon die */}
        <polygon
          points="106,62 254,62 298,106 298,254 254,298 106,298 62,254 62,106"
          fill="rgba(2, 8, 23, 0.84)"
          stroke={`${coreAccent}55`}
          strokeWidth={1.5}
        />

        {/* Neural Network Synapses + Traveling Light Particles */}
        <g transform="translate(0, 48)">
          {edges.map((e) => {
            const pPhase = (t * 0.85 * particleSpeed + e.idx * 0.17) % 1;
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
                  stroke={e.idx % 2 === 0 ? coreAccent : TRN_C.blue}
                  strokeWidth={1.15}
                  opacity={0.28 + 0.14 * Math.sin(t * 3 + e.idx)}
                />
                {showParticle ? (
                  <circle
                    cx={px}
                    cy={py}
                    r={2.8}
                    fill={TRN_C.cyanBright}
                    opacity={0.92}
                  />
                ) : null}
              </React.Fragment>
            );
          })}

          {/* Neural Nodes */}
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
                    stroke={lIdx === 3 ? coreAccent : TRN_C.cyanBright}
                    strokeWidth={2}
                  />
                </g>
              );
            }),
          )}
        </g>

        {/* Bottom Processor Telemetry Bar */}
        <rect
          x={108}
          y={266}
          width={144}
          height={24}
          rx={12}
          fill="rgba(3, 12, 32, 0.92)"
          stroke={`${coreAccent}88`}
          strokeWidth={1.2}
        />
        <text
          x={180}
          y={282}
          textAnchor="middle"
          fill={TRN_C.text}
          fontFamily={TRN_MONO}
          fontSize={11}
          fontWeight={700}
          letterSpacing={1.4}
        >
          {statusLabel}
        </text>
      </svg>
    </div>
  );
};

/**
 * Crisp holographic SVG glyphs for Cat & Dog images in Dataset, Prediction, and Generalization scenes.
 */
export const CatDogGlyph: React.FC<{
  readonly kind: "cat" | "dog";
  readonly size?: number;
  readonly accent?: string;
  readonly variant?: number;
}> = ({ kind, size = 84, accent = TRN_C.cyanBright, variant = 0 }) => {
  const glowTint =
    variant % 2 === 0 ? accent : kind === "cat" ? TRN_C.cyanNeon : TRN_C.blueBright;

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Subtle holographic reticle corners */}
      <path
        d="M8 22 V8 H22 M78 8 H92 V22 M92 78 V92 H78 M22 92 H8 V78"
        stroke={glowTint}
        strokeWidth={2}
        strokeLinecap="round"
        opacity={0.45}
      />

      {kind === "cat" ? (
        <g>
          {/* Pointed Cat Ears & Head */}
          <path
            d="M24 44 L22 18 L40 31 C45 29 55 29 60 31 L78 18 L76 44 C82 52 82 66 74 75 C67 82 59 85 50 85 C41 85 33 82 26 75 C18 66 18 52 24 44 Z"
            fill={`${glowTint}22`}
            stroke={glowTint}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          {/* Cat Eyes */}
          <ellipse cx={39} cy={54} rx={4.2} ry={5.2} fill={glowTint} />
          <ellipse cx={61} cy={54} rx={4.2} ry={5.2} fill={glowTint} />
          {/* Nose */}
          <polygon points="46,63 54,63 50,68" fill={TRN_C.text} />
          {/* Whiskers */}
          <path
            d="M16 58 L30 61 M15 66 L30 66 M84 58 L70 61 M85 66 L70 66"
            stroke={glowTint}
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.8}
          />
        </g>
      ) : (
        <g>
          {/* Floppy Dog Ears */}
          <path
            d="M25 38 C14 40 12 58 18 68 C22 74 28 69 29 61"
            fill={`${glowTint}26`}
            stroke={glowTint}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path
            d="M75 38 C86 40 88 58 82 68 C78 74 72 69 71 61"
            fill={`${glowTint}26`}
            stroke={glowTint}
            strokeWidth={3}
            strokeLinecap="round"
          />
          {/* Dog Head */}
          <rect
            x={26}
            y={26}
            width={48}
            height={54}
            rx={22}
            fill={`${glowTint}22`}
            stroke={glowTint}
            strokeWidth={3}
          />
          {/* Dog Eyes */}
          <circle cx={40} cy={48} r={4.2} fill={glowTint} />
          <circle cx={60} cy={48} r={4.2} fill={glowTint} />
          {/* Snout & Nose */}
          <ellipse
            cx={50}
            cy={63}
            rx={13}
            ry={9}
            fill="rgba(2, 8, 23, 0.72)"
            stroke={glowTint}
            strokeWidth={2}
          />
          <ellipse cx={50} cy={60} rx={5.5} ry={3.8} fill={TRN_C.text} />
          <path
            d="M44 68 Q50 73 56 68"
            stroke={glowTint}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
};

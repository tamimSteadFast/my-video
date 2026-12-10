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
  AGT_C,
  AGT_DISPLAY,
  AGT_LEAD_SEC,
  AGT_MONO,
  AGT_SAFE_ZONE,
  getAgtScene,
  type AgtSceneId,
} from "../config";

export const SPRING_SNAPPY = {
  damping: 18,
  stiffness: 210,
  mass: 0.85,
} as const;

export const SPRING_CINEMATIC = {
  damping: 22,
  stiffness: 130,
  mass: 1.0,
} as const;

export const SPRING_BOUNCY = {
  damping: 12,
  stiffness: 190,
  mass: 0.8,
} as const;

export const useAgentVoice = (sceneId: AgtSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = getAgtScene(sceneId);
  const voiceSec = Math.max(0, frame / fps - AGT_LEAD_SEC);
  return { frame, fps, meta, voiceSec };
};

export const SceneFrame: React.FC<{
  readonly sceneId: AgtSceneId;
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
  readonly sfx?: readonly SfxCue[];
  readonly camZoom?: readonly [number, number];
  readonly children: React.ReactNode;
}> = ({
  sceneId,
  hasVoiceover = true,
  hasSfx = true,
  sfx = [],
  camZoom = [0.99, 1.018],
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = getAgtScene(sceneId);
  const zoom = interpolate(frame, [0, meta.sceneFrames], [camZoom[0], camZoom[1]], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {hasVoiceover ? (
        <Sequence from={Math.round(AGT_LEAD_SEC * fps)} layout="none">
          <Audio src={staticFile(meta.audioFile)} volume={1.0} />
        </Sequence>
      ) : null}

      {hasSfx && sfx.length > 0 ? <SfxLayer cues={sfx} /> : null}

      <AbsoluteFill
        style={{
          paddingTop: AGT_SAFE_ZONE.top,
          paddingBottom: AGT_SAFE_ZONE.bottom,
          paddingLeft: AGT_SAFE_ZONE.left,
          paddingRight: AGT_SAFE_ZONE.right,
          transform: `scale(${zoom})`,
          transformOrigin: "center center",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SceneTitleBlock: React.FC<{
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accent?: string;
}> = ({ badge, title, subtitle, accent = AGT_C.tealBright }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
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
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [-18, 0])}px)`,
      }}
    >
      <div
        style={{
          padding: "7px 18px",
          borderRadius: 999,
          background: "rgba(10, 17, 40, 0.90)",
          border: `1.5px solid ${accent}77`,
          boxShadow: `0 0 22px ${accent}33`,
          fontFamily: AGT_MONO,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: accent,
          textTransform: "uppercase",
        }}
      >
        {badge}
      </div>
      <div
        style={{
          fontFamily: AGT_DISPLAY,
          fontSize: 42,
          fontWeight: 700,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
          color: AGT_C.text,
          textAlign: "center",
          textShadow: `0 4px 28px ${accent}44`,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: AGT_MONO,
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: "0.08em",
          color: AGT_C.textMuted,
          textAlign: "center",
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

export const HoloCard3D: React.FC<{
  readonly accent?: string;
  readonly width?: number | string;
  readonly padding?: string;
  readonly active?: boolean;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({
  accent = AGT_C.tealBright,
  width = "100%",
  padding = "22px 24px",
  active = false,
  children,
  style,
}) => (
  <div
    style={{
      width,
      padding,
      borderRadius: 24,
      background: active
        ? `linear-gradient(155deg, rgba(16, 26, 58, 0.96) 0%, rgba(8, 14, 34, 0.96) 100%)`
        : AGT_C.card,
      border: `1.5px solid ${active ? accent : `${accent}55`}`,
      boxShadow: active
        ? `0 18px 42px rgba(0, 0, 0, 0.55), 0 0 32px ${accent}44, inset 0 1px 0 rgba(255,255,255,0.14)`
        : `0 14px 36px rgba(0, 0, 0, 0.48), 0 0 22px ${accent}22, inset 0 1px 0 rgba(255,255,255,0.08)`,
      position: "relative",
      overflow: "hidden",
      boxSizing: "border-box",
      ...style,
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 24,
        right: 24,
        height: 2,
        background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        opacity: active ? 0.95 : 0.55,
      }}
    />
    {children}
  </div>
);

export const PillTag: React.FC<{
  readonly label: string;
  readonly accent?: string;
}> = ({ label, accent = AGT_C.tealBright }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "6px 14px",
      borderRadius: 999,
      background: `${accent}18`,
      border: `1px solid ${accent}66`,
      fontFamily: AGT_MONO,
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: "0.08em",
      color: accent,
      textTransform: "uppercase",
    }}
  >
    <span
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: accent,
        boxShadow: `0 0 10px ${accent}`,
      }}
    />
    {label}
  </div>
);

export const PipelineArrow: React.FC<{
  readonly accent?: string;
  readonly progress?: number;
  readonly height?: number;
}> = ({ accent = AGT_C.tealBright, progress = 1, height = 40 }) => {
  const frame = useCurrentFrame();
  const clamped = Math.min(1, Math.max(0, progress));
  const dotY = ((frame * 2.4) % (height - 10)) + 2;

  return (
    <div
      style={{
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: clamped,
      }}
    >
      <svg width={32} height={height} viewBox={`0 0 32 ${height}`}>
        <line
          x1={16}
          y1={2}
          x2={16}
          y2={height - 10}
          stroke={accent}
          strokeWidth={2.5}
          strokeDasharray="5 4"
          strokeOpacity={0.75}
        />
        <circle cx={16} cy={dotY} r={4} fill={accent} />
        <polygon
          points={`9,${height - 12} 23,${height - 12} 16,${height - 2}`}
          fill={accent}
        />
      </svg>
    </div>
  );
};

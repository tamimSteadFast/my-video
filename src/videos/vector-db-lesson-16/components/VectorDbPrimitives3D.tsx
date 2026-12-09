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
  VDB_C,
  VDB_DISPLAY,
  VDB_LEAD_SEC,
  VDB_MONO,
  VDB_SAFE_ZONE,
  getVdbScene,
  type VdbSceneId,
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

export const useVecVoice = (sceneId: VdbSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const meta = getVdbScene(sceneId);
  const voiceSec = Math.max(0, frame / fps - VDB_LEAD_SEC);
  return { frame, fps, meta, voiceSec };
};

export const SceneFrame: React.FC<{
  readonly sceneId: VdbSceneId;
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
  const meta = getVdbScene(sceneId);
  const zoom = interpolate(frame, [0, meta.sceneFrames], [camZoom[0], camZoom[1]], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {hasVoiceover ? (
        <Sequence from={Math.round(VDB_LEAD_SEC * fps)} layout="none">
          <Audio src={staticFile(meta.audioFile)} volume={1.0} />
        </Sequence>
      ) : null}

      {hasSfx && sfx.length > 0 ? <SfxLayer cues={sfx} /> : null}

      <AbsoluteFill
        style={{
          paddingTop: VDB_SAFE_ZONE.top,
          paddingBottom: VDB_SAFE_ZONE.bottom,
          paddingLeft: VDB_SAFE_ZONE.left,
          paddingRight: VDB_SAFE_ZONE.right,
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
}> = ({ badge, title, subtitle, accent = VDB_C.violetBright }) => {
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
          background: "rgba(15, 22, 54, 0.88)",
          border: `1.5px solid ${accent}66`,
          boxShadow: `0 0 20px ${accent}33`,
          fontFamily: VDB_MONO,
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
          fontFamily: VDB_DISPLAY,
          fontSize: 42,
          fontWeight: 700,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
          color: VDB_C.text,
          textAlign: "center",
          textShadow: `0 4px 28px ${accent}44`,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: VDB_MONO,
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: "0.08em",
          color: VDB_C.textMuted,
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
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}> = ({
  accent = VDB_C.violet,
  width = "100%",
  padding = "22px 24px",
  children,
  style,
}) => (
  <div
    style={{
      width,
      padding,
      borderRadius: 24,
      background: `linear-gradient(160deg, rgba(16, 23, 56, 0.94) 0%, rgba(7, 11, 29, 0.94) 100%)`,
      border: `1.5px solid ${accent}55`,
      boxShadow: `0 20px 50px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 0 28px ${accent}22`,
      backdropFilter: "blur(12px)",
      position: "relative",
      overflow: "hidden",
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
        background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
        opacity: 0.85,
      }}
    />
    {children}
  </div>
);

export const PillTag: React.FC<{
  readonly label: string;
  readonly accent?: string;
  readonly active?: boolean;
}> = ({ label, accent = VDB_C.cyanNeon, active = true }) => (
  <div
    style={{
      alignSelf: "flex-start",
      width: "fit-content",
      padding: "8px 16px",
      borderRadius: 999,
      background: active ? `${accent}22` : "rgba(15, 23, 42, 0.72)",
      border: `1.5px solid ${active ? accent : "rgba(148, 163, 184, 0.25)"}`,
      boxShadow: active ? `0 0 18px ${accent}33` : "none",
      fontFamily: VDB_MONO,
      fontSize: 17,
      fontWeight: 700,
      color: active ? accent : VDB_C.textDim,
      letterSpacing: "0.04em",
      whiteSpace: "nowrap",
    }}
  >
    {label}
  </div>
);

export const VectorChip: React.FC<{
  readonly values: readonly number[];
  readonly accent?: string;
  readonly label?: string;
}> = ({ values, accent = VDB_C.violetBright, label }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 16px",
      borderRadius: 14,
      background: "rgba(3, 6, 20, 0.88)",
      border: `1.5px solid ${accent}66`,
      boxShadow: `0 0 20px ${accent}26`,
      fontFamily: VDB_MONO,
      fontSize: 18,
      fontWeight: 600,
      color: VDB_C.text,
    }}
  >
    {label ? (
      <span style={{ color: accent, fontWeight: 700 }}>{label}:</span>
    ) : null}
    <span style={{ color: VDB_C.textMuted }}>
      [{values.map((v) => v.toFixed(2)).join(", ")}, ...]
    </span>
  </div>
);

export const PipelineArrow: React.FC<{
  readonly accent?: string;
  readonly progress?: number;
}> = ({ accent = VDB_C.cyanNeon, progress = 1 }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      height: 36,
      justifyContent: "center",
      opacity: interpolate(progress, [0, 1], [0.2, 1]),
    }}
  >
    <svg width="28" height="34" viewBox="0 0 28 34">
      <line
        x1="14"
        y1="2"
        x2="14"
        y2="24"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M6 20 L14 30 L22 20"
        fill="none"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

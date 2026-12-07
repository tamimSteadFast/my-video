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
  REP_C,
  REP_DISPLAY,
  REP_LEAD_SEC,
  REP_MONO,
  REP_SAFE_ZONE,
  getRepScene,
  type RepSceneId,
} from "../config";

export const SPRING_CINEMATIC = { damping: 24, stiffness: 118, mass: 0.94 };
export const SPRING_SNAPPY = { damping: 20, stiffness: 185, mass: 0.75 };
export const SPRING_LASER = { damping: 18, stiffness: 220, mass: 0.65 };

export const useRepVoice = (id: RepSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getRepScene(id);
  const voiceSec = Math.max(0, frame / fps - REP_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return { frame, fps, voiceSec, progress, scene };
};

export const SceneFrame: React.FC<{
  readonly sceneId: RepSceneId;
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
  const scene = getRepScene(sceneId);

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
          from={Math.round(REP_LEAD_SEC * fps)}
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
            top: REP_SAFE_ZONE.top,
            bottom: REP_SAFE_ZONE.bottom,
            left: REP_SAFE_ZONE.left,
            right: REP_SAFE_ZONE.right,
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
}> = ({ text, accent = REP_C.amber, size = "sm", delayFrames = 0 }) => {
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
        border: `1.5px solid ${accent}66`,
        boxShadow: `0 0 24px ${accent}2A`,
        fontFamily: REP_MONO,
        fontSize: size === "md" ? 20 : 17,
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: REP_C.text,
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
}> = ({ children, accent = REP_C.amber, glow = false, style }) => {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 28,
        background: `linear-gradient(155deg, ${REP_C.card} 0%, rgba(5, 9, 24, 0.94) 100%)`,
        border: `1.5px solid ${accent}${glow ? "AA" : "44"}`,
        boxShadow: glow
          ? `0 20px 60px rgba(0, 0, 0, 0.65), 0 0 42px ${accent}38, inset 0 1px 0 rgba(255, 255, 255, 0.14)`
          : `0 16px 46px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)`,
        backdropFilter: "blur(14px)",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Top specular accent line */}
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
};

export const SceneTitleBlock: React.FC<{
  readonly badge: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly accent?: string;
}> = ({ badge, title, subtitle, accent = REP_C.amber }) => {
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
          fontFamily: REP_DISPLAY,
          fontSize: 52,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.06,
          color: REP_C.text,
          textShadow: `0 0 36px ${accent}44`,
          opacity: interpolate(titleEnter, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(titleEnter, [0, 1], [18, 0])}px)`,
        }}
      >
        {title}
      </div>
      {subtitle ? (
        <div
          style={{
            fontFamily: REP_MONO,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: REP_C.textMuted,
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
      background: active ? `${accent}24` : "rgba(15, 23, 42, 0.65)",
      border: `1.5px solid ${active ? accent : "rgba(148, 163, 184, 0.25)"}`,
      fontFamily: REP_MONO,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: "0.1em",
      color: active ? REP_C.text : REP_C.textDim,
    }}
  >
    {text}
  </span>
);

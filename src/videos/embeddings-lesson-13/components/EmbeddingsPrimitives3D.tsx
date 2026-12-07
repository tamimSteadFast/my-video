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
  EMB_C,
  EMB_DISPLAY,
  EMB_LEAD_SEC,
  EMB_MONO,
  EMB_SAFE_ZONE,
  getEmbScene,
  type EmbSceneId,
} from "../config";

export const SPRING_CINEMATIC = { damping: 24, stiffness: 118, mass: 0.94 };
export const SPRING_SNAPPY = { damping: 20, stiffness: 185, mass: 0.75 };
export const SPRING_LASER = { damping: 18, stiffness: 220, mass: 0.65 };

export const useEmbVoice = (id: EmbSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getEmbScene(id);
  const voiceSec = Math.max(0, frame / fps - EMB_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return { frame, fps, voiceSec, progress, scene };
};

export const SceneFrame: React.FC<{
  readonly sceneId: EmbSceneId;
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
  const scene = getEmbScene(sceneId);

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
          from={Math.round(EMB_LEAD_SEC * fps)}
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
            top: EMB_SAFE_ZONE.top,
            bottom: EMB_SAFE_ZONE.bottom,
            left: EMB_SAFE_ZONE.left,
            right: EMB_SAFE_ZONE.right,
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
}> = ({ text, accent = EMB_C.violet, size = "sm", delayFrames = 0 }) => {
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
        fontFamily: EMB_MONO,
        fontSize: size === "md" ? 20 : 17,
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: EMB_C.text,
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
}> = ({ children, accent = EMB_C.violet, glow = false, style }) => {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 28,
        background: `linear-gradient(155deg, ${EMB_C.card} 0%, rgba(5, 8, 22, 0.94) 100%)`,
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
}> = ({ badge, title, subtitle, accent = EMB_C.violet }) => {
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
          fontFamily: EMB_DISPLAY,
          fontSize: 50,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.06,
          color: EMB_C.text,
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
            fontFamily: EMB_MONO,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: EMB_C.textMuted,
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
      fontFamily: EMB_MONO,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: "0.1em",
      color: active ? EMB_C.text : EMB_C.textDim,
    }}
  >
    {text}
  </span>
);

export const VectorChip: React.FC<{
  readonly values: readonly string[];
  readonly accent?: string;
  readonly highlightIndex?: number;
  readonly fontSize?: number;
}> = ({ values, accent = EMB_C.cyan, highlightIndex = -1, fontSize = 20 }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "10px 16px",
      borderRadius: 14,
      background: "rgba(3, 6, 20, 0.86)",
      border: `1.5px solid ${accent}66`,
      fontFamily: EMB_MONO,
      fontSize,
      fontWeight: 700,
      color: EMB_C.textMuted,
    }}
  >
    <span style={{ color: accent }}>[</span>
    {values.map((v, i) => {
      const isHot = i === highlightIndex;
      return (
        <React.Fragment key={i}>
          <span
            style={{
              padding: isHot ? "2px 8px" : "2px 4px",
              borderRadius: 8,
              background: isHot ? `${accent}33` : "transparent",
              color: isHot ? EMB_C.text : EMB_C.cyanBright,
              boxShadow: isHot ? `0 0 14px ${accent}55` : "none",
            }}
          >
            {v}
          </span>
          {i < values.length - 1 ? (
            <span style={{ color: EMB_C.textDim }}>,</span>
          ) : null}
        </React.Fragment>
      );
    })}
    <span style={{ color: accent }}>]</span>
  </div>
);

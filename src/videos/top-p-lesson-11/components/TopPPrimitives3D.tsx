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
  TOPP_C,
  TOPP_DISPLAY,
  TOPP_LEAD_SEC,
  TOPP_MONO,
  TOPP_SAFE_ZONE,
  getTopPScene,
  type TopPSceneId,
} from "../config";

export const SPRING_CINEMATIC = { damping: 24, stiffness: 118, mass: 0.94 };
export const SPRING_SNAPPY = { damping: 20, stiffness: 185, mass: 0.75 };
export const SPRING_LASER = { damping: 18, stiffness: 220, mass: 0.65 };

export const useTopPVoice = (id: TopPSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getTopPScene(id);
  const voiceSec = Math.max(0, frame / fps - TOPP_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return { frame, fps, voiceSec, progress, scene };
};

export const SceneFrame: React.FC<{
  readonly sceneId: TopPSceneId;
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
  const scene = getTopPScene(sceneId);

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
          from={Math.round(TOPP_LEAD_SEC * fps)}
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
            top: TOPP_SAFE_ZONE.top,
            bottom: TOPP_SAFE_ZONE.bottom,
            left: TOPP_SAFE_ZONE.left,
            right: TOPP_SAFE_ZONE.right,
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
}> = ({ text, accent = TOPP_C.violet, size = "sm", delayFrames = 0 }) => {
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
        fontFamily: TOPP_MONO,
        fontSize: size === "md" ? 20 : 17,
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: TOPP_C.text,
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
}> = ({ children, accent = TOPP_C.violet, glow = false, style }) => {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 28,
        background: `linear-gradient(155deg, ${TOPP_C.card} 0%, rgba(5, 10, 30, 0.94) 100%)`,
        border: `1.5px solid ${accent}${glow ? "99" : "44"}`,
        boxShadow: glow
          ? `0 20px 60px rgba(0, 0, 0, 0.65), 0 0 40px ${accent}33, inset 0 1px 0 rgba(255, 255, 255, 0.14)`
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
}> = ({ badge, title, subtitle, accent = TOPP_C.violet }) => {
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
          fontFamily: TOPP_DISPLAY,
          fontSize: 54,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.06,
          color: TOPP_C.text,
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
            fontFamily: TOPP_MONO,
            fontSize: 19,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: TOPP_C.textMuted,
            opacity: interpolate(titleEnter, [0, 1], [0, 0.92]),
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};

export const TokenProbBar: React.FC<{
  readonly rank: number;
  readonly label: string;
  readonly percent: number;
  readonly maxPercent?: number;
  readonly color: string;
  readonly status?: "active" | "kept" | "excluded" | "highlighted";
  readonly rightTag?: string;
  readonly delayFrames?: number;
}> = ({
  rank,
  label,
  percent,
  maxPercent = 55,
  color,
  status = "active",
  rightTag,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_SNAPPY,
  });

  const fillRatio = Math.min(1, Math.max(0, (percent / maxPercent) * enter));
  const isExcluded = status === "excluded";
  const isHighlighted = status === "highlighted";

  return (
    <div
      style={{
        width: "100%",
        padding: "14px 18px",
        borderRadius: 18,
        background: isExcluded
          ? "rgba(15, 23, 42, 0.45)"
          : isHighlighted
            ? `${color}22`
            : "rgba(15, 23, 42, 0.72)",
        border: `1.5px solid ${
          isExcluded
            ? "rgba(148, 163, 184, 0.14)"
            : isHighlighted
              ? `${color}CC`
              : `${color}48`
        }`,
        boxShadow: isHighlighted ? `0 0 28px ${color}33` : "none",
        opacity: interpolate(enter, [0, 1], [0, isExcluded ? 0.38 : 1]),
        transform: `translateX(${interpolate(enter, [0, 1], [-24, 0])}px)`,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: isExcluded ? "rgba(100,116,139,0.2)" : `${color}24`,
              border: `1px solid ${isExcluded ? "rgba(100,116,139,0.3)" : `${color}66`}`,
              fontFamily: TOPP_MONO,
              fontSize: 16,
              fontWeight: 700,
              color: isExcluded ? TOPP_C.textDim : color,
            }}
          >
            #{rank}
          </span>
          <span
            style={{
              fontFamily: TOPP_DISPLAY,
              fontSize: 28,
              fontWeight: 700,
              color: isExcluded ? TOPP_C.textDim : TOPP_C.text,
              textDecoration: isExcluded ? "line-through" : "none",
            }}
          >
            {label}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {rightTag ? (
            <span
              style={{
                padding: "4px 10px",
                borderRadius: 8,
                background: isExcluded ? "rgba(244,63,94,0.16)" : `${color}22`,
                border: `1px solid ${isExcluded ? `${TOPP_C.rose}66` : `${color}66`}`,
                fontFamily: TOPP_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: isExcluded ? TOPP_C.roseBright : color,
              }}
            >
              {rightTag}
            </span>
          ) : null}
          <span
            style={{
              fontFamily: TOPP_MONO,
              fontSize: 26,
              fontWeight: 700,
              color: isExcluded ? TOPP_C.textDim : TOPP_C.text,
              minWidth: 78,
              textAlign: "right",
            }}
          >
            {Number.isInteger(percent) ? `${percent}%` : `${percent.toFixed(2)}%`}
          </span>
        </div>
      </div>

      {/* Animated Probability Fill Track */}
      <div
        style={{
          width: "100%",
          height: 12,
          borderRadius: 999,
          background: "rgba(148, 163, 184, 0.12)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${(fillRatio * 100).toFixed(2)}%`,
            height: "100%",
            borderRadius: 999,
            background: isExcluded
              ? "rgba(148, 163, 184, 0.35)"
              : `linear-gradient(90deg, ${color}BB, ${color})`,
            boxShadow: isExcluded ? "none" : `0 0 18px ${color}88`,
          }}
        />
      </div>
    </div>
  );
};

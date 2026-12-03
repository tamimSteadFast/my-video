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
  TOPK_C,
  TOPK_DISPLAY,
  TOPK_LEAD_SEC,
  TOPK_MONO,
  TOPK_SAFE_ZONE,
  getTopKScene,
  type TopKSceneId,
} from "../config";

export const SPRING_CINEMATIC = { damping: 24, stiffness: 118, mass: 0.94 };
export const SPRING_SNAPPY = { damping: 20, stiffness: 185, mass: 0.75 };
export const SPRING_LASER = { damping: 18, stiffness: 220, mass: 0.65 };

export const useTopKVoice = (id: TopKSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getTopKScene(id);
  const voiceSec = Math.max(0, frame / fps - TOPK_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return { frame, fps, voiceSec, progress, scene };
};

export const SceneFrame: React.FC<{
  readonly sceneId: TopKSceneId;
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
  const scene = getTopKScene(sceneId);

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
          from={Math.round(TOPK_LEAD_SEC * fps)}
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
            top: TOPK_SAFE_ZONE.top,
            bottom: TOPK_SAFE_ZONE.bottom,
            left: TOPK_SAFE_ZONE.left,
            right: TOPK_SAFE_ZONE.right,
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
}> = ({ text, accent = TOPK_C.cyan, size = "sm", delayFrames = 0 }) => {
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
        background: `${accent}18`,
        border: `1.5px solid ${accent}66`,
        boxShadow: `0 0 24px ${accent}28`,
        fontFamily: TOPK_MONO,
        fontSize: size === "md" ? 20 : 17,
        fontWeight: 700,
        letterSpacing: "0.14em",
        color: TOPK_C.text,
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
}> = ({ children, accent = TOPK_C.cyan, glow = false, style }) => {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 28,
        background: `linear-gradient(155deg, ${TOPK_C.navyCard} 0%, rgba(4, 11, 31, 0.94) 100%)`,
        border: `1.5px solid ${accent}${glow ? "99" : "44"}`,
        boxShadow: glow
          ? `0 20px 60px rgba(0, 0, 0, 0.65), 0 0 38px ${accent}33, inset 0 1px 0 rgba(255, 255, 255, 0.14)`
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
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          opacity: glow ? 0.95 : 0.45,
          pointerEvents: "none",
        }}
      />
      {children}
    </div>
  );
};

export const PromptTerminalBar: React.FC<{
  readonly text: string;
  readonly completionToken?: string;
  readonly completionAccent?: string;
  readonly typingProgress?: number;
}> = ({
  text,
  completionToken,
  completionAccent = TOPK_C.emerald,
  typingProgress = 1,
}) => {
  const frame = useCurrentFrame();
  const visibleChars = Math.round(text.length * Math.min(1, Math.max(0, typingProgress)));
  const shown = text.slice(0, visibleChars);
  const blink = Math.floor(frame / 14) % 2 === 0;

  return (
    <HoloPanel3D
      accent={completionToken ? completionAccent : TOPK_C.cyan}
      glow={Boolean(completionToken)}
      style={{
        width: "100%",
        padding: "20px 26px",
      }}
    >
      <div
        style={{
          fontFamily: TOPK_MONO,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: TOPK_C.textDim,
          marginBottom: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span>PROMPT INPUT</span>
        <span style={{ color: TOPK_C.cyanBright }}>NEXT TOKEN PREDICTION</span>
      </div>
      <div
        style={{
          fontFamily: TOPK_MONO,
          fontSize: 28,
          fontWeight: 600,
          color: TOPK_C.text,
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 10,
          lineHeight: 1.3,
        }}
      >
        <span style={{ color: TOPK_C.cyan }}>&gt;</span>
        <span>&ldquo;{shown}</span>
        {completionToken ? (
          <span
            style={{
              padding: "4px 16px",
              borderRadius: 10,
              background: `${completionAccent}28`,
              border: `1.5px solid ${completionAccent}`,
              color: TOPK_C.text,
              boxShadow: `0 0 22px ${completionAccent}55`,
              fontWeight: 700,
            }}
          >
            {completionToken}
          </span>
        ) : (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "2px 14px",
              borderRadius: 8,
              border: `1.5px dashed ${TOPK_C.cyan}99`,
              color: TOPK_C.cyanBright,
              opacity: blink ? 1 : 0.45,
              fontSize: 24,
            }}
          >
            ?
          </span>
        )}
        <span>&rdquo;</span>
      </div>
    </HoloPanel3D>
  );
};

export const HorizontalTokenBar: React.FC<{
  readonly rank: number;
  readonly label: string;
  readonly percent: number;
  readonly maxPercent?: number;
  readonly color: string;
  readonly progress?: number;
  readonly eliminated?: boolean;
  readonly highlighted?: boolean;
  readonly precision?: number;
  readonly badgeText?: string;
}> = ({
  rank,
  label,
  percent,
  maxPercent = 55,
  color,
  progress = 1,
  eliminated = false,
  highlighted = false,
  precision = 0,
  badgeText,
}) => {
  const clamped = Math.min(1, Math.max(0, progress));
  const widthPct = Math.min(100, (percent / maxPercent) * 100) * clamped;
  const displayVal = (percent * clamped).toFixed(precision);

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "12px 18px",
        borderRadius: 16,
        background: highlighted
          ? `${color}1C`
          : eliminated
            ? "rgba(244, 63, 94, 0.06)"
            : "rgba(15, 23, 42, 0.65)",
        border: highlighted
          ? `1.5px solid ${color}`
          : eliminated
            ? "1px solid rgba(244, 63, 94, 0.35)"
            : `1px solid ${TOPK_C.borderSubtle}`,
        boxShadow: highlighted ? `0 0 28px ${color}33` : "none",
        opacity: eliminated ? 0.36 : 1,
        transform: eliminated ? "scale(0.97) translateY(4px)" : "scale(1)",
      }}
    >
      {/* Rank Pill */}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: eliminated ? "rgba(244, 63, 94, 0.16)" : `${color}22`,
          border: `1px solid ${eliminated ? TOPK_C.rose : color}66`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: TOPK_MONO,
          fontSize: 18,
          fontWeight: 700,
          color: eliminated ? TOPK_C.roseBright : TOPK_C.text,
          flexShrink: 0,
        }}
      >
        #{rank}
      </div>

      {/* Token Label */}
      <div
        style={{
          width: 175,
          fontFamily: TOPK_MONO,
          fontSize: 23,
          fontWeight: 700,
          color: eliminated ? TOPK_C.textDim : TOPK_C.text,
          textDecoration: eliminated ? "line-through" : "none",
          flexShrink: 0,
        }}
      >
        {label}
      </div>

      {/* Animated Energy Track */}
      <div
        style={{
          flex: 1,
          height: 28,
          borderRadius: 10,
          background: "rgba(2, 6, 23, 0.8)",
          border: "1px solid rgba(148, 163, 184, 0.14)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${widthPct}%`,
            borderRadius: 9,
            background: eliminated
              ? "linear-gradient(90deg, #475569, #334155)"
              : `linear-gradient(90deg, ${color}99 0%, ${color} 100%)`,
            boxShadow: eliminated ? "none" : `0 0 18px ${color}88`,
          }}
        />
      </div>

      {/* Numeric Readout */}
      <div
        style={{
          width: precision > 0 ? 118 : 88,
          textAlign: "right",
          fontFamily: TOPK_MONO,
          fontSize: 24,
          fontWeight: 700,
          fontVariantNumeric: "tabular-nums",
          color: eliminated ? TOPK_C.roseBright : highlighted ? TOPK_C.emeraldBright : TOPK_C.text,
          flexShrink: 0,
        }}
      >
        {eliminated && badgeText ? badgeText : `${displayVal}%`}
      </div>
    </div>
  );
};

export const SceneTitleBlock: React.FC<{
  readonly badge: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly accent?: string;
}> = ({ badge, title, subtitle, accent = TOPK_C.cyan }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: SPRING_CINEMATIC });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        textAlign: "center",
        opacity: interpolate(enter, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(enter, [0, 1], [-14, 0])}px)`,
      }}
    >
      <MinimalBadge text={badge} accent={accent} size="sm" />
      <div
        style={{
          fontFamily: TOPK_DISPLAY,
          fontSize: 56,
          fontWeight: 700,
          letterSpacing: "0.03em",
          color: TOPK_C.text,
          lineHeight: 1.06,
          textShadow: `0 0 34px ${accent}55`,
        }}
      >
        {title}
      </div>
      {subtitle ? (
        <div
          style={{
            fontFamily: TOPK_MONO,
            fontSize: 20,
            fontWeight: 500,
            color: TOPK_C.textMuted,
            letterSpacing: "0.04em",
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
};

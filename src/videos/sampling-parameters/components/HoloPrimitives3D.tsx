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
  SP_C,
  SP_DISPLAY,
  SP_LEAD_SEC,
  SP_MONO,
  SP_SAFE_ZONE,
  getSpScene,
  type SpSceneId,
} from "../config";

export const SPRING_DOC = { damping: 24, stiffness: 120, mass: 0.9 };
export const SPRING_CRISP = { damping: 20, stiffness: 185, mass: 0.75 };

export const useSpVoice = (id: SpSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getSpScene(id);
  const voiceSec = Math.max(0, frame / fps - SP_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return { frame, fps, voiceSec, progress, scene };
};

export const SceneFrame: React.FC<{
  readonly sceneId: SpSceneId;
  readonly children: React.ReactNode;
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
  readonly sfx?: readonly SfxCue[];
}> = ({ sceneId, children, hasVoiceover = true, hasSfx = true, sfx = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getSpScene(sceneId);

  // Subtle documentary push-in per scene
  const camScale = interpolate(
    frame,
    [0, scene.sceneFrames],
    [0.992, 1.024],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      {hasVoiceover ? (
        <Sequence
          name={`VO · Scene ${scene.number}`}
          from={Math.round(SP_LEAD_SEC * fps)}
          layout="none"
        >
          <Audio src={staticFile(scene.audioFile)} volume={1} />
        </Sequence>
      ) : null}

      {hasSfx && sfx.length > 0 ? <SfxLayer cues={sfx} /> : null}

      {/* Strictly Facebook-Reels-safe content stage */}
      <AbsoluteFill
        style={{
          scale: `${camScale}`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: SP_SAFE_ZONE.top,
            bottom: SP_SAFE_ZONE.bottom,
            left: SP_SAFE_ZONE.left,
            right: SP_SAFE_ZONE.right,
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

export const HoloLabel: React.FC<{
  readonly text: string;
  readonly accent?: string;
  readonly size?: "sm" | "md" | "lg";
  readonly delayFrames?: number;
}> = ({ text, accent = SP_C.cyan, size = "md", delayFrames = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_DOC,
  });

  const fontSize = size === "lg" ? 44 : size === "md" ? 26 : 19;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: size === "lg" ? "14px 28px" : size === "md" ? "10px 22px" : "7px 16px",
        borderRadius: 999,
        background: `linear-gradient(135deg, ${accent}1F 0%, rgba(4, 12, 32, 0.88) 100%)`,
        border: `1.5px solid ${accent}78`,
        boxShadow: `0 12px 32px rgba(0, 0, 0, 0.55), 0 0 26px ${accent}33`,
        fontFamily: size === "lg" ? SP_DISPLAY : SP_MONO,
        fontSize,
        fontWeight: 700,
        letterSpacing: size === "lg" ? "0.04em" : "0.12em",
        color: SP_C.text,
        textTransform: "uppercase",
        opacity: interpolate(enter, [0, 1], [0, 1]),
        translate: `0px ${interpolate(enter, [0, 1], [16, 0])}px`,
      }}
    >
      <span
        style={{
          width: size === "lg" ? 11 : 8,
          height: size === "lg" ? 11 : 8,
          borderRadius: "50%",
          backgroundColor: accent,
          boxShadow: `0 0 14px ${accent}`,
          flexShrink: 0,
        }}
      />
      <span>{text}</span>
    </div>
  );
};

export const HoloCard3D: React.FC<{
  readonly children: React.ReactNode;
  readonly accent?: string;
  readonly glow?: boolean;
  readonly style?: React.CSSProperties;
}> = ({ children, accent = SP_C.cyan, glow = false, style }) => (
  <div
    style={{
      position: "relative",
      borderRadius: 26,
      background:
        "linear-gradient(155deg, rgba(10, 24, 62, 0.92) 0%, rgba(4, 11, 30, 0.94) 100%)",
      border: `1.5px solid ${accent}52`,
      boxShadow: glow
        ? `0 28px 64px rgba(0, 0, 0, 0.72), 0 0 38px ${accent}2E, inset 0 1px 0 rgba(255,255,255,0.16)`
        : "0 22px 52px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.1)",
      overflow: "hidden",
      ...style,
    }}
  >
    {/* Top neon specular edge */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 28,
        right: 28,
        height: 2,
        background: `linear-gradient(90deg, transparent, ${accent}CC, transparent)`,
        pointerEvents: "none",
      }}
    />
    {children}
  </div>
);

export const EnergyPillar3D: React.FC<{
  readonly label: string;
  readonly percent: number;
  readonly maxHeight?: number;
  readonly color?: string;
  readonly active?: boolean;
  readonly highlighted?: boolean;
  readonly dimmed?: boolean;
  readonly width?: number;
}> = ({
  label,
  percent,
  maxHeight = 460,
  color = SP_C.cyan,
  active = true,
  highlighted = false,
  dimmed = false,
  width = 164,
}) => {
  const barH = Math.max(24, (Math.min(100, Math.max(0, percent)) / 100) * maxHeight);
  const opacity = dimmed ? 0.28 : active ? 1 : 0.15;

  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 14,
        opacity,
      }}
    >
      {/* Numeric percentage telemetry */}
      <div
        style={{
          fontFamily: SP_MONO,
          fontSize: highlighted ? 34 : 28,
          fontWeight: 700,
          color: highlighted ? SP_C.cyanBright : SP_C.text,
          textShadow: highlighted ? `0 0 22px ${color}` : "0 4px 14px rgba(0,0,0,0.8)",
        }}
      >
        {Math.round(percent)}%
      </div>

      {/* 3D Extruded glowing pillar column */}
      <div
        style={{
          position: "relative",
          width: width - 24,
          height: barH,
          borderRadius: "16px 16px 8px 8px",
          background: `linear-gradient(180deg, ${color}EE 0%, ${color}78 48%, rgba(7, 19, 48, 0.92) 100%)`,
          border: `1.5px solid ${highlighted ? SP_C.cyanBright : `${color}AA`}`,
          boxShadow: highlighted
            ? `0 0 42px ${color}88, inset 0 2px 14px rgba(255,255,255,0.45)`
            : `0 18px 36px rgba(0, 0, 0, 0.6), 0 0 22px ${color}38, inset 0 2px 8px rgba(255,255,255,0.28)`,
          overflow: "hidden",
        }}
      >
        {/* 3D isometric top bevel cap */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 16,
            background: `linear-gradient(180deg, rgba(255,255,255,0.45) 0%, ${color}40 100%)`,
          }}
        />
        {/* Vertical holographic inner core beam */}
        <div
          style={{
            position: "absolute",
            top: 12,
            bottom: 0,
            left: "50%",
            width: 14,
            marginLeft: -7,
            background: "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 90%)",
            filter: "blur(6px)",
          }}
        />
        {/* Subtle horizontal energy strata */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 18px)",
          }}
        />
      </div>

      {/* Token label plate */}
      <div
        style={{
          padding: "8px 14px",
          borderRadius: 12,
          background: highlighted ? `${color}28` : "rgba(7, 19, 48, 0.88)",
          border: `1px solid ${highlighted ? color : SP_C.borderBlue}`,
          fontFamily: SP_DISPLAY,
          fontSize: 22,
          fontWeight: 700,
          color: SP_C.text,
          letterSpacing: "0.01em",
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const NeuralOrb3D: React.FC<{
  readonly size: number;
  readonly label?: string;
  readonly sublabel?: string;
  readonly accent?: string;
  readonly pulsePhase?: number;
}> = ({ size, label, sublabel, accent = SP_C.cyan, pulsePhase = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const rot1 = (t * 28 + pulsePhase * 40) % 360;
  const rot2 = -(t * 20 + pulsePhase * 25) % 360;
  const breathe = 1 + 0.04 * Math.sin(t * 2.6 + pulsePhase);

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
      {/* Outer bloom */}
      <div
        style={{
          position: "absolute",
          inset: -size * 0.22,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}48 0%, ${SP_C.neonBlue}1C 46%, transparent 72%)`,
          filter: "blur(20px)",
          scale: `${breathe}`,
        }}
      />

      {/* Orbital 3D Ring 1 */}
      <div
        style={{
          position: "absolute",
          inset: -size * 0.14,
          borderRadius: "50%",
          border: `2px solid ${accent}7A`,
          boxShadow: `0 0 18px ${accent}55`,
          transform: `rotateX(66deg) rotateZ(${rot1}deg)`,
        }}
      />

      {/* Orbital 3D Ring 2 */}
      <div
        style={{
          position: "absolute",
          inset: -size * 0.08,
          borderRadius: "50%",
          border: `1.5px dashed ${SP_C.skyBlue}75`,
          transform: `rotateY(62deg) rotateZ(${rot2}deg)`,
        }}
      />

      {/* Core glass 3D sphere */}
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle at 32% 28%, ${SP_C.cyanBright}EE 0%, ${accent}AA 32%, #0B255E 70%, #030A1F 100%)`,
          border: `2px solid ${accent}BB`,
          boxShadow: `0 22px 54px rgba(0, 0, 0, 0.72), 0 0 36px ${accent}55, inset -14px -18px 34px rgba(2, 6, 23, 0.75)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: 16,
        }}
      >
        {label ? (
          <div
            style={{
              fontFamily: SP_DISPLAY,
              fontSize: Math.max(20, Math.round(size * 0.14)),
              fontWeight: 700,
              color: SP_C.text,
              textShadow: "0 4px 16px rgba(0,0,0,0.85)",
              lineHeight: 1.15,
            }}
          >
            {label}
          </div>
        ) : null}
        {sublabel ? (
          <div
            style={{
              marginTop: 6,
              fontFamily: SP_MONO,
              fontSize: Math.max(14, Math.round(size * 0.085)),
              fontWeight: 600,
              color: SP_C.cyanBright,
              letterSpacing: "0.08em",
            }}
          >
            {sublabel}
          </div>
        ) : null}
      </div>
    </div>
  );
};

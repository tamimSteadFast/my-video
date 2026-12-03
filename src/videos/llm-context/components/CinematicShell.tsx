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
  CTX_C,
  CTX_FONT,
  CTX_LEAD_SEC,
  CTX_MONO,
  CTX_SCENES,
  getCtxScene,
  type CtxSceneId,
} from "../config";
import { SPRING_SNAP } from "./GlassPrimitives";

export const useCtxVoice = (id: CtxSceneId) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getCtxScene(id);
  const voiceSec = Math.max(0, frame / fps - CTX_LEAD_SEC);
  const progress = Math.min(1, Math.max(0, voiceSec / scene.voiceSec));
  return {
    frame,
    fps,
    voiceSec,
    progress,
    scene,
  };
};

export const useIsVertical = () => {
  const { width, height } = useVideoConfig();
  return height >= width;
};

const SubtitlePill: React.FC<{ readonly id: CtxSceneId }> = ({ id }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scene = getCtxScene(id);
  const t = frame / fps - CTX_LEAD_SEC;
  const active = scene.captions.find((c) => t >= c.startSec && t < c.endSec);
  if (!active) return null;

  const startFrame = Math.round((CTX_LEAD_SEC + active.startSec) * fps);
  const pop = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: SPRING_SNAP,
  });

  const opacity = interpolate(
    t,
    [active.startSec, active.startSec + 0.14, active.endSec - 0.1, active.endSec],
    [0, 1, 1, 0.88],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 44,
        right: 44,
        bottom: 68,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 960,
          padding: "18px 28px",
          borderRadius: 20,
          background:
            "linear-gradient(180deg, rgba(5, 12, 32, 0.92) 0%, rgba(2, 6, 23, 0.95) 100%)",
          border: `1.5px solid ${CTX_C.borderElectric}`,
          boxShadow:
            "0 18px 44px rgba(0, 0, 0, 0.72), 0 0 28px rgba(0, 212, 255, 0.18)",
          fontFamily: CTX_FONT,
          fontSize: 31,
          fontWeight: 600,
          lineHeight: 1.42,
          textAlign: "center",
          color: CTX_C.text,
          opacity,
          translate: `0px ${interpolate(pop, [0, 1], [12, 0])}px`,
          scale: interpolate(pop, [0, 1], [0.97, 1]),
        }}
      >
        {active.text}
      </div>
    </div>
  );
};

const AmbientBackdrop: React.FC<{ readonly accent: string }> = ({ accent }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const drift = interpolate(frame, [0, durationInFrames], [0, 1]);
  const gridShift = (frame * 1.1) % 64;

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {/* Deep navy base gradient */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 50% 18%, #0B1B46 0%, #040B22 52%, #020617 100%)",
        }}
      />

      {/* Volumetric electric blue light orb */}
      <div
        style={{
          position: "absolute",
          width: 780,
          height: 780,
          borderRadius: "50%",
          top: -220 + drift * 70,
          left: "50%",
          marginLeft: -390,
          background: `radial-gradient(circle, ${accent}24 0%, rgba(37,99,235,0.08) 45%, transparent 72%)`,
          filter: "blur(32px)",
        }}
      />

      {/* 3D Perspective floor grid */}
      <div
        style={{
          position: "absolute",
          left: -260,
          right: -260,
          bottom: -140,
          height: 580,
          transform: "perspective(760px) rotateX(68deg)",
          transformOrigin: "center bottom",
          backgroundImage: `
            linear-gradient(to right, rgba(0, 212, 255, 0.14) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 212, 255, 0.14) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          backgroundPosition: `0px ${gridShift}px`,
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)",
        }}
      />

      {/* Subtle architectural scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.014) 0px, rgba(255,255,255,0.014) 1px, transparent 1px, transparent 4px)",
          opacity: 0.6,
        }}
      />
    </AbsoluteFill>
  );
};

export const CinematicShell: React.FC<{
  readonly sceneId: CtxSceneId;
  readonly children: React.ReactNode;
  readonly showSubtitles?: boolean;
  readonly showHud?: boolean;
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
  readonly sfx?: readonly SfxCue[];
  readonly accent?: string;
}> = ({
  sceneId,
  children,
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
  sfx = [],
  accent = CTX_C.electric,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const scene = getCtxScene(sceneId);
  const isVertical = height >= width;

  // Logical design canvas: 1080x1920 for 9:16 (scales crisply to 2160x3840 4K)
  // or 1920x1080 for 16:9 (scales crisply to 3840x2160 4K)
  const logicalW = isVertical ? 1080 : 1920;
  const logicalH = isVertical ? 1920 : 1080;
  const scaleFactor = width / logicalW;

  // Smooth cinematic fade-in / fade-out envelope
  const fadeOp = interpolate(
    frame,
    [0, 10, scene.sceneFrames - 10, scene.sceneFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Gentle camera push-in
  const camScale = interpolate(
    frame,
    [0, scene.sceneFrames],
    [1.0, 1.022],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: CTX_C.bg, overflow: "hidden" }}>
      {/* Per-scene narration audio */}
      {hasVoiceover ? (
        <Sequence
          name={`VO · Scene ${scene.number}`}
          from={Math.round(CTX_LEAD_SEC * fps)}
          layout="none"
        >
          <Audio src={staticFile(scene.audioFile)} volume={1} />
        </Sequence>
      ) : null}

      {/* Subtle UI SFX */}
      {hasSfx && sfx.length > 0 ? <SfxLayer cues={sfx} /> : null}

      {/* Scaled 4K-crisp logical stage */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: logicalW,
          height: logicalH,
          transform: `scale(${scaleFactor})`,
          transformOrigin: "top left",
          overflow: "hidden",
          fontFamily: CTX_FONT,
        }}
      >
        <AmbientBackdrop accent={accent} />

        {/* Main animated camera stage */}
        <AbsoluteFill
          style={{
            opacity: fadeOp,
            scale: `${camScale}`,
          }}
        >
          {/* Top Engineering HUD */}
          {showHud ? (
            <div
              style={{
                position: "absolute",
                top: isVertical ? 54 : 34,
                left: 48,
                right: 48,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                zIndex: 40,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    fontFamily: CTX_MONO,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: CTX_C.textMuted,
                  }}
                >
                  <span
                    style={{
                      padding: "5px 12px",
                      borderRadius: 8,
                      background: `${accent}22`,
                      border: `1px solid ${accent}66`,
                      color: accent,
                    }}
                  >
                    AI ENG · L07
                  </span>
                  <span>{scene.tag}</span>
                </div>

                <div
                  style={{
                    fontFamily: CTX_MONO,
                    fontSize: 17,
                    fontWeight: 600,
                    color: CTX_C.textDim,
                  }}
                >
                  {String(scene.number).padStart(2, "0")} / 09
                </div>
              </div>

              {/* 9-segment progress bar */}
              <div style={{ display: "flex", gap: 8 }}>
                {CTX_SCENES.map((s) => {
                  const isDone = s.number < scene.number;
                  const isCurrent = s.number === scene.number;
                  const fillPct = isDone
                    ? 100
                    : isCurrent
                      ? Math.min(100, (frame / scene.sceneFrames) * 100)
                      : 0;
                  return (
                    <div
                      key={s.id}
                      style={{
                        flex: 1,
                        height: 4,
                        borderRadius: 99,
                        backgroundColor: "rgba(148, 163, 184, 0.2)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${fillPct}%`,
                          height: "100%",
                          borderRadius: 99,
                          background: `linear-gradient(90deg, ${CTX_C.blue}, ${accent})`,
                          boxShadow: isCurrent ? `0 0 10px ${accent}` : "none",
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Scene content safe area */}
          <div
            style={{
              position: "absolute",
              top: isVertical ? 148 : 104,
              bottom: showSubtitles ? (isVertical ? 264 : 158) : 64,
              left: 48,
              right: 48,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {children}
          </div>
        </AbsoluteFill>

        {/* Bengali synchronized captions */}
        {showSubtitles ? <SubtitlePill id={sceneId} /> : null}
      </div>
    </AbsoluteFill>
  );
};

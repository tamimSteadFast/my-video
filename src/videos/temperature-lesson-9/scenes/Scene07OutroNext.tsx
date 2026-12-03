import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore3D,
  HoloPanel3D,
  MinimalBadge,
  SPRING_CINEMATIC,
  SceneFrame,
  useTempVoice,
} from "../components/TemperaturePrimitives3D";
import { TEMP_C, TEMP_DISPLAY, TEMP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 6.6, type: "chime", volume: 0.26 },
];

export const Scene07OutroNext: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTempVoice("scene7");
  const heroEnter = spring({ frame, fps, config: SPRING_CINEMATIC });
  const nextEnter = spring({
    frame: Math.max(0, frame - Math.round(6.5 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const isNext = voiceSec >= 6.5;

  return (
    <SceneFrame
      sceneId="scene7"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.025]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "28px 0",
        }}
      >
        <MinimalBadge text="CORE CONTROL TOOL" accent={TEMP_C.blue} size="md" />

        {/* Central Harmonic AI Processor Finale */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            opacity: interpolate(heroEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(heroEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <AiProcessorCore3D
            size={340}
            mode="dual"
            coreLabel="TEMP"
            subLabel="CONTROL"
            pulseBoost={1.35}
          />

          <div
            style={{
              fontFamily: TEMP_DISPLAY,
              fontSize: 52,
              fontWeight: 700,
              color: TEMP_C.text,
              textAlign: "center",
              lineHeight: 1.12,
              textShadow: `0 0 32px ${TEMP_C.blue}66`,
            }}
          >
            SHAPE AI BEHAVIOUR
          </div>
        </div>

        {/* Next Lesson Teaser — Top-K & Top-P */}
        <HoloPanel3D
          accent={isNext ? TEMP_C.orange : TEMP_C.blue}
          glow={isNext}
          style={{
            width: "100%",
            padding: "26px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(nextEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(nextEnter, [0, 1], [32, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: TEMP_C.orangeBright,
              }}
            >
              NEXT LESSON · 10
            </span>
            <span
              style={{
                fontFamily: TEMP_DISPLAY,
                fontSize: 34,
                fontWeight: 700,
                color: TEMP_C.text,
              }}
            >
              TOP-K &amp; TOP-P SAMPLING
            </span>
          </div>

          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${TEMP_C.blue} 0%, ${TEMP_C.orange} 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TEMP_DISPLAY,
              fontSize: 28,
              fontWeight: 700,
              color: "#020617",
              boxShadow: `0 0 24px ${TEMP_C.orange}66`,
              flexShrink: 0,
            }}
          >
            →
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

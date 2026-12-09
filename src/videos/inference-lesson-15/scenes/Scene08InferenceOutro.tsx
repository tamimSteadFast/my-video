import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useInfVoice,
} from "../components/InferencePrimitives3D";
import { INF_C, INF_DISPLAY, INF_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 3.6, type: "pop", volume: 0.24 },
  { atSec: 7.8, type: "chime", volume: 0.36 },
];

export const Scene08InferenceOutro: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useInfVoice("scene8");

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const synthEnter = spring({
    frame: Math.max(0, frame - Math.round(1.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - Math.round(7.6 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isInferenceHighlight = voiceSec >= 3.4;
  const isNextLesson = voiceSec >= 7.6;

  return (
    <SceneFrame
      sceneId="scene8"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.986, 1.024]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 0",
        }}
      >
        <SceneTitleBlock
          badge="LESSON 15 · RECAP"
          title="REAL-WORLD AI IN ACTION"
          subtitle="FROM LEARNING IN LAB TO WORKING IN PRODUCTION"
          accent={isNextLesson ? INF_C.cyanNeon : INF_C.emeraldBright}
        />

        {/* Hero Dual Synthesis Cards */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            opacity: interpolate(synthEnter, [0, 1], [0.2, 1]),
            transform: `translateY(${interpolate(synthEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <HoloPanel3D
            accent={INF_C.blueBright}
            glow={!isInferenceHighlight}
            style={{ padding: "22px 22px" }}
          >
            <PillTag text="TRAINING" accent={INF_C.blueBright} />
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: INF_C.text,
                marginTop: 12,
                lineHeight: 1.15,
              }}
            >
              Teaches the AI Model
            </div>
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 13,
                color: INF_C.textMuted,
                marginTop: 8,
              }}
            >
              Builds knowledge from data
            </div>
          </HoloPanel3D>

          <HoloPanel3D
            accent={INF_C.emeraldBright}
            glow={isInferenceHighlight}
            style={{ padding: "22px 22px" }}
          >
            <PillTag text="INFERENCE" accent={INF_C.emeraldBright} />
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: INF_C.text,
                marginTop: 12,
                lineHeight: 1.15,
              }}
            >
              Powers Real-World Work
            </div>
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 13,
                color: INF_C.emeraldBright,
                marginTop: 8,
              }}
            >
              Executes predictions live
            </div>
          </HoloPanel3D>
        </div>

        {/* Centerpiece AI Processor Core */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(coreEnter, [0, 1], [0.85, 1])})`,
          }}
        >
          <AiProcessorCore
            size={320}
            mode={isNextLesson ? "live" : "predict"}
            statusLabel={isNextLesson ? "READY FOR PROD" : "INFERENCE ACTIVE"}
            particleSpeed={1.7}
          />
          <div style={{ display: "flex", gap: 10 }}>
            <PillTag text="SELF-DRIVING" accent={INF_C.crimson} active />
            <PillTag text="BACKEND API" accent={INF_C.skyBright} active />
            <PillTag text="PRODUCTION" accent={INF_C.emeraldBright} active />
          </div>
        </div>

        {/* Bottom Next Lesson Call-to-Action Card */}
        <HoloPanel3D
          accent={INF_C.cyanNeon}
          glow={isNextLesson}
          style={{
            width: "100%",
            padding: "24px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(ctaEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(ctaEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: INF_C.cyanBright,
                marginBottom: 4,
              }}
            >
              AI ENGINEERING SERIES
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 34,
                fontWeight: 700,
                color: INF_C.text,
              }}
            >
              Next Lesson: Core AI Concepts
            </div>
          </div>
          <PillTag text="STAY TUNED →" accent={INF_C.cyanNeon} />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

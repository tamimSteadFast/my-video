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
  useTrnVoice,
} from "../components/TrainingPrimitives3D";
import { TRN_C, TRN_DISPLAY, TRN_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.2, type: "whoosh", volume: 0.22 },
  { atSec: 4.1, type: "pop", volume: 0.24 },
  { atSec: 8.4, type: "chime", volume: 0.34 },
];

export const Scene01TrainingHook: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene1");

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const questionEnter = spring({
    frame: Math.max(0, frame - Math.round(0.8 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const patternEnter = spring({
    frame: Math.max(0, frame - Math.round(4.1 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const revealEnter = spring({
    frame: Math.max(0, frame - Math.round(8.4 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isPatternPhase = voiceSec >= 4.0 && voiceSec < 8.4;
  const isRevealPhase = voiceSec >= 8.4;

  return (
    <SceneFrame
      sceneId="scene1"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.024]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 0",
        }}
      >
        <SceneTitleBlock
          badge="LESSON 14 · MACHINE LEARNING"
          title="HOW DOES AI LEARN?"
          subtitle="FROM RAW DATA TO INTELLIGENT PATTERNS"
          accent={isRevealPhase ? TRN_C.cyanNeon : isPatternPhase ? TRN_C.blueBright : TRN_C.cyan}
        />

        {/* Top Question Pills: ChatGPT & ML Pattern Discovery */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            opacity: interpolate(questionEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(questionEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <HoloPanel3D
            accent={TRN_C.cyan}
            glow={voiceSec < 4.2}
            style={{ padding: "18px 20px" }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.cyanBright,
                marginBottom: 8,
              }}
            >
              QUERY 01 · LLMs
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 24,
                fontWeight: 700,
                color: TRN_C.text,
                lineHeight: 1.2,
              }}
            >
              How does ChatGPT learn new skills?
            </div>
          </HoloPanel3D>

          <HoloPanel3D
            accent={TRN_C.blueBright}
            glow={isPatternPhase}
            style={{
              padding: "18px 20px",
              opacity: interpolate(patternEnter, [0, 1], [0.25, 1]),
              transform: `scale(${interpolate(patternEnter, [0, 1], [0.95, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.blueBright,
                marginBottom: 8,
              }}
            >
              QUERY 02 · PATTERNS
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 24,
                fontWeight: 700,
                color: TRN_C.text,
                lineHeight: 1.2,
              }}
            >
              How do ML models discover patterns?
            </div>
          </HoloPanel3D>
        </div>

        {/* Center Signature Futuristic AI Processor */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(coreEnter, [0, 1], [0.84, 1])})`,
          }}
        >
          <AiProcessorCore
            size={330}
            mode={isRevealPhase ? "ingest" : "idle"}
            statusLabel={isRevealPhase ? "TRAINING ACTIVE" : "NEURAL ENGINE"}
            particleSpeed={isRevealPhase ? 1.55 : isPatternPhase ? 1.2 : 0.9}
          />
          <div style={{ display: "flex", gap: 10 }}>
            <PillTag text="DATA" accent={TRN_C.cyan} active />
            <PillTag text="PATTERNS" accent={TRN_C.blueBright} active={voiceSec >= 4.0} />
            <PillTag text="TRAINING" accent={TRN_C.cyanNeon} active={isRevealPhase} />
          </div>
        </div>

        {/* Bottom Hero Reveal Card: TRAINING */}
        <HoloPanel3D
          accent={TRN_C.cyanNeon}
          glow={isRevealPhase}
          style={{
            width: "100%",
            padding: "24px 28px",
            textAlign: "center",
            opacity: interpolate(revealEnter, [0, 1], [0.18, 1]),
            transform: `translateY(${interpolate(revealEnter, [0, 1], [26, 0])}px) scale(${interpolate(revealEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: TRN_MONO,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: TRN_C.cyanBright,
              marginBottom: 6,
            }}
          >
            THE CORE LEARNING ENGINE
          </div>
          <div
            style={{
              fontFamily: TRN_DISPLAY,
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: TRN_C.text,
              textShadow: `0 0 36px ${TRN_C.cyanGlow}`,
            }}
          >
            MODEL TRAINING
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

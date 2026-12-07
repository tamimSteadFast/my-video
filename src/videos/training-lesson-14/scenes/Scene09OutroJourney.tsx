import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SceneFrame,
  SceneTitleBlock,
  useTrnVoice,
} from "../components/TrainingPrimitives3D";
import { TRN_C, TRN_DISPLAY, TRN_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.2, type: "chime", volume: 0.34 },
];

export const Scene09OutroJourney: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene9");

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(0.3 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const quoteEnter = spring({
    frame: Math.max(0, frame - Math.round(1.6 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <SceneFrame
      sceneId="scene9"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.03]}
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
          badge="LESSON 14 COMPLETE"
          title="TRAINING MASTERED"
          subtitle="AI ENGINEERING JOURNEY · NEXT LESSON COMING UP"
          accent={TRN_C.cyanNeon}
        />

        {/* Hero Signature AI Processor in Full Resonance */}
        <div
          style={{
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(coreEnter, [0, 1], [0.85, 1])})`,
          }}
        >
          <AiProcessorCore
            size={320}
            mode="generalize"
            statusLabel="READY FOR LESSON 15"
            particleSpeed={1.6}
          />
        </div>

        {/* Hero Closing Tagline */}
        <HoloPanel3D
          accent={TRN_C.cyanNeon}
          glow
          style={{
            width: "100%",
            padding: "24px 28px",
            textAlign: "center",
            opacity: interpolate(quoteEnter, [0, 1], [0.2, 1]),
            transform: `translateY(${interpolate(quoteEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TRN_MONO,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: TRN_C.cyanBright,
              marginBottom: 8,
            }}
          >
            CORE PRINCIPLE
          </div>
          <div
            style={{
              fontFamily: TRN_DISPLAY,
              fontSize: 38,
              fontWeight: 700,
              color: TRN_C.text,
              lineHeight: 1.15,
              textShadow: `0 0 32px ${TRN_C.cyanGlow}`,
            }}
          >
            &ldquo;Learn from Data, Predict the Future.&rdquo;
          </div>
        </HoloPanel3D>

        {/* Next Lesson & Follow CTA */}
        <HoloPanel3D
          accent={TRN_C.blueBright}
          glow={voiceSec >= 4.6}
          style={{
            width: "100%",
            padding: "20px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(ctaEnter, [0, 1], [0.2, 1]),
            transform: `translateY(${interpolate(ctaEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.blueBright,
              }}
            >
              STAY WITH US
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: TRN_C.text,
                marginTop: 2,
              }}
            >
              Follow for Lesson 15 →
            </div>
          </div>
          <PillTag text="AI ENGINEER SERIES" accent={TRN_C.cyanNeon} />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

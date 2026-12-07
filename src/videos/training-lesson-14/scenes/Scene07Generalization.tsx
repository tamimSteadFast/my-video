import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  CatDogGlyph,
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
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.5, type: "pop", volume: 0.25 },
  { atSec: 6.4, type: "pop", volume: 0.25 },
  { atSec: 9.0, type: "chime", volume: 0.36 },
];

const UNSEEN_SAMPLES: readonly {
  readonly id: string;
  readonly kind: "cat" | "dog";
  readonly pred: string;
  readonly conf: string;
  readonly revealSec: number;
}[] = [
  { id: "UNSEEN #1", kind: "cat", pred: "CAT ✓", conf: "98.4%", revealSec: 4.4 },
  { id: "UNSEEN #2", kind: "dog", pred: "DOG ✓", conf: "97.9%", revealSec: 6.1 },
];

export const Scene07Generalization: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene7");

  const contrastEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(2.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const taglineEnter = spring({
    frame: Math.max(0, frame - Math.round(8.8 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isTaglineActive = voiceSec >= 8.8;

  return (
    <SceneFrame
      sceneId="scene7"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.028]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 0",
        }}
      >
        <SceneTitleBlock
          badge="SCENE 07 · GENERALIZATION"
          title="BEYOND MEMORIZATION"
          subtitle="ACCURATELY IDENTIFYING BRAND-NEW UNSEEN DATA"
          accent={TRN_C.emeraldBright}
        />

        {/* Top Contrast Strip: Memorization vs Generalization */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            opacity: interpolate(contrastEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(contrastEnter, [0, 1], [-16, 0])}px)`,
          }}
        >
          <HoloPanel3D
            accent={TRN_C.rose}
            glow={voiceSec < 3.8}
            style={{ padding: "14px 18px", textAlign: "center" }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                color: TRN_C.roseBright,
                letterSpacing: "0.1em",
              }}
            >
              ✕ NOT THE GOAL
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 22,
                fontWeight: 700,
                color: TRN_C.textMuted,
                marginTop: 4,
              }}
            >
              Memorizing Data
            </div>
          </HoloPanel3D>

          <HoloPanel3D
            accent={TRN_C.emerald}
            glow={voiceSec >= 3.8}
            style={{ padding: "14px 18px", textAlign: "center" }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                color: TRN_C.emeraldBright,
                letterSpacing: "0.1em",
              }}
            >
              ✓ TRUE GOAL
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 22,
                fontWeight: 700,
                color: TRN_C.text,
                marginTop: 4,
              }}
            >
              Generalization
            </div>
          </HoloPanel3D>
        </div>

        {/* Center Trained AI Processor */}
        <div
          style={{
            opacity: interpolate(coreEnter, [0, 1], [0.25, 1]),
            transform: `scale(${interpolate(coreEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <AiProcessorCore
            size={235}
            mode="generalize"
            statusLabel="GENERALIZED AI"
            particleSpeed={1.5}
          />
        </div>

        {/* Unseen Real-World Test Images Correctly Identified */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {UNSEEN_SAMPLES.map((sample) => {
            const cardEnter = spring({
              frame: Math.max(0, frame - Math.round(sample.revealSec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isVerified = voiceSec >= sample.revealSec + 0.5;
            return (
              <HoloPanel3D
                key={sample.id}
                accent={isVerified ? TRN_C.emerald : TRN_C.cyan}
                glow={isVerified}
                style={{
                  padding: "16px 18px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  opacity: interpolate(cardEnter, [0, 1], [0.18, 1]),
                  transform: `translateY(${interpolate(cardEnter, [0, 1], [22, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      color: TRN_C.cyanBright,
                    }}
                  >
                    {sample.id}
                  </span>
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 12,
                      fontWeight: 700,
                      color: TRN_C.textMuted,
                    }}
                  >
                    OUTSIDE DATASET
                  </span>
                </div>

                <CatDogGlyph
                  kind={sample.kind}
                  size={86}
                  accent={isVerified ? TRN_C.emeraldBright : TRN_C.cyanBright}
                />

                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 12px",
                    borderRadius: 12,
                    background: `${TRN_C.emerald}22`,
                    border: `1.5px solid ${TRN_C.emerald}`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TRN_C.emeraldBright,
                    }}
                  >
                    {sample.pred}
                  </span>
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: TRN_C.text,
                    }}
                  >
                    {sample.conf}
                  </span>
                </div>
              </HoloPanel3D>
            );
          })}
        </div>

        {/* Bottom Hero Tagline: "Learn from Data, Predict the Future." */}
        <HoloPanel3D
          accent={TRN_C.cyanNeon}
          glow={isTaglineActive}
          style={{
            width: "100%",
            padding: "22px 26px",
            textAlign: "center",
            opacity: interpolate(taglineEnter, [0, 1], [0.2, 1]),
            transform: `translateY(${interpolate(taglineEnter, [0, 1], [20, 0])}px) scale(${interpolate(taglineEnter, [0, 1], [0.95, 1])})`,
          }}
        >
          <div style={{ marginBottom: 8 }}>
            <PillTag text="GENERALIZATION ACHIEVED" accent={TRN_C.cyanNeon} />
          </div>
          <div
            style={{
              fontFamily: TRN_DISPLAY,
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              color: TRN_C.text,
              textShadow: `0 0 30px ${TRN_C.cyanGlow}`,
            }}
          >
            &ldquo;Learn from Data, Predict the Future.&rdquo;
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

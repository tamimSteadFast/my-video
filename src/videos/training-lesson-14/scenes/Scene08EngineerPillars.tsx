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
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 2.0, type: "click", volume: 0.22 },
  { atSec: 4.0, type: "click", volume: 0.22 },
  { atSec: 6.0, type: "click", volume: 0.22 },
  { atSec: 10.6, type: "chime", volume: 0.34 },
];

const PILLARS = [
  {
    num: "01",
    title: "Training",
    desc: "Feed labeled datasets to learn patterns",
    accent: TRN_C.cyanNeon,
    atSec: 1.5,
  },
  {
    num: "02",
    title: "Loss Function",
    desc: "Quantify prediction vs. actual error",
    accent: TRN_C.rose,
    atSec: 3.1,
  },
  {
    num: "03",
    title: "Gradient Descent",
    desc: "Optimize weights & reduce loss",
    accent: TRN_C.blueBright,
    atSec: 4.7,
  },
  {
    num: "04",
    title: "Generalization",
    desc: "Predict accurately on unseen data",
    accent: TRN_C.emerald,
    atSec: 6.4,
  },
] as const;

export const Scene08EngineerPillars: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene8");

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const appEnter = spring({
    frame: Math.max(0, frame - Math.round(10.2 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isReliablePhase = voiceSec >= 10.2;

  return (
    <SceneFrame
      sceneId="scene8"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.988, 1.022]}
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
          badge="AI ENGINEER PLAYBOOK"
          title="4 PILLARS OF ML TRAINING"
          subtitle="ESSENTIAL FOUNDATIONS FOR RELIABLE AI SYSTEMS"
          accent={TRN_C.cyan}
        />

        {/* Compact Signature AI Processor */}
        <div
          style={{
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(coreEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <AiProcessorCore
            size={215}
            mode={isReliablePhase ? "generalize" : "ingest"}
            statusLabel={isReliablePhase ? "RELIABLE AI" : "CORE STACK"}
            particleSpeed={1.35}
          />
        </div>

        {/* 2x2 Engineering Pillars Grid */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {PILLARS.map((p) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(p.atSec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isHighlighted = voiceSec >= p.atSec;
            return (
              <HoloPanel3D
                key={p.num}
                accent={p.accent}
                glow={isHighlighted}
                style={{
                  padding: "20px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  opacity: interpolate(enter, [0, 1], [0.18, 1]),
                  transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: p.accent,
                      letterSpacing: "0.12em",
                    }}
                  >
                    PILLAR {p.num}
                  </span>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: p.accent,
                      boxShadow: `0 0 12px ${p.accent}`,
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: TRN_DISPLAY,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TRN_C.text,
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontFamily: TRN_MONO,
                    fontSize: 14,
                    color: TRN_C.textMuted,
                    lineHeight: 1.38,
                  }}
                >
                  {p.desc}
                </div>
              </HoloPanel3D>
            );
          })}
        </div>

        {/* Bottom Synthesis Banner */}
        <HoloPanel3D
          accent={TRN_C.cyanNeon}
          glow={isReliablePhase}
          style={{
            width: "100%",
            padding: "22px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(appEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(appEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.cyanBright,
              }}
            >
              PRODUCTION OUTCOME
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: TRN_C.text,
                marginTop: 2,
              }}
            >
              Reliable AI Applications
            </div>
          </div>
          <PillTag text="AI ENGINEER ✓" accent={TRN_C.emerald} />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

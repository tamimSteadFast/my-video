import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  TrafficSignGlyph,
  useInfVoice,
} from "../components/InferencePrimitives3D";
import { INF_C, INF_DISPLAY, INF_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 2.2, type: "pop", volume: 0.22 },
  { atSec: 5.2, type: "click", volume: 0.24 },
];

const SIGN_SAMPLES = [
  { kind: "stop" as const, label: "STOP", count: "12,400 imgs", delay: 0.5 },
  { kind: "speed" as const, label: "SPEED 60", count: "14,800 imgs", delay: 1.0 },
  { kind: "yield" as const, label: "YIELD", count: "11,200 imgs", delay: 1.5 },
  { kind: "turn" as const, label: "RIGHT TURN", count: "11,600 imgs", delay: 2.0 },
] as const;

const EXTRACTED_FEATURES = [
  { name: "OCTAGON SHAPE", detail: "8-sided geometry", accent: INF_C.cyanNeon, atSec: 4.8 },
  { name: "RED SPECTRUM", detail: "High-contrast hue", accent: INF_C.crimson, atSec: 5.6 },
  { name: "EDGE VECTORS", detail: "Corners & borders", accent: INF_C.blueBright, atSec: 6.4 },
  { name: "TEXT PATTERN", detail: "S-T-O-P glyphs", accent: INF_C.amberBright, atSec: 7.2 },
] as const;

export const Scene03TrafficSignTraining: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useInfVoice("scene3");

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const isPatternPhase = voiceSec >= 4.6;

  return (
    <SceneFrame
      sceneId="scene3"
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
          badge="STEP 01 · TRAINING PHASE"
          title="LEARNING SIGN PATTERNS"
          subtitle="50,000+ LABELED TRAFFIC SIGN IMAGES"
          accent={isPatternPhase ? INF_C.cyanNeon : INF_C.blueBright}
        />

        {/* Dataset Grid of Traffic Signs */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 14,
          }}
        >
          {SIGN_SAMPLES.map((item) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(item.delay * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            return (
              <HoloPanel3D
                key={item.kind}
                accent={INF_C.blueBright}
                glow={!isPatternPhase}
                style={{
                  padding: "14px 10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  opacity: interpolate(enter, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
                }}
              >
                <TrafficSignGlyph kind={item.kind} size={78} />
                <div
                  style={{
                    fontFamily: INF_MONO,
                    fontSize: 13,
                    fontWeight: 700,
                    color: INF_C.text,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: INF_MONO,
                    fontSize: 11,
                    color: INF_C.textMuted,
                  }}
                >
                  {item.count}
                </div>
              </HoloPanel3D>
            );
          })}
        </div>

        {/* Center AI Processor Learning Features */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(coreEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <AiProcessorCore
            size={280}
            mode="train"
            statusLabel={isPatternPhase ? "PATTERNS LEARNED" : "TRAINING..."}
            particleSpeed={1.55}
          />
          <div style={{ display: "flex", gap: 10 }}>
            <PillTag text="LABELED DATASET" accent={INF_C.blueBright} active />
            <PillTag text="FEATURE EXTRACTION" accent={INF_C.cyanNeon} active={isPatternPhase} />
          </div>
        </div>

        {/* Learned Visual Features Grid */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          {EXTRACTED_FEATURES.map((f) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(f.atSec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const active = voiceSec >= f.atSec;
            return (
              <HoloPanel3D
                key={f.name}
                accent={f.accent}
                glow={active}
                style={{
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: interpolate(enter, [0, 1], [0.22, 1]),
                  transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: INF_DISPLAY,
                      fontSize: 22,
                      fontWeight: 700,
                      color: INF_C.text,
                    }}
                  >
                    {f.name}
                  </div>
                  <div
                    style={{
                      fontFamily: INF_MONO,
                      fontSize: 13,
                      color: INF_C.textMuted,
                      marginTop: 2,
                    }}
                  >
                    {f.detail}
                  </div>
                </div>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: active ? f.accent : INF_C.textDim,
                    boxShadow: active ? `0 0 14px ${f.accent}` : "none",
                  }}
                />
              </HoloPanel3D>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};

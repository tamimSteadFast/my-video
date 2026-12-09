import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  PillTag,
  PipelineArrow,
  SPRING_BOUNCY,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useVecVoice,
} from "../components/VectorDbPrimitives3D";
import { VDB_C, VDB_DISPLAY, VDB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.8, type: "pop", volume: 0.28 },
  { atSec: 8.6, type: "chime", volume: 0.32 },
];

const VECTOR_VALUES = [0.91, -0.24, 0.57, 0.12, -0.83, 0.44, 0.69, -0.15];

const MODALITIES = [
  { icon: "Aa", label: "TEXT", sub: "Articles & Prompts", color: VDB_C.cyanNeon },
  { icon: "▣", label: "IMAGE", sub: "Pixels & Vision", color: VDB_C.violetBright },
  { icon: "ılı", label: "AUDIO", sub: "Speech & Waveforms", color: VDB_C.amberBright },
] as const;

export const Scene03WhatIsVector: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps } = useVecVoice("scene3");

  const arrayEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const modalEnter = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const modelEnter = spring({
    frame: Math.max(0, frame - Math.round(7.4 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <SceneFrame
      sceneId="scene3"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.988, 1.02]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 0",
        }}
      >
        <SceneTitleBlock
          badge="VECTOR FUNDAMENTALS"
          title="WHAT IS A VECTOR?"
          subtitle="A COLLECTION OF NUMERICAL VALUES"
          accent={VDB_C.cyanNeon}
        />

        {/* Numerical Array Grid */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(arrayEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(arrayEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <HoloCard3D accent={VDB_C.cyanNeon} padding="20px 22px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <PillTag label="NUMERICAL VECTOR" accent={VDB_C.cyanNeon} />
              <span style={{ fontFamily: VDB_MONO, fontSize: 16, color: VDB_C.textMuted }}>
                float32[ ]
              </span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 10,
              }}
            >
              {VECTOR_VALUES.map((val, idx) => {
                const cellPop = spring({
                  frame: Math.max(0, frame - Math.round((0.8 + idx * 0.14) * fps)),
                  fps,
                  config: SPRING_BOUNCY,
                });
                const isPositive = val >= 0;
                return (
                  <div
                    key={idx}
                    style={{
                      padding: "12px 8px",
                      borderRadius: 12,
                      background: "rgba(3, 6, 20, 0.85)",
                      border: `1.5px solid ${
                        isPositive ? VDB_C.cyan : VDB_C.violetBright
                      }55`,
                      textAlign: "center",
                      fontFamily: VDB_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: isPositive ? VDB_C.cyanBright : VDB_C.violetBright,
                      opacity: interpolate(cellPop, [0, 1], [0, 1]),
                      transform: `scale(${interpolate(cellPop, [0, 1], [0.8, 1])})`,
                    }}
                  >
                    {val.toFixed(2)}
                  </div>
                );
              })}
            </div>
          </HoloCard3D>
        </div>

        {/* Multimodal Inputs: Text, Image, Audio */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 14,
            opacity: interpolate(modalEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(modalEnter, [0, 1], [22, 0])}px)`,
          }}
        >
          {MODALITIES.map((m) => (
            <HoloCard3D
              key={m.label}
              accent={m.color}
              padding="18px 12px"
              style={{ textAlign: "center" }}
            >
              <div
                style={{
                  fontFamily: VDB_MONO,
                  fontSize: 34,
                  fontWeight: 700,
                  color: m.color,
                  marginBottom: 8,
                }}
              >
                {m.icon}
              </div>
              <div
                style={{
                  fontFamily: VDB_DISPLAY,
                  fontSize: 22,
                  fontWeight: 700,
                  color: VDB_C.text,
                }}
              >
                {m.label}
              </div>
              <div
                style={{
                  fontFamily: VDB_MONO,
                  fontSize: 14,
                  color: VDB_C.textMuted,
                  marginTop: 4,
                }}
              >
                {m.sub}
              </div>
            </HoloCard3D>
          ))}
        </div>

        <PipelineArrow accent={VDB_C.emeraldBright} progress={modelEnter} />

        {/* Embedding Model Conversion Box */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(modelEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(modelEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <HoloCard3D accent={VDB_C.emeraldBright} padding="20px 24px">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: VDB_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                    color: VDB_C.emeraldBright,
                    letterSpacing: "0.1em",
                  }}
                >
                  CONVERSION ENGINE
                </div>
                <div
                  style={{
                    fontFamily: VDB_DISPLAY,
                    fontSize: 30,
                    fontWeight: 700,
                    color: VDB_C.text,
                    marginTop: 4,
                  }}
                >
                  Embedding Model
                </div>
              </div>
              <div
                style={{
                  padding: "12px 18px",
                  borderRadius: 14,
                  background: "rgba(16, 185, 129, 0.16)",
                  border: `1.5px solid ${VDB_C.emeraldBright}`,
                  fontFamily: VDB_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: VDB_C.emeraldBright,
                }}
              >
                DATA → [0.91, -0.24, ...]
              </div>
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useEmbVoice,
} from "../components/EmbeddingsPrimitives3D";
import { EMB_C, EMB_DISPLAY, EMB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 4.4, type: "pop", volume: 0.24 },
  { atSec: 6.2, type: "chime", volume: 0.26 },
  { atSec: 9.0, type: "click", volume: 0.25 },
];

const FOUR_D_SLOTS = [
  { idx: "d1", val: "0.82", accent: EMB_C.cyan },
  { idx: "d2", val: "0.21", accent: EMB_C.violet },
  { idx: "d3", val: "0.65", accent: EMB_C.gold },
  { idx: "d4", val: "0.44", accent: EMB_C.emerald },
] as const;

const MODELS = [
  { name: "all-MiniLM-L6-v2", dims: 384, pct: 22, accent: EMB_C.cyan, delay: 9.0 },
  {
    name: "text-embedding-3-small",
    dims: 1536,
    pct: 58,
    accent: EMB_C.violet,
    delay: 10.1,
  },
  {
    name: "text-embedding-3-large",
    dims: 3072,
    pct: 100,
    accent: EMB_C.gold,
    delay: 11.2,
  },
] as const;

export const Scene05VectorDimensions: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene5");

  const badge4dEnter = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const modelsEnter = spring({
    frame: Math.max(0, frame - Math.round(8.5 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const isModelsPhase = voiceSec >= 8.5;

  return (
    <SceneFrame
      sceneId="scene5"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-12, 0]}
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
          badge="ANATOMY · VECTOR LENGTH"
          title="VECTOR DIMENSIONS"
          subtitle="NUMBER OF NUMERICAL VALUES INSIDE A VECTOR"
          accent={EMB_C.cyan}
        />

        {/* 4D Vector Anatomy Panel */}
        <HoloPanel3D
          accent={EMB_C.cyan}
          glow={!isModelsPhase}
          style={{
            width: "100%",
            padding: "26px 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: EMB_C.cyanBright,
              }}
            >
              VECTOR ARRAY ANATOMY
            </span>
            <PillTag text="COUNT = DIMENSION" accent={EMB_C.cyan} />
          </div>

          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 14,
            }}
          >
            {FOUR_D_SLOTS.map((slot, i) => {
              const slotEnter = spring({
                frame: Math.max(0, frame - Math.round((1.6 + i * 0.75) * fps)),
                fps,
                config: SPRING_SNAPPY,
              });
              return (
                <div
                  key={slot.idx}
                  style={{
                    padding: "20px 10px",
                    borderRadius: 18,
                    background: "rgba(3, 6, 20, 0.88)",
                    border: `2px solid ${slot.accent}`,
                    boxShadow: `0 0 24px ${slot.accent}33`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    opacity: interpolate(slotEnter, [0, 1], [0, 1]),
                    transform: `translateY(${interpolate(slotEnter, [0, 1], [20, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: EMB_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: slot.accent,
                    }}
                  >
                    {slot.idx.toUpperCase()}
                  </span>
                  <span
                    style={{
                      fontFamily: EMB_MONO,
                      fontSize: 32,
                      fontWeight: 700,
                      color: EMB_C.text,
                    }}
                  >
                    {slot.val}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 4 VALUES = 4D CALLOUT */}
          <div
            style={{
              width: "100%",
              padding: "16px 22px",
              borderRadius: 18,
              background: `linear-gradient(90deg, ${EMB_C.cyan}24, ${EMB_C.violet}24)`,
              border: `1.5px solid ${EMB_C.cyan}88`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              opacity: interpolate(badge4dEnter, [0, 1], [0, 1]),
              transform: `scale(${interpolate(badge4dEnter, [0, 1], [0.9, 1])})`,
            }}
          >
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 24,
                fontWeight: 700,
                color: EMB_C.textMuted,
              }}
            >
              4 VALUES
            </span>
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 26,
                fontWeight: 700,
                color: EMB_C.cyan,
              }}
            >
              =
            </span>
            <span
              style={{
                fontFamily: EMB_DISPLAY,
                fontSize: 34,
                fontWeight: 700,
                color: EMB_C.cyanBright,
              }}
            >
              DIMENSION 4 (4D)
            </span>
          </div>
        </HoloPanel3D>

        {/* Real-World Models Dimension Scale */}
        <HoloPanel3D
          accent={EMB_C.violet}
          glow={isModelsPhase}
          style={{
            width: "100%",
            padding: "26px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: interpolate(modelsEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(modelsEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: EMB_C.violetBright,
              }}
            >
              REAL-WORLD EMBEDDING MODELS
            </span>
            <PillTag text="HIGHER D = RICHER DETAIL" accent={EMB_C.gold} />
          </div>

          {MODELS.map((m) => {
            const barProg = spring({
              frame: Math.max(0, frame - Math.round(m.delay * fps)),
              fps,
              config: SPRING_CINEMATIC,
            });
            return (
              <div
                key={m.name}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: EMB_MONO,
                      fontSize: 19,
                      fontWeight: 600,
                      color: EMB_C.text,
                    }}
                  >
                    {m.name}
                  </span>
                  <span
                    style={{
                      fontFamily: EMB_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: m.accent,
                    }}
                  >
                    {m.dims.toLocaleString()}D
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 16,
                    borderRadius: 999,
                    background: "rgba(3, 6, 20, 0.85)",
                    border: `1px solid ${EMB_C.borderSubtle}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${m.pct * barProg}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${m.accent}AA, ${m.accent})`,
                      boxShadow: `0 0 18px ${m.accent}88`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

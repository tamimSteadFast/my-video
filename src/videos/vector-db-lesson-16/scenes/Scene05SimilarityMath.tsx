import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  PillTag,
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
  { atSec: 4.8, type: "pop", volume: 0.26 },
  { atSec: 8.4, type: "chime", volume: 0.3 },
];

const METRICS = [
  {
    name: "Cosine Similarity",
    formula: "cos(θ) = (A · B) / (‖A‖ ‖B‖)",
    desc: "Measures the angle between two vectors",
    color: VDB_C.cyanNeon,
    startSec: 4.5,
  },
  {
    name: "Euclidean Distance",
    formula: "d(A, B) = √Σ(Aᵢ - Bᵢ)²",
    desc: "Measures straight-line distance in space",
    color: VDB_C.violetBright,
    startSec: 6.8,
  },
  {
    name: "Dot Product",
    formula: "A · B = Σ(Aᵢ × Bᵢ)",
    desc: "Measures alignment & magnitude together",
    color: VDB_C.amberBright,
    startSec: 9.0,
  },
] as const;

export const Scene05SimilarityMath: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps } = useVecVoice("scene5");

  const queryEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <SceneFrame
      sceneId="scene5"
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
          badge="SIMILARITY SEARCH MATH"
          title="HOW VECTORS ARE COMPARED"
          subtitle="FINDING THE NEAREST NEIGHBORS TO YOUR QUERY"
          accent={VDB_C.amberBright}
        />

        {/* Query Target Radar */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(queryEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(queryEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <HoloCard3D accent={VDB_C.emeraldBright} padding="18px 22px">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <PillTag label="NEAREST NEIGHBOR SEARCH" accent={VDB_C.emeraldBright} />
                <div
                  style={{
                    fontFamily: VDB_DISPLAY,
                    fontSize: 25,
                    fontWeight: 700,
                    color: VDB_C.text,
                    marginTop: 10,
                  }}
                >
                  Query Vector → Top-K Closest Matches
                </div>
              </div>
              <div
                style={{
                  fontFamily: VDB_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: VDB_C.emeraldBright,
                  padding: "10px 16px",
                  borderRadius: 14,
                  background: "rgba(16, 185, 129, 0.14)",
                  border: `1.5px solid ${VDB_C.emeraldBright}66`,
                }}
              >
                K = 5
              </div>
            </div>
          </HoloCard3D>
        </div>

        {/* 3 Mathematical Techniques */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {METRICS.map((m, idx) => {
            const cardEnter = spring({
              frame: Math.max(0, frame - Math.round(m.startSec * fps)),
              fps,
              config: idx === 2 ? SPRING_BOUNCY : SPRING_SNAPPY,
            });
            return (
              <div
                key={m.name}
                style={{
                  opacity: interpolate(cardEnter, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(cardEnter, [0, 1], [24, 0])}px)`,
                }}
              >
                <HoloCard3D accent={m.color} padding="20px 24px">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: VDB_DISPLAY,
                        fontSize: 28,
                        fontWeight: 700,
                        color: VDB_C.text,
                      }}
                    >
                      {m.name}
                    </span>
                    <PillTag label={`METRIC 0${idx + 1}`} accent={m.color} />
                  </div>
                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: 12,
                      background: "rgba(3, 6, 20, 0.85)",
                      border: `1px solid ${m.color}44`,
                      fontFamily: VDB_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: m.color,
                      marginBottom: 8,
                    }}
                  >
                    {m.formula}
                  </div>
                  <div
                    style={{
                      fontFamily: VDB_DISPLAY,
                      fontSize: 19,
                      color: VDB_C.textMuted,
                    }}
                  >
                    {m.desc}
                  </div>
                </HoloCard3D>
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};

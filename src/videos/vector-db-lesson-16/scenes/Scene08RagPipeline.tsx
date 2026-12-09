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
  { atSec: 4.2, type: "pop", volume: 0.26 },
  { atSec: 8.8, type: "chime", volume: 0.34 },
];

export const Scene08RagPipeline: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps } = useVecVoice("scene8");

  const ingestEnter = spring({
    frame: Math.max(0, frame - Math.round(2.5 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const storeEnter = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const retrieveEnter = spring({
    frame: Math.max(0, frame - Math.round(8.6 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <SceneFrame
      sceneId="scene8"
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
          badge="RAG ARCHITECTURE"
          title="RETRIEVAL-AUGMENTED GENERATION"
          subtitle="WHY VECTOR DB IS THE HEART OF RAG"
          accent={VDB_C.emeraldBright}
        />

        {/* Step 1: Document -> Embedding */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(ingestEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(ingestEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.cyanNeon} padding="18px 22px">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <PillTag label="STEP 1 · INGESTION" accent={VDB_C.cyanNeon} />
              <span style={{ fontFamily: VDB_MONO, fontSize: 15, color: VDB_C.textMuted }}>OFFLINE / SYNC</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div style={{ fontFamily: VDB_DISPLAY, fontSize: 24, fontWeight: 700, color: VDB_C.text }}>
                Documents
              </div>
              <span style={{ fontFamily: VDB_MONO, fontSize: 22, color: VDB_C.cyanNeon }}>→</span>
              <div style={{ fontFamily: VDB_DISPLAY, fontSize: 24, fontWeight: 700, color: VDB_C.cyanBright }}>
                Embedding Model
              </div>
              <span style={{ fontFamily: VDB_MONO, fontSize: 22, color: VDB_C.cyanNeon }}>→</span>
              <div style={{ fontFamily: VDB_MONO, fontSize: 18, fontWeight: 700, color: VDB_C.violetBright }}>
                [0.41, ...]
              </div>
            </div>
          </HoloCard3D>
        </div>

        <PipelineArrow accent={VDB_C.violetBright} progress={storeEnter} />

        {/* Step 2: Store in Vector Database */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(storeEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(storeEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <HoloCard3D accent={VDB_C.violetBright} padding="20px 24px">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <PillTag label="STEP 2 · VECTOR STORE" accent={VDB_C.violetBright} />
                <div style={{ fontFamily: VDB_DISPLAY, fontSize: 30, fontWeight: 700, color: VDB_C.text, marginTop: 10 }}>
                  Vector Database
                </div>
                <div style={{ fontFamily: VDB_MONO, fontSize: 16, color: VDB_C.textMuted, marginTop: 4 }}>
                  Indexed & Ready for Semantic Retrieval
                </div>
              </div>
              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: 16,
                  background: "rgba(139, 92, 246, 0.18)",
                  border: `1.5px solid ${VDB_C.violetBright}`,
                  fontFamily: VDB_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: VDB_C.violetBright,
                }}
              >
                UPSERT ✓
              </div>
            </div>
          </HoloCard3D>
        </div>

        <PipelineArrow accent={VDB_C.emeraldBright} progress={retrieveEnter} />

        {/* Step 3: User Query -> Retrieve -> LLM */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(retrieveEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(retrieveEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.emeraldBright} padding="20px 24px">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <PillTag label="STEP 3 · RETRIEVE + GENERATE" accent={VDB_C.emeraldBright} />
              <span style={{ fontFamily: VDB_MONO, fontSize: 15, color: VDB_C.emeraldBright }}>LIVE</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto 1fr", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  padding: "12px 10px",
                  borderRadius: 12,
                  background: "rgba(3, 6, 20, 0.8)",
                  textAlign: "center",
                  fontFamily: VDB_DISPLAY,
                  fontSize: 19,
                  fontWeight: 700,
                  color: VDB_C.text,
                }}
              >
                User Query
              </div>
              <span style={{ fontFamily: VDB_MONO, fontSize: 20, color: VDB_C.emeraldBright }}>→</span>
              <div
                style={{
                  padding: "12px 10px",
                  borderRadius: 12,
                  background: "rgba(16, 185, 129, 0.14)",
                  border: `1px solid ${VDB_C.emeraldBright}66`,
                  textAlign: "center",
                  fontFamily: VDB_DISPLAY,
                  fontSize: 19,
                  fontWeight: 700,
                  color: VDB_C.emeraldBright,
                }}
              >
                Top-K Context
              </div>
              <span style={{ fontFamily: VDB_MONO, fontSize: 20, color: VDB_C.emeraldBright }}>→</span>
              <div
                style={{
                  padding: "12px 10px",
                  borderRadius: 12,
                  background: "rgba(34, 211, 238, 0.14)",
                  border: `1px solid ${VDB_C.cyanNeon}66`,
                  textAlign: "center",
                  fontFamily: VDB_DISPLAY,
                  fontSize: 19,
                  fontWeight: 700,
                  color: VDB_C.cyanBright,
                }}
              >
                LLM Answer
              </div>
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

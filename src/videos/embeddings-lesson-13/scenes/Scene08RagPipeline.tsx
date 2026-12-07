import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  PillTag,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useEmbVoice,
} from "../components/EmbeddingsPrimitives3D";
import { EMB_C, EMB_DISPLAY, EMB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 1.2, type: "pop", volume: 0.23 },
  { atSec: 4.5, type: "click", volume: 0.24 },
  { atSec: 8.6, type: "pop", volume: 0.24 },
  { atSec: 11.4, type: "chime", volume: 0.3 },
];

const STAGES = [
  {
    step: "STEP 01",
    title: "SPLIT DOCUMENTS → CHUNKS",
    detail: "[Chunk 1]  [Chunk 2]  [Chunk 3]",
    badge: "CHUNKING",
    accent: EMB_C.cyan,
    delay: 0.9,
    end: 4.4,
  },
  {
    step: "STEP 02",
    title: "EMBED & STORE IN VECTOR DB",
    detail: "Chunks -> [0.71, -0.24, 0.58] -> Vector DB",
    badge: "INDEXED",
    accent: EMB_C.violet,
    delay: 4.4,
    end: 8.4,
  },
  {
    step: "STEP 03",
    title: "EMBED USER QUESTION",
    detail: '"How do embeddings work?" -> Query Vector',
    badge: "QUERY EMBED",
    accent: EMB_C.gold,
    delay: 8.4,
    end: 11.2,
  },
  {
    step: "STEP 04",
    title: "RETRIEVE RELEVANT INFO",
    detail: "Top-K Cosine Match -> Grounded LLM Answer",
    badge: "MATCH 0.96",
    accent: EMB_C.emerald,
    delay: 11.2,
    end: 15.0,
  },
] as const;

export const Scene08RagPipeline: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene8");

  return (
    <SceneFrame
      sceneId="scene8"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.99, 1.02]}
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
          badge="SYSTEM ARCHITECTURE · RAG"
          title="HOW RAG USES EMBEDDINGS"
          subtitle="END-TO-END RETRIEVAL PIPELINE"
          accent={EMB_C.emerald}
        />

        {/* Vertical 4-Stage RAG Pipeline */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          {STAGES.map((s, idx) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(s.delay * fps)),
              fps,
              config: idx === 3 ? SPRING_LASER : SPRING_SNAPPY,
            });
            const isActive = voiceSec >= s.delay && voiceSec < s.end;

            return (
              <React.Fragment key={s.step}>
                <HoloPanel3D
                  accent={s.accent}
                  glow={isActive}
                  style={{
                    width: "100%",
                    padding: "20px 24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    opacity: interpolate(enter, [0, 1], [0, 1]),
                    transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px) scale(${isActive ? 1.015 : 1})`,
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
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: s.accent,
                      }}
                    >
                      {s.step}
                    </span>
                    <PillTag text={s.badge} accent={s.accent} active={isActive} />
                  </div>

                  <div
                    style={{
                      fontFamily: EMB_DISPLAY,
                      fontSize: 30,
                      fontWeight: 700,
                      color: EMB_C.text,
                      lineHeight: 1.1,
                    }}
                  >
                    {s.title}
                  </div>

                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: 12,
                      background: "rgba(3, 6, 20, 0.82)",
                      border: `1px solid ${s.accent}44`,
                      fontFamily: EMB_MONO,
                      fontSize: 17,
                      fontWeight: 600,
                      color: EMB_C.textMuted,
                    }}
                  >
                    {s.detail}
                  </div>
                </HoloPanel3D>

                {idx < STAGES.length - 1 ? (
                  <div
                    style={{
                      fontFamily: EMB_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: STAGES[idx + 1].accent,
                      opacity: voiceSec >= STAGES[idx + 1].delay - 0.3 ? 0.95 : 0.2,
                      lineHeight: 0.85,
                    }}
                  >
                    ↓
                  </div>
                ) : null}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};

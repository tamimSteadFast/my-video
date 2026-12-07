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
  { atSec: 3.9, type: "pop", volume: 0.24 },
  { atSec: 5.7, type: "pop", volume: 0.24 },
  { atSec: 7.4, type: "pop", volume: 0.24 },
  { atSec: 9.6, type: "chime", volume: 0.3 },
];

const PILLARS = [
  {
    num: "01",
    title: "VECTOR DATABASE",
    sub: "Store & manage millions of high-D embeddings",
    tag: "STORAGE",
    accent: EMB_C.violet,
    delay: 3.8,
  },
  {
    num: "02",
    title: "VECTOR INDEXING",
    sub: "HNSW / IVF structures for millisecond lookup",
    tag: "SPEED",
    accent: EMB_C.cyan,
    delay: 5.6,
  },
  {
    num: "03",
    title: "SIMILARITY SEARCH",
    sub: "Retrieve Top-K semantically closest matches",
    tag: "RETRIEVAL",
    accent: EMB_C.gold,
    delay: 7.3,
  },
] as const;

export const Scene09EngineerStack: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene9");

  const apiEnter = spring({
    frame: Math.max(0, frame - Math.round(0.5 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const footerEnter = spring({
    frame: Math.max(0, frame - Math.round(9.4 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isProductionPhase = voiceSec >= 9.4;

  return (
    <SceneFrame
      sceneId="scene9"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-10, 0]}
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
          badge="AI ENGINEER ROADMAP · PRODUCTION"
          title="BEYOND JUST EMBED()"
          subtitle="WHAT IT TAKES TO SHIP REAL-WORLD AI APPS"
          accent={isProductionPhase ? EMB_C.emerald : EMB_C.gold}
        />

        {/* Step 0 Baseline Card */}
        <HoloPanel3D
          accent={EMB_C.textDim}
          style={{
            width: "100%",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(apiEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(apiEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: EMB_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: EMB_C.textMuted,
            }}
          >
            embed(text)
          </span>
          <PillTag text="ONLY THE STARTING POINT" accent={EMB_C.gold} />
        </HoloPanel3D>

        {/* 3 Mastery Pillars */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {PILLARS.map((p) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(p.delay * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isActive = voiceSec >= p.delay && voiceSec < p.delay + 2.0;

            return (
              <HoloPanel3D
                key={p.num}
                accent={p.accent}
                glow={isActive || isProductionPhase}
                style={{
                  width: "100%",
                  padding: "22px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  opacity: interpolate(enter, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(enter, [0, 1], [-28, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span
                    style={{
                      fontFamily: EMB_MONO,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: p.accent,
                    }}
                  >
                    PILLAR {p.num} · {p.tag}
                  </span>
                  <span
                    style={{
                      fontFamily: EMB_DISPLAY,
                      fontSize: 32,
                      fontWeight: 700,
                      color: EMB_C.text,
                    }}
                  >
                    {p.title}
                  </span>
                  <span
                    style={{
                      fontFamily: EMB_DISPLAY,
                      fontSize: 20,
                      fontWeight: 500,
                      color: EMB_C.textMuted,
                    }}
                  >
                    {p.sub}
                  </span>
                </div>

                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: `${p.accent}24`,
                    border: `2px solid ${p.accent}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: EMB_MONO,
                    fontSize: 22,
                    fontWeight: 700,
                    color: p.accent,
                    flexShrink: 0,
                  }}
                >
                  ✓
                </div>
              </HoloPanel3D>
            );
          })}
        </div>

        {/* Unified Production Footer */}
        <HoloPanel3D
          accent={EMB_C.emerald}
          glow={isProductionPhase}
          style={{
            width: "100%",
            padding: "24px 26px",
            textAlign: "center",
            opacity: interpolate(footerEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(footerEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: EMB_MONO,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: EMB_C.emeraldBright,
              marginBottom: 8,
            }}
          >
            PRODUCTION FOUNDATION
          </div>
          <div
            style={{
              fontFamily: EMB_DISPLAY,
              fontSize: 38,
              fontWeight: 700,
              color: EMB_C.text,
            }}
          >
            REAL-WORLD AI APPLICATIONS
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

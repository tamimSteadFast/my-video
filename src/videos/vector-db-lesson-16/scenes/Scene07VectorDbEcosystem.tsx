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
  { atSec: 4.0, type: "pop", volume: 0.26 },
  { atSec: 8.2, type: "chime", volume: 0.32 },
];

const DBS = [
  { name: "Pinecone", tag: "Managed Cloud", color: VDB_C.cyanNeon, delay: 0.5 },
  { name: "Chroma", tag: "AI-Native Open Source", color: VDB_C.amberBright, delay: 1.4 },
  { name: "Qdrant", tag: "Rust High-Performance", color: VDB_C.violetBright, delay: 2.3 },
  { name: "Weaviate", tag: "Hybrid Graph + Vector", color: VDB_C.emeraldBright, delay: 3.2 },
] as const;

const USE_CASES = [
  { title: "Semantic Search", desc: "Meaning-aware document & code search", color: VDB_C.cyanNeon },
  { title: "Recommendation Systems", desc: "Real-time user & product matching", color: VDB_C.violetBright },
  { title: "AI-Powered Applications", desc: "Long-term memory for agents & bots", color: VDB_C.emeraldBright },
] as const;

export const Scene07VectorDbEcosystem: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps } = useVecVoice("scene7");

  const useCaseEnter = spring({
    frame: Math.max(0, frame - Math.round(7.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <SceneFrame
      sceneId="scene7"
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
          badge="MODERN VECTOR STACK"
          title="POPULAR VECTOR DATABASES"
          subtitle="INDUSTRY TOOLS & REAL-WORLD APPLICATIONS"
          accent={VDB_C.violetBright}
        />

        {/* 2x2 Tech Stack Grid */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {DBS.map((db) => {
            const cardEnter = spring({
              frame: Math.max(0, frame - Math.round(db.delay * fps)),
              fps,
              config: SPRING_BOUNCY,
            });
            return (
              <div
                key={db.name}
                style={{
                  opacity: interpolate(cardEnter, [0, 1], [0, 1]),
                  transform: `scale(${interpolate(cardEnter, [0, 1], [0.88, 1])})`,
                }}
              >
                <HoloCard3D accent={db.color} padding="22px 20px">
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: db.color,
                      boxShadow: `0 0 18px ${db.color}`,
                      marginBottom: 12,
                    }}
                  />
                  <div
                    style={{
                      fontFamily: VDB_DISPLAY,
                      fontSize: 32,
                      fontWeight: 700,
                      color: VDB_C.text,
                      marginBottom: 6,
                    }}
                  >
                    {db.name}
                  </div>
                  <div
                    style={{
                      fontFamily: VDB_MONO,
                      fontSize: 15,
                      fontWeight: 600,
                      color: db.color,
                    }}
                  >
                    {db.tag}
                  </div>
                </HoloCard3D>
              </div>
            );
          })}
        </div>

        {/* Use Cases List */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: interpolate(useCaseEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(useCaseEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
            <PillTag label="WHAT YOU CAN BUILD" accent={VDB_C.emeraldBright} />
          </div>
          {USE_CASES.map((u, idx) => {
            const itemPop = spring({
              frame: Math.max(0, frame - Math.round((7.8 + idx * 0.65) * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            return (
              <div
                key={u.title}
                style={{
                  opacity: interpolate(itemPop, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(itemPop, [0, 1], [-22, 0])}px)`,
                }}
              >
                <HoloCard3D accent={u.color} padding="16px 22px">
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontFamily: VDB_DISPLAY, fontSize: 25, fontWeight: 700, color: VDB_C.text }}>
                        {u.title}
                      </div>
                      <div style={{ fontFamily: VDB_MONO, fontSize: 15, color: VDB_C.textMuted, marginTop: 4 }}>
                        {u.desc}
                      </div>
                    </div>
                    <span style={{ fontFamily: VDB_MONO, fontSize: 22, fontWeight: 700, color: u.color }}>
                      →
                    </span>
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

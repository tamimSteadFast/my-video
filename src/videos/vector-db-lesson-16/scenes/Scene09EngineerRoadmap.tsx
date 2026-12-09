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
  { atSec: 4.5, type: "pop", volume: 0.26 },
  { atSec: 8.4, type: "chime", volume: 0.34 },
];

const SKILLS = [
  { title: "Vectors", sub: "Multi-dimensional numerical arrays", color: VDB_C.cyanNeon, atSec: 1.8 },
  { title: "Embeddings", sub: "Semantic representations of data", color: VDB_C.violetBright, atSec: 3.1 },
  { title: "Similarity Search", sub: "Cosine, Euclidean & Dot Product", color: VDB_C.amberBright, atSec: 4.4 },
  { title: "Indexing", sub: "ANN, HNSW & IVF at scale", color: VDB_C.emeraldBright, atSec: 5.7 },
] as const;

export const Scene09EngineerRoadmap: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useVecVoice("scene9");

  const goalEnter = spring({
    frame: Math.max(0, frame - Math.round(7.8 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  const headerEnter = spring({
    frame,
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <SceneFrame
      sceneId="scene9"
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
          padding: "8px 0",
        }}
      >
        <div style={{ width: "100%", opacity: interpolate(headerEnter, [0, 1], [0, 1]) }}>
          <SceneTitleBlock
            badge="AI ENGINEER SKILLSET"
            title="4 CORE CONCEPTS TO MASTER"
            subtitle="ESSENTIAL FOUNDATIONS FOR MODERN AI SYSTEMS"
            accent={VDB_C.cyanNeon}
          />
        </div>

        {/* 4 Core Concept Checklist */}
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
          {SKILLS.map((sk, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - Math.round(sk.atSec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isChecked = voiceSec >= sk.atSec;
            return (
              <div
                key={sk.title}
                style={{
                  opacity: interpolate(pop, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(pop, [0, 1], [-24, 0])}px)`,
                }}
              >
                <HoloCard3D accent={sk.color} padding="16px 22px">
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div
                        style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          background: isChecked ? `${sk.color}28` : "rgba(255,255,255,0.06)",
                          border: `2px solid ${sk.color}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: VDB_MONO,
                          fontSize: 20,
                          fontWeight: 700,
                          color: sk.color,
                        }}
                      >
                        ✓
                      </div>
                      <div>
                        <div style={{ fontFamily: VDB_DISPLAY, fontSize: 26, fontWeight: 700, color: VDB_C.text }}>
                          {sk.title}
                        </div>
                        <div style={{ fontFamily: VDB_MONO, fontSize: 15, color: VDB_C.textMuted }}>
                          {sk.sub}
                        </div>
                      </div>
                    </div>
                    <span style={{ fontFamily: VDB_MONO, fontSize: 16, fontWeight: 700, color: sk.color }}>
                      0{idx + 1}
                    </span>
                  </div>
                </HoloCard3D>
              </div>
            );
          })}
        </div>

        {/* Next Goal Banner */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(goalEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(goalEnter, [0, 1], [0.9, 1])})`,
          }}
        >
          <HoloCard3D accent={VDB_C.emeraldBright} padding="22px 24px">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, textAlign: "center" }}>
              <PillTag label="NEXT MILESTONE" accent={VDB_C.emeraldBright} />
              <div style={{ fontFamily: VDB_DISPLAY, fontSize: 30, fontWeight: 700, color: VDB_C.text, lineHeight: 1.2 }}>
                Build a Real-World Semantic Search Engine
              </div>
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

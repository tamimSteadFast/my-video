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
  VectorChip,
  useVecVoice,
} from "../components/VectorDbPrimitives3D";
import { VDB_C, VDB_DISPLAY, VDB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.5, type: "pop", volume: 0.26 },
  { atSec: 9.2, type: "chime", volume: 0.32 },
];

const OPS = [
  { step: "01", title: "STORE", desc: "Save high-dim vectors", color: VDB_C.violetBright },
  { step: "02", title: "INDEX", desc: "Organize semantic space", color: VDB_C.cyanNeon },
  { step: "03", title: "RETRIEVE", desc: "Fetch nearest meaning", color: VDB_C.emeraldBright },
] as const;

export const Scene02VectorDbDefinition: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useVecVoice("scene2");

  const vaultEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const opsEnter = spring({
    frame: Math.max(0, frame - Math.round(4.0 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const compareEnter = spring({
    frame: Math.max(0, frame - Math.round(9.0 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  const activeOpIdx = Math.min(2, Math.floor(Math.max(0, voiceSec - 3.6) / 1.8));

  return (
    <SceneFrame
      sceneId="scene2"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.988, 1.018]}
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
          badge="SPECIALIZED DATABASE SYSTEM"
          title="WHAT IS A VECTOR DATABASE?"
          subtitle="BUILT FOR EMBEDDINGS & SEMANTIC SIMILARITY"
          accent={VDB_C.violetBright}
        />

        {/* Specialized Vector Vault Card */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(vaultEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(vaultEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.violetBright} padding="20px 24px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <PillTag label="EMBEDDING STORAGE ENGINE" accent={VDB_C.violetBright} />
              <span style={{ fontFamily: VDB_MONO, fontSize: 16, color: VDB_C.cyanNeon }}>
                dim = 1536
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <VectorChip label="vec_01" values={[0.84, -0.21, 0.67, 0.14]} accent={VDB_C.violetBright} />
              <VectorChip label="vec_02" values={[0.79, -0.19, 0.62, 0.18]} accent={VDB_C.cyanNeon} />
            </div>
          </HoloCard3D>
        </div>

        {/* 3-Stage Pipeline: STORE -> INDEX -> RETRIEVE */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 14,
            opacity: interpolate(opsEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(opsEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          {OPS.map((op, i) => {
            const isLit = voiceSec >= 3.8 && i <= activeOpIdx;
            return (
              <HoloCard3D
                key={op.step}
                accent={isLit ? op.color : VDB_C.borderSubtle}
                padding="18px 14px"
                style={{
                  textAlign: "center",
                  boxShadow: isLit ? `0 0 26px ${op.color}33` : undefined,
                }}
              >
                <div
                  style={{
                    fontFamily: VDB_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                    color: op.color,
                    marginBottom: 6,
                  }}
                >
                  {op.step}
                </div>
                <div
                  style={{
                    fontFamily: VDB_DISPLAY,
                    fontSize: 24,
                    fontWeight: 700,
                    color: VDB_C.text,
                    marginBottom: 6,
                  }}
                >
                  {op.title}
                </div>
                <div
                  style={{
                    fontFamily: VDB_DISPLAY,
                    fontSize: 16,
                    color: VDB_C.textMuted,
                    lineHeight: 1.3,
                  }}
                >
                  {op.desc}
                </div>
              </HoloCard3D>
            );
          })}
        </div>

        {/* Keyword Search vs Semantic Similarity Comparison */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            opacity: interpolate(compareEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(compareEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.crimson} padding="20px 18px">
            <div
              style={{
                fontFamily: VDB_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: VDB_C.crimsonBright,
                marginBottom: 8,
              }}
            >
              TRADITIONAL DB ✗
            </div>
            <div
              style={{
                fontFamily: VDB_DISPLAY,
                fontSize: 24,
                fontWeight: 700,
                color: VDB_C.text,
                marginBottom: 8,
              }}
            >
              Keyword Only
            </div>
            <div
              style={{
                fontFamily: VDB_MONO,
                fontSize: 16,
                color: VDB_C.textMuted,
                lineHeight: 1.4,
              }}
            >
              Exact string match. Misses synonyms & intent.
            </div>
          </HoloCard3D>

          <HoloCard3D accent={VDB_C.emeraldBright} padding="20px 18px">
            <div
              style={{
                fontFamily: VDB_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: VDB_C.emeraldBright,
                marginBottom: 8,
              }}
            >
              VECTOR DB ✓
            </div>
            <div
              style={{
                fontFamily: VDB_DISPLAY,
                fontSize: 24,
                fontWeight: 700,
                color: VDB_C.text,
                marginBottom: 8,
              }}
            >
              Semantic Search
            </div>
            <div
              style={{
                fontFamily: VDB_MONO,
                fontSize: 16,
                color: VDB_C.textMuted,
                lineHeight: 1.4,
              }}
            >
              Understands context, intent & meaning.
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

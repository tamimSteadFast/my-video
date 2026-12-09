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
  { atSec: 5.8, type: "pop", volume: 0.26 },
  { atSec: 10.6, type: "chime", volume: 0.34 },
];

export const Scene04SemanticSimilarityDemo: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps } = useVecVoice("scene4");

  const sentAEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const sentBEnter = spring({
    frame: Math.max(0, frame - Math.round(5.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const plotEnter = spring({
    frame: Math.max(0, frame - Math.round(10.2 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  const simScore = interpolate(plotEnter, [0, 1], [0, 94.8]);

  return (
    <SceneFrame
      sceneId="scene4"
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
          badge="SEMANTIC EXAMPLE"
          title="DIFFERENT WORDS, SAME MEANING"
          subtitle="HOW EMBEDDINGS CAPTURE INTENT"
          accent={VDB_C.violetBright}
        />

        {/* Sentence A */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(sentAEnter, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(sentAEnter, [0, 1], [-28, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.cyanNeon} padding="18px 22px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <PillTag label="SENTENCE A" accent={VDB_C.cyanNeon} />
              <span style={{ fontFamily: VDB_DISPLAY, fontSize: 26, fontWeight: 700, color: VDB_C.text }}>
                “I Love Programming”
              </span>
            </div>
            <VectorChip label="vec_A" values={[0.88, 0.42, -0.15, 0.73]} accent={VDB_C.cyanNeon} />
          </HoloCard3D>
        </div>

        {/* Sentence B */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(sentBEnter, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(sentBEnter, [0, 1], [28, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.violetBright} padding="18px 22px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <PillTag label="SENTENCE B" accent={VDB_C.violetBright} />
              <span style={{ fontFamily: VDB_DISPLAY, fontSize: 26, fontWeight: 700, color: VDB_C.text }}>
                “I Enjoy Coding”
              </span>
            </div>
            <VectorChip label="vec_B" values={[0.86, 0.45, -0.12, 0.71]} accent={VDB_C.violetBright} />
          </HoloCard3D>
        </div>

        {/* 2D Vector Space Similarity Plot */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(plotEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(plotEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <HoloCard3D accent={VDB_C.emeraldBright} padding="20px 24px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <span style={{ fontFamily: VDB_MONO, fontSize: 18, fontWeight: 700, color: VDB_C.emeraldBright }}>
                VECTOR SPACE PROXIMITY
              </span>
              <span style={{ fontFamily: VDB_MONO, fontSize: 26, fontWeight: 700, color: VDB_C.emeraldBright }}>
                {simScore.toFixed(1)}% MATCH
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
              <svg width="290" height="190" viewBox="0 0 290 190">
                <line x1="26" y1="164" x2="270" y2="164" stroke="rgba(148,163,184,0.35)" strokeWidth="2" />
                <line x1="26" y1="164" x2="26" y2="18" stroke="rgba(148,163,184,0.35)" strokeWidth="2" />
                {/* Angle arc */}
                <path
                  d="M 102 108 A 88 88 0 0 1 114 126"
                  fill="none"
                  stroke={VDB_C.emeraldBright}
                  strokeWidth="3"
                />
                {/* Vector A */}
                <line
                  x1="26"
                  y1="164"
                  x2={interpolate(plotEnter, [0, 1], [26, 224])}
                  y2={interpolate(plotEnter, [0, 1], [164, 42])}
                  stroke={VDB_C.cyanNeon}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="224" cy="42" r="7" fill={VDB_C.cyanNeon} />
                {/* Vector B */}
                <line
                  x1="26"
                  y1="164"
                  x2={interpolate(plotEnter, [0, 1], [26, 240])}
                  y2={interpolate(plotEnter, [0, 1], [164, 72])}
                  stroke={VDB_C.violetBright}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="240" cy="72" r="7" fill={VDB_C.violetBright} />
              </svg>

              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontFamily: VDB_DISPLAY, fontSize: 22, fontWeight: 700, color: VDB_C.text }}>
                  Tiny Angle = High Semantic Similarity
                </div>
                <div style={{ fontFamily: VDB_MONO, fontSize: 16, color: VDB_C.textMuted, lineHeight: 1.4 }}>
                  Even with zero shared keywords, both vectors cluster tightly together.
                </div>
              </div>
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

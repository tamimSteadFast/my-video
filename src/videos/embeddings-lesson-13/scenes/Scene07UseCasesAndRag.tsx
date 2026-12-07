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
  { atSec: 1.5, type: "pop", volume: 0.22 },
  { atSec: 3.2, type: "pop", volume: 0.22 },
  { atSec: 5.0, type: "pop", volume: 0.22 },
  { atSec: 6.8, type: "pop", volume: 0.22 },
  { atSec: 9.2, type: "chime", volume: 0.3 },
];

const USE_CASES = [
  {
    num: "01",
    title: "SEMANTIC SEARCH",
    desc: "Find results by meaning, not exact keywords",
    accent: EMB_C.cyan,
    delay: 1.3,
  },
  {
    num: "02",
    title: "RECOMMENDATION",
    desc: "Match users to movies, music & products",
    accent: EMB_C.gold,
    delay: 3.1,
  },
  {
    num: "03",
    title: "IMAGE RECOGNITION",
    desc: "Compare visual features across photos",
    accent: EMB_C.violet,
    delay: 4.9,
  },
  {
    num: "04",
    title: "DOC RETRIEVAL",
    desc: "Pull exact passages from huge knowledge bases",
    accent: EMB_C.emerald,
    delay: 6.7,
  },
] as const;

export const Scene07UseCasesAndRag: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene7");

  const ragEnter = spring({
    frame: Math.max(0, frame - Math.round(9.0 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isRagFocus = voiceSec >= 9.0;

  return (
    <SceneFrame
      sceneId="scene7"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[12, 0]}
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
          badge="REAL-WORLD IMPACT · AI SYSTEMS"
          title="WHERE EMBEDDINGS SHINE"
          subtitle="POWERING MODERN INTELLIGENT APPLICATIONS"
          accent={isRagFocus ? EMB_C.violet : EMB_C.cyan}
        />

        {/* 2x2 Capability Bento Grid */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          {USE_CASES.map((item) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(item.delay * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isActive =
              voiceSec >= item.delay && voiceSec < item.delay + 2.2;

            return (
              <HoloPanel3D
                key={item.num}
                accent={item.accent}
                glow={isActive}
                style={{
                  padding: "26px 22px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                  minHeight: 230,
                  opacity: interpolate(enter, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px) scale(${interpolate(enter, [0, 1], [0.94, 1])})`,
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
                      fontSize: 16,
                      fontWeight: 700,
                      color: item.accent,
                      letterSpacing: "0.14em",
                    }}
                  >
                    USE CASE {item.num}
                  </span>
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      background: item.accent,
                      boxShadow: `0 0 14px ${item.accent}`,
                    }}
                  />
                </div>

                <div
                  style={{
                    fontFamily: EMB_DISPLAY,
                    fontSize: 30,
                    fontWeight: 700,
                    color: EMB_C.text,
                    lineHeight: 1.12,
                  }}
                >
                  {item.title}
                </div>

                <div
                  style={{
                    fontFamily: EMB_DISPLAY,
                    fontSize: 20,
                    fontWeight: 500,
                    color: EMB_C.textMuted,
                    lineHeight: 1.35,
                  }}
                >
                  {item.desc}
                </div>
              </HoloPanel3D>
            );
          })}
        </div>

        {/* Hero RAG Application Spotlight */}
        <HoloPanel3D
          accent={EMB_C.violet}
          glow={isRagFocus}
          style={{
            width: "100%",
            padding: "28px 28px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            textAlign: "center",
            opacity: interpolate(ragEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(ragEnter, [0, 1], [30, 0])}px) scale(${interpolate(ragEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <PillTag text="ESPECIALLY CRITICAL FOR" accent={EMB_C.violet} />
          <div
            style={{
              fontFamily: EMB_DISPLAY,
              fontSize: 52,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              background: `linear-gradient(90deg, ${EMB_C.violetBright}, ${EMB_C.text}, ${EMB_C.cyanBright})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.08,
            }}
          >
            RAG APPLICATIONS
          </div>
          <div
            style={{
              fontFamily: EMB_MONO,
              fontSize: 18,
              fontWeight: 600,
              color: EMB_C.textMuted,
              letterSpacing: "0.1em",
            }}
          >
            RETRIEVAL-AUGMENTED GENERATION
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

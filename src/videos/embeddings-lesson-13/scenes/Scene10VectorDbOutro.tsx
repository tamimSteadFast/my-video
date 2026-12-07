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
import { EMB_C, EMB_DISPLAY } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 3.6, type: "riser", volume: 0.24 },
  { atSec: 4.3, type: "chime", volume: 0.32 },
  { atSec: 7.4, type: "pop", volume: 0.26 },
];

export const Scene10VectorDbOutro: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene10");

  const recapEnter = spring({
    frame: Math.max(0, frame - Math.round(0.5 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const nextEnter = spring({
    frame: Math.max(0, frame - Math.round(3.8 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - Math.round(7.1 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const pulse = 1 + 0.028 * Math.sin(frame * 0.24);

  return (
    <SceneFrame
      sceneId="scene10"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.024]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 0",
        }}
      >
        <SceneTitleBlock
          badge="LESSON 13 COMPLETE ✓"
          title="EMBEDDINGS MASTERED"
          subtitle="MEANING ENCODED IN HIGH-DIMENSIONAL SPACE"
          accent={EMB_C.emerald}
        />

        {/* Compact Recap Strip */}
        <HoloPanel3D
          accent={EMB_C.emerald}
          glow={voiceSec < 3.8}
          style={{
            width: "100%",
            padding: "22px 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            opacity: interpolate(recapEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(recapEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <PillTag text="✓ NUMERICAL VECTORS" accent={EMB_C.cyan} />
          <PillTag text="✓ SEMANTIC PROXIMITY" accent={EMB_C.gold} />
          <PillTag text="✓ DIMENSIONS" accent={EMB_C.violet} />
          <PillTag text="✓ COSINE SIMILARITY" accent={EMB_C.emerald} />
          <PillTag text="✓ RAG PIPELINE" accent={EMB_C.violet} />
        </HoloPanel3D>

        {/* Next Episode Hero Teaser: VECTOR DATABASE */}
        <HoloPanel3D
          accent={EMB_C.violet}
          glow={voiceSec >= 3.8}
          style={{
            width: "100%",
            padding: "30px 28px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            textAlign: "center",
            opacity: interpolate(nextEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(nextEnter, [0, 1], [0.9, 1])})`,
          }}
        >
          <PillTag text="NEXT EPISODE · LESSON 14" accent={EMB_C.cyan} />

          {/* Stylized 3D Vector Database Cylinder SVG */}
          <svg width="140" height="126" viewBox="0 0 140 126">
            <ellipse
              cx="70"
              cy="24"
              rx="50"
              ry="16"
              fill={`${EMB_C.violet}44`}
              stroke={EMB_C.violetBright}
              strokeWidth="2.5"
            />
            <path
              d="M 20 24 L 20 100 A 50 16 0 0 0 120 100 L 120 24"
              fill={`${EMB_C.violet}20`}
              stroke={EMB_C.violet}
              strokeWidth="2.5"
            />
            <path
              d="M 20 50 A 50 16 0 0 0 120 50"
              fill="none"
              stroke={EMB_C.cyan}
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <path
              d="M 20 76 A 50 16 0 0 0 120 76"
              fill="none"
              stroke={EMB_C.emerald}
              strokeWidth="2"
              strokeDasharray="6 5"
            />
          </svg>

          <div
            style={{
              fontFamily: EMB_DISPLAY,
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              background: `linear-gradient(90deg, ${EMB_C.cyanBright}, ${EMB_C.text}, ${EMB_C.violetBright})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.06,
            }}
          >
            VECTOR DATABASE
          </div>
        </HoloPanel3D>

        {/* Energetic Follow CTA */}
        <div
          style={{
            width: "100%",
            padding: "22px 28px",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${EMB_C.violet}, ${EMB_C.cyan})`,
            boxShadow: `0 16px 44px ${EMB_C.violetGlow}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            opacity: interpolate(ctaEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(ctaEnter, [0, 1], [0.88, 1]) * (voiceSec >= 7.5 ? pulse : 1)})`,
          }}
        >
          <span
            style={{
              fontFamily: EMB_DISPLAY,
              fontSize: 30,
              fontWeight: 700,
              color: "#030614",
              letterSpacing: "0.02em",
            }}
          >
            FOLLOW · AI ENGINEERING JOURNEY
          </span>
        </div>
      </div>
    </SceneFrame>
  );
};

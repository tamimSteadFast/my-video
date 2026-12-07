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
  VectorChip,
  useEmbVoice,
} from "../components/EmbeddingsPrimitives3D";
import { EMB_C, EMB_DISPLAY, EMB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 1.8, type: "pop", volume: 0.24 },
  { atSec: 4.5, type: "click", volume: 0.25 },
  { atSec: 7.8, type: "chime", volume: 0.28 },
];

const MODALITIES = [
  { label: "TEXT", sample: '"AI Engineer"', accent: EMB_C.cyan, delay: 0.8 },
  { label: "IMAGE", sample: "Pixels 224×224", accent: EMB_C.violet, delay: 1.6 },
  { label: "OTHER DATA", sample: "Audio / Code", accent: EMB_C.gold, delay: 2.4 },
] as const;

export const Scene02EmbeddingConcept: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene2");

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(3.3 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const vectorEnter = spring({
    frame: Math.max(0, frame - Math.round(5.1 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const semanticEnter = spring({
    frame: Math.max(0, frame - Math.round(7.8 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const beamFlow = (frame * 3.2) % 48;
  const isSemanticPhase = voiceSec >= 7.8;

  return (
    <SceneFrame
      sceneId="scene2"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-14, 0]}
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
          badge="DEFINITION · CORE MECHANISM"
          title="WHAT IS AN EMBEDDING?"
          subtitle="DATA -> NUMERICAL VECTOR -> SEMANTIC MEANING"
          accent={EMB_C.violet}
        />

        {/* Multi-Modal Inputs -> Embedding Prism -> Vector Output */}
        <HoloPanel3D
          accent={EMB_C.cyan}
          glow={!isSemanticPhase}
          style={{
            width: "100%",
            padding: "22px 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          {/* 3 Input Modality Cards */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 12,
            }}
          >
            {MODALITIES.map((m) => {
              const enter = spring({
                frame: Math.max(0, frame - Math.round(m.delay * fps)),
                fps,
                config: SPRING_SNAPPY,
              });
              return (
                <div
                  key={m.label}
                  style={{
                    padding: "16px 12px",
                    borderRadius: 18,
                    background: "rgba(3, 6, 20, 0.85)",
                    border: `1.5px solid ${m.accent}66`,
                    textAlign: "center",
                    opacity: interpolate(enter, [0, 1], [0, 1]),
                    transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: EMB_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: m.accent,
                      marginBottom: 6,
                    }}
                  >
                    {m.label}
                  </div>
                  <div
                    style={{
                      fontFamily: EMB_DISPLAY,
                      fontSize: 20,
                      fontWeight: 600,
                      color: EMB_C.text,
                    }}
                  >
                    {m.sample}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Animated converging SVG pipes */}
          <svg
            width="760"
            height="54"
            viewBox="0 0 760 54"
            style={{ overflow: "visible" }}
          >
            {[125, 380, 635].map((startX, idx) => (
              <path
                key={idx}
                d={`M ${startX} 0 C ${startX} 30, 380 24, 380 54`}
                fill="none"
                stroke={MODALITIES[idx].accent}
                strokeWidth="3"
                strokeDasharray="10 10"
                strokeDashoffset={-beamFlow}
                opacity={0.85}
              />
            ))}
          </svg>

          {/* Central Embedding Model Core */}
          <div
            style={{
              width: "100%",
              padding: "18px 24px",
              borderRadius: 20,
              background: `linear-gradient(135deg, ${EMB_C.violet}33 0%, ${EMB_C.cyan}24 100%)`,
              border: `2px solid ${EMB_C.violet}`,
              boxShadow: `0 0 36px ${EMB_C.violetGlow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: interpolate(coreEnter, [0, 1], [0, 1]),
              transform: `scale(${interpolate(coreEnter, [0, 1], [0.92, 1])})`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: EMB_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: EMB_C.violetBright,
                }}
              >
                NEURAL ENCODER
              </div>
              <div
                style={{
                  fontFamily: EMB_DISPLAY,
                  fontSize: 32,
                  fontWeight: 700,
                  color: EMB_C.text,
                }}
              >
                EMBEDDING MODEL
              </div>
            </div>
            <PillTag text="f(x) -> R^n" accent={EMB_C.cyan} />
          </div>

          {/* Downward Vector Output */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              opacity: interpolate(vectorEnter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(vectorEnter, [0, 1], [18, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: EMB_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: EMB_C.cyanBright,
              }}
            >
              NUMERICAL VECTOR OUTPUT
            </div>
            <VectorChip
              values={["0.41", "-0.88", "0.23", "0.76", "-0.14"]}
              accent={EMB_C.cyan}
              fontSize={22}
            />
          </div>
        </HoloPanel3D>

        {/* Semantic Relationship Constellation Card */}
        <HoloPanel3D
          accent={EMB_C.emerald}
          glow={isSemanticPhase}
          style={{
            width: "100%",
            padding: "22px 26px",
            opacity: interpolate(semanticEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(semanticEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: EMB_C.emeraldBright,
              }}
            >
              SEMANTIC RELATIONSHIP
            </span>
            <PillTag text="MEANING GEOMETRY" accent={EMB_C.emerald} />
          </div>

          <svg width="100%" height="175" viewBox="0 0 800 175">
            {/* Glowing semantic links */}
            <line
              x1="150"
              y1="95"
              x2="400"
              y2="52"
              stroke={EMB_C.emerald}
              strokeWidth="3"
              strokeDasharray="8 6"
              strokeDashoffset={-beamFlow * 0.7}
            />
            <line
              x1="400"
              y1="52"
              x2="650"
              y2="98"
              stroke={EMB_C.cyan}
              strokeWidth="3"
              strokeDasharray="8 6"
              strokeDashoffset={-beamFlow * 0.7}
            />
            <line
              x1="150"
              y1="95"
              x2="650"
              y2="98"
              stroke={EMB_C.violet}
              strokeWidth="2"
              opacity={0.55}
            />

            {[
              { x: 150, y: 95, label: "CODE", color: EMB_C.emerald },
              { x: 400, y: 52, label: "PYTHON", color: EMB_C.cyan },
              { x: 650, y: 98, label: "DEVELOPER", color: EMB_C.violet },
            ].map((node) => (
              <g key={node.label}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="34"
                  fill={`${node.color}24`}
                  stroke={node.color}
                  strokeWidth="2.5"
                />
                <circle cx={node.x} cy={node.y} r="7" fill={node.color} />
                <text
                  x={node.x}
                  y={node.y + 56}
                  textAnchor="middle"
                  fill={EMB_C.text}
                  fontFamily={EMB_MONO}
                  fontSize="17"
                  fontWeight="700"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

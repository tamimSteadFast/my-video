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
  { atSec: 4.2, type: "click", volume: 0.25 },
  { atSec: 10.6, type: "chime", volume: 0.34 },
];

const DOC_STACK = [
  { id: "DOC #0412", title: "Pricing & Enterprise SLA", score: 0.31, match: false },
  { id: "DOC #1849", title: "Refund Policy & Deadlines", score: 0.96, match: true },
  { id: "DOC #3092", title: "API Rate Limits v2", score: 0.44, match: false },
  { id: "DOC #5510", title: "Account Security Guide", score: 0.28, match: false },
];

export const Scene01ChatbotHook: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useVecVoice("scene1");

  const chatEnter = spring({
    frame: Math.max(0, frame - Math.round(0.3 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const docsEnter = spring({
    frame: Math.max(0, frame - Math.round(4.0 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const revealEnter = spring({
    frame: Math.max(0, frame - Math.round(10.5 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  const isScanning = voiceSec >= 3.8;
  const isDbRevealed = voiceSec >= 10.4;
  const scanLine = ((frame * 5) % 240) - 20;

  return (
    <SceneFrame
      sceneId="scene1"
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
          badge="LESSON 16 · AI ENGINEERING"
          title="HOW DOES AN AI CHATBOT FIND ANSWERS?"
          subtitle="SEARCHING 10,000+ DOCUMENTS IN MILLISECONDS"
          accent={isDbRevealed ? VDB_C.emeraldBright : VDB_C.cyanNeon}
        />

        {/* AI Chatbot Query Card */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(chatEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(chatEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.cyanNeon} padding="20px 24px">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <PillTag label="AI CHATBOT · LIVE QUERY" accent={VDB_C.cyanNeon} />
              <span
                style={{
                  fontFamily: VDB_MONO,
                  fontSize: 16,
                  color: VDB_C.textDim,
                }}
              >
                USER_PROMPT
              </span>
            </div>
            <div
              style={{
                padding: "14px 18px",
                borderRadius: 16,
                background: "rgba(3, 6, 20, 0.8)",
                border: `1px solid ${VDB_C.cyan}44`,
                fontFamily: VDB_DISPLAY,
                fontSize: 25,
                fontWeight: 600,
                color: VDB_C.text,
              }}
            >
              “How can I cancel my subscription & get a refund?”
            </div>
          </HoloCard3D>
        </div>

        <PipelineArrow
          accent={isDbRevealed ? VDB_C.emeraldBright : VDB_C.violetBright}
          progress={docsEnter}
        />

        {/* 10,000+ Documents Scanning Matrix */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(docsEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(docsEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <HoloCard3D
            accent={isDbRevealed ? VDB_C.emerald : VDB_C.violet}
            padding="20px 22px"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontFamily: VDB_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: VDB_C.violetBright,
                }}
              >
                KNOWLEDGE BASE · 12,480 DOCS
              </span>
              <PillTag
                label={isDbRevealed ? "MATCH LOCKED (14ms)" : "SCANNING..."}
                accent={isDbRevealed ? VDB_C.emeraldBright : VDB_C.amberBright}
              />
            </div>

            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 10 }}>
              {isScanning && !isDbRevealed ? (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: scanLine,
                    height: 3,
                    background: `linear-gradient(90deg, transparent, ${VDB_C.cyanNeon}, transparent)`,
                    boxShadow: `0 0 14px ${VDB_C.cyanNeon}`,
                    zIndex: 4,
                  }}
                />
              ) : null}

              {DOC_STACK.map((doc) => {
                const highlight = isDbRevealed && doc.match;
                return (
                  <div
                    key={doc.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "12px 16px",
                      borderRadius: 14,
                      background: highlight
                        ? "rgba(16, 185, 129, 0.16)"
                        : "rgba(3, 6, 20, 0.72)",
                      border: `1.5px solid ${
                        highlight ? VDB_C.emeraldBright : "rgba(139, 92, 246, 0.22)"
                      }`,
                      boxShadow: highlight ? `0 0 24px ${VDB_C.emeraldGlow}` : "none",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span
                        style={{
                          fontFamily: VDB_MONO,
                          fontSize: 15,
                          fontWeight: 700,
                          color: highlight ? VDB_C.emeraldBright : VDB_C.textDim,
                        }}
                      >
                        {doc.id}
                      </span>
                      <span
                        style={{
                          fontFamily: VDB_DISPLAY,
                          fontSize: 21,
                          fontWeight: highlight ? 700 : 500,
                          color: highlight ? VDB_C.text : VDB_C.textMuted,
                        }}
                      >
                        {doc.title}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: VDB_MONO,
                        fontSize: 17,
                        fontWeight: 700,
                        color: highlight ? VDB_C.emeraldBright : VDB_C.textDim,
                      }}
                    >
                      {doc.score.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </HoloCard3D>
        </div>

        {/* Hero Reveal Banner: VECTOR DATABASE */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(revealEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(revealEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <div
            style={{
              padding: "20px 26px",
              borderRadius: 22,
              background: `linear-gradient(135deg, rgba(139, 92, 246, 0.26) 0%, rgba(16, 185, 129, 0.22) 100%)`,
              border: `2px solid ${VDB_C.emeraldBright}`,
              boxShadow: `0 0 36px ${VDB_C.emeraldGlow}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              style={{
                fontFamily: VDB_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: VDB_C.emeraldBright,
              }}
            >
              THE SECRET ENGINE BEHIND IT
            </span>
            <span
              style={{
                fontFamily: VDB_DISPLAY,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: "-0.01em",
                color: VDB_C.text,
              }}
            >
              VECTOR DATABASE
            </span>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

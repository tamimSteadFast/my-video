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
  useAgentVoice,
} from "../components/AiAgentPrimitives3D";
import { AGT_C, AGT_DISPLAY, AGT_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 5.5, type: "click", volume: 0.22 },
  { atSec: 8.2, type: "pop", volume: 0.22 },
  { atSec: 10.8, type: "click", volume: 0.24 },
  { atSec: 15.0, type: "chime", volume: 0.36 },
];

const PRODUCTION_PILLARS = [
  { label: "Tool Calling", desc: "Reliable schemas & external actions", accent: AGT_C.amberBright, atSec: 5.4 },
  { label: "Memory Management", desc: "Context windows & persistent recall", accent: AGT_C.emeraldBright, atSec: 6.9 },
  { label: "Planning & Orchestration", desc: "Multi-step state graphs & control", accent: AGT_C.tealBright, atSec: 8.3 },
  { label: "Error Handling", desc: "Retries, fallbacks & loop limits", accent: AGT_C.indigoBright, atSec: 9.8 },
  { label: "Security & Guardrails", desc: "Permissions, sandboxing & validation", accent: AGT_C.roseBright, atSec: 11.4 },
] as const;

export const Scene07ProductionOutro: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useAgentVoice("scene7");

  const mythEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - Math.round(14.8 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  const isCtaActive = voiceSec >= 14.8;
  const pulse = 0.7 + 0.3 * Math.sin(frame * 0.16);

  return (
    <SceneFrame
      sceneId="scene7"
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
          padding: "6px 0",
        }}
      >
        <SceneTitleBlock
          badge="AI ENGINEER MINDSET · LESSON 17"
          title="BEYOND JUST AN API CALL"
          subtitle="PRODUCTION-READY AGENT ENGINEERING"
          accent={isCtaActive ? AGT_C.emeraldBright : AGT_C.indigoBright}
        />

        {/* Myth Buster Banner */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(mythEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(mythEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <HoloCard3D accent={AGT_C.rose} padding="16px 22px">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 21,
                  fontWeight: 700,
                  color: AGT_C.textMuted,
                  textDecoration: "line-through",
                  textDecorationColor: AGT_C.rose,
                  textDecorationThickness: 3,
                }}
              >
                LLM + API Key = AI Agent
              </span>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 10,
                  background: "rgba(244, 63, 94, 0.18)",
                  border: `1px solid ${AGT_C.rose}`,
                  fontFamily: AGT_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: AGT_C.roseBright,
                }}
              >
                NOT ENOUGH
              </span>
            </div>
          </HoloCard3D>
        </div>

        {/* 5 AI Engineer Production Pillars */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {PRODUCTION_PILLARS.map((pillar) => {
            const rowEnter = spring({
              frame: Math.max(0, frame - Math.round(pillar.atSec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const unlocked = voiceSec >= pillar.atSec;

            return (
              <div
                key={pillar.label}
                style={{
                  width: "100%",
                  opacity: unlocked ? interpolate(rowEnter, [0, 1], [0.25, 1]) : 0.3,
                  transform: `translateX(${unlocked ? interpolate(rowEnter, [0, 1], [22, 0]) : 0}px)`,
                }}
              >
                <HoloCard3D accent={pillar.accent} active={unlocked} padding="15px 20px">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          background: `${pillar.accent}22`,
                          border: `1.5px solid ${pillar.accent}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: AGT_MONO,
                          fontSize: 18,
                          fontWeight: 700,
                          color: pillar.accent,
                        }}
                      >
                        {unlocked ? "✓" : "•"}
                      </div>
                      <div>
                        <div
                          style={{
                            fontFamily: AGT_DISPLAY,
                            fontSize: 24,
                            fontWeight: 700,
                            color: AGT_C.text,
                          }}
                        >
                          {pillar.label}
                        </div>
                        <div
                          style={{
                            fontFamily: AGT_MONO,
                            fontSize: 15,
                            color: AGT_C.textMuted,
                            marginTop: 2,
                          }}
                        >
                          {pillar.desc}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: AGT_MONO,
                        fontSize: 14,
                        fontWeight: 700,
                        color: unlocked ? AGT_C.emeraldBright : AGT_C.textDim,
                      }}
                    >
                      {unlocked ? "VERIFIED" : "REQUIRED"}
                    </span>
                  </div>
                </HoloCard3D>
              </div>
            );
          })}
        </div>

        {/* Next Mission Outro Hero Card */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(ctaEnter, [0, 1], [0.15, 1]),
            transform: `scale(${interpolate(ctaEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              padding: "22px 24px",
              borderRadius: 22,
              background: `linear-gradient(135deg, ${AGT_C.tealDeep} 0%, ${AGT_C.indigoDeep} 100%)`,
              border: `2px solid ${AGT_C.tealBright}`,
              boxShadow: `0 0 ${Math.round(34 * pulse)}px ${AGT_C.tealGlow}`,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <PillTag label="NEXT MISSION" accent={AGT_C.amberBright} />
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: AGT_C.tealSoft,
                }}
              >
                AI ENGINEERING BANGLA
              </span>
            </div>
            <div
              style={{
                fontFamily: AGT_DISPLAY,
                fontSize: 33,
                fontWeight: 700,
                color: AGT_C.text,
                lineHeight: 1.15,
              }}
            >
              Build a Real-World AI Agent →
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

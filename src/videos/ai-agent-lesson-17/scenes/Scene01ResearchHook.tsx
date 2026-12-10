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
  useAgentVoice,
} from "../components/AiAgentPrimitives3D";
import { AGT_C, AGT_DISPLAY, AGT_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.5, type: "click", volume: 0.24 },
  { atSec: 8.6, type: "pop", volume: 0.26 },
  { atSec: 13.4, type: "chime", volume: 0.34 },
];

const WEB_SOURCES = [
  { name: "arXiv.org", tag: "12 Papers", color: AGT_C.tealBright, delaySec: 8.8 },
  { name: "TechDocs", tag: "API Benchmarks", color: AGT_C.indigoBright, delaySec: 9.6 },
  { name: "MarketNews", tag: "2026 Trends", color: AGT_C.amberBright, delaySec: 10.4 },
] as const;

export const Scene01ResearchHook: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useAgentVoice("scene1");

  const promptEnter = spring({
    frame: Math.max(0, frame - Math.round(0.25 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const passiveEnter = spring({
    frame: Math.max(0, frame - Math.round(4.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const agentEnter = spring({
    frame: Math.max(0, frame - Math.round(8.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const revealEnter = spring({
    frame: Math.max(0, frame - Math.round(13.3 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  const isAgentActive = voiceSec >= 8.4;
  const isRevealed = voiceSec >= 13.3;

  const reportPct = Math.round(
    interpolate(voiceSec, [8.6, 13.0], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const cursorOpacity = Math.sin(frame * 0.28) > 0 ? 1 : 0;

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
          padding: "6px 0",
        }}
      >
        <SceneTitleBlock
          badge="LESSON 17 · AI ENGINEERING"
          title="ADVICE VS. AUTONOMOUS ACTION"
          subtitle="CAN AI ACTUALLY DO THE RESEARCH FOR YOU?"
          accent={isRevealed ? AGT_C.emeraldBright : AGT_C.tealBright}
        />

        {/* User Prompt Card */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(promptEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(promptEnter, [0, 1], [22, 0])}px)`,
          }}
        >
          <HoloCard3D accent={AGT_C.tealBright} padding="18px 22px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <PillTag label="USER GOAL" accent={AGT_C.tealBright} />
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 15,
                  color: AGT_C.textDim,
                }}
              >
                PROMPT_IN
              </span>
            </div>
            <div
              style={{
                padding: "14px 18px",
                borderRadius: 14,
                background: "rgba(4, 7, 18, 0.85)",
                border: `1px solid ${AGT_C.teal}44`,
                fontFamily: AGT_DISPLAY,
                fontSize: 25,
                fontWeight: 600,
                color: AGT_C.text,
              }}
            >
              “Create a complete Research Report for me.”
              <span style={{ color: AGT_C.tealBright, opacity: cursorOpacity }}> ▍</span>
            </div>
          </HoloCard3D>
        </div>

        <PipelineArrow
          accent={isAgentActive ? AGT_C.tealBright : AGT_C.rose}
          progress={passiveEnter}
          height={32}
        />

        {/* Path A: Passive Advice (dims when Agent takes over) */}
        <div
          style={{
            width: "100%",
            opacity:
              interpolate(passiveEnter, [0, 1], [0, 1]) *
              (isAgentActive ? 0.45 : 1),
            transform: `scale(${isAgentActive ? 0.96 : 1})`,
          }}
        >
          <HoloCard3D accent={AGT_C.rose} padding="16px 22px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: AGT_C.roseBright,
                }}
              >
                OPTION A · PASSIVE AI ASSISTANT
              </span>
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 14,
                  color: AGT_C.roseBright,
                  padding: "3px 10px",
                  borderRadius: 8,
                  background: "rgba(244, 63, 94, 0.16)",
                }}
              >
                TEXT ONLY
              </span>
            </div>
            <div
              style={{
                fontFamily: AGT_MONO,
                fontSize: 18,
                color: AGT_C.textMuted,
                lineHeight: 1.5,
              }}
            >
              1. Search Google manually · 2. Read articles · 3. Write report yourself
            </div>
          </HoloCard3D>
        </div>

        {/* Path B: Autonomous AI Agent Execution */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(agentEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(agentEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <HoloCard3D
            accent={isRevealed ? AGT_C.emeraldBright : AGT_C.tealBright}
            active={isAgentActive}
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
              <PillTag
                label="OPTION B · AUTONOMOUS EXECUTION"
                accent={isRevealed ? AGT_C.emeraldBright : AGT_C.tealBright}
              />
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: AGT_C.emeraldBright,
                }}
              >
                {reportPct}%
              </span>
            </div>

            {/* 3 Web Sources being crawled */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 12,
                marginBottom: 14,
              }}
            >
              {WEB_SOURCES.map((src) => {
                const srcPop = spring({
                  frame: Math.max(0, frame - Math.round(src.delaySec * fps)),
                  fps,
                  config: SPRING_BOUNCY,
                });
                return (
                  <div
                    key={src.name}
                    style={{
                      padding: "12px 10px",
                      borderRadius: 14,
                      background: "rgba(4, 7, 18, 0.85)",
                      border: `1px solid ${src.color}66`,
                      textAlign: "center",
                      opacity: interpolate(srcPop, [0, 1], [0.2, 1]),
                      transform: `scale(${interpolate(srcPop, [0, 1], [0.88, 1])})`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: AGT_MONO,
                        fontSize: 17,
                        fontWeight: 700,
                        color: src.color,
                      }}
                    >
                      {src.name}
                    </div>
                    <div
                      style={{
                        fontFamily: AGT_MONO,
                        fontSize: 14,
                        color: AGT_C.textMuted,
                        marginTop: 4,
                      }}
                    >
                      {src.tag}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Progress bar & compiled output */}
            <div
              style={{
                width: "100%",
                height: 10,
                borderRadius: 999,
                background: "rgba(255,255,255,0.08)",
                overflow: "hidden",
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  width: `${reportPct}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${AGT_C.tealBright}, ${AGT_C.emeraldBright})`,
                  boxShadow: `0 0 14px ${AGT_C.tealGlow}`,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: AGT_MONO,
                fontSize: 17,
                color: AGT_C.text,
              }}
            >
              <span>📄 RESEARCH_REPORT_2026.PDF</span>
              <span style={{ color: AGT_C.emeraldBright, fontWeight: 700 }}>
                {reportPct >= 100 ? "✓ GENERATED" : "CRAWLING WEB..."}
              </span>
            </div>
          </HoloCard3D>
        </div>

        {/* Hero Reveal Banner */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(revealEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(revealEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <div
            style={{
              padding: "18px 24px",
              borderRadius: 20,
              background: `linear-gradient(135deg, ${AGT_C.tealDeep} 0%, ${AGT_C.indigoDeep} 100%)`,
              border: `2px solid ${AGT_C.tealBright}`,
              boxShadow: `0 0 36px ${AGT_C.tealGlow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 15,
                  color: AGT_C.tealSoft,
                  letterSpacing: "0.12em",
                }}
              >
                INTRODUCING
              </div>
              <div
                style={{
                  fontFamily: AGT_DISPLAY,
                  fontSize: 38,
                  fontWeight: 700,
                  color: AGT_C.text,
                }}
              >
                AI AGENT
              </div>
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 14,
                background: "rgba(4, 7, 18, 0.55)",
                border: `1px solid ${AGT_C.tealBright}88`,
                fontFamily: AGT_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: AGT_C.emeraldBright,
              }}
            >
              AUTONOMOUS MODE
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

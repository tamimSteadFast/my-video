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
  { atSec: 3.4, type: "pop", volume: 0.22 },
  { atSec: 6.2, type: "pop", volume: 0.22 },
  { atSec: 11.4, type: "click", volume: 0.26 },
  { atSec: 15.8, type: "chime", volume: 0.34 },
];

const USE_CASES = [
  {
    title: "Customer Support",
    sub: "Auto-resolve tickets & refunds",
    tag: "AUTOMATION",
    accent: AGT_C.tealBright,
    atSec: 3.3,
  },
  {
    title: "AI Coding Assistant",
    sub: "Edit, test & debug codebases",
    tag: "DEV TOOLS",
    accent: AGT_C.indigoBright,
    atSec: 5.2,
  },
  {
    title: "Research Automation",
    sub: "Crawl, verify & synthesize docs",
    tag: "KNOWLEDGE",
    accent: AGT_C.amberBright,
    atSec: 7.2,
  },
  {
    title: "Personal Assistant",
    sub: "Calendar, email & daily tasks",
    tag: "PRODUCTIVITY",
    accent: AGT_C.emeraldBright,
    atSec: 9.0,
  },
] as const;

const DEV_STACK = [
  { name: "React", role: "Frontend UI", accent: AGT_C.tealBright, atSec: 12.2 },
  { name: "FastAPI", role: "Agent API", accent: AGT_C.emeraldBright, atSec: 13.4 },
  { name: "LLM", role: "Reasoning Core", accent: AGT_C.indigoBright, atSec: 14.6 },
  { name: "LangGraph", role: "Stateful Graph", accent: AGT_C.amberBright, atSec: 15.7 },
] as const;

export const Scene06UseCasesStack: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useAgentVoice("scene6");

  const stackSectionEnter = spring({
    frame: Math.max(0, frame - Math.round(11.3 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const isStackPhase = voiceSec >= 11.3;

  return (
    <SceneFrame
      sceneId="scene6"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.99, 1.022]}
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
          badge="REAL-WORLD · SOFTWARE DEV"
          title="USE CASES & WEB DEV STACK"
          subtitle="FROM PRODUCTION APPS TO YOUR OWN AI AGENT"
          accent={isStackPhase ? AGT_C.amberBright : AGT_C.tealBright}
        />

        {/* 2x2 Real-World Use Cases Grid */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {USE_CASES.map((uc) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(uc.atSec * fps)),
              fps,
              config: SPRING_BOUNCY,
            });
            const unlocked = voiceSec >= uc.atSec;

            return (
              <div
                key={uc.title}
                style={{
                  opacity: unlocked ? interpolate(enter, [0, 1], [0.2, 1]) : 0.3,
                  transform: `scale(${unlocked ? interpolate(enter, [0, 1], [0.9, 1]) : 0.94})`,
                }}
              >
                <HoloCard3D
                  accent={uc.accent}
                  active={unlocked && !isStackPhase}
                  padding="20px 18px"
                  style={{ height: 220, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                >
                  <PillTag label={uc.tag} accent={uc.accent} />
                  <div>
                    <div
                      style={{
                        fontFamily: AGT_DISPLAY,
                        fontSize: 27,
                        fontWeight: 700,
                        color: AGT_C.text,
                        lineHeight: 1.18,
                      }}
                    >
                      {uc.title}
                    </div>
                    <div
                      style={{
                        fontFamily: AGT_MONO,
                        fontSize: 15,
                        color: AGT_C.textMuted,
                        marginTop: 8,
                      }}
                    >
                      {uc.sub}
                    </div>
                  </div>
                </HoloCard3D>
              </div>
            );
          })}
        </div>

        {/* Web Developer Stack Pipeline */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(stackSectionEnter, [0, 1], [0.2, 1]),
            transform: `translateY(${interpolate(stackSectionEnter, [0, 1], [26, 0])}px)`,
          }}
        >
          <HoloCard3D
            accent={AGT_C.amberBright}
            active={isStackPhase}
            padding="24px 22px"
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <PillTag label="WEB DEVELOPER AGENT STACK" accent={AGT_C.amberBright} />
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: AGT_C.tealBright,
                }}
              >
                BUILD YOUR OWN
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              }}
            >
              {DEV_STACK.map((tech, idx) => {
                const techEnter = spring({
                  frame: Math.max(0, frame - Math.round(tech.atSec * fps)),
                  fps,
                  config: SPRING_SNAPPY,
                });
                const active = voiceSec >= tech.atSec;

                return (
                  <div
                    key={tech.name}
                    style={{
                      padding: "16px 18px",
                      borderRadius: 16,
                      background: "rgba(4, 7, 18, 0.88)",
                      border: `1.5px solid ${active ? tech.accent : "rgba(148,163,184,0.22)"}`,
                      boxShadow: active ? `0 0 22px ${tech.accent}33` : "none",
                      opacity: active ? interpolate(techEnter, [0, 1], [0.25, 1]) : 0.4,
                      transform: `scale(${active ? interpolate(techEnter, [0, 1], [0.92, 1]) : 0.96})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: AGT_DISPLAY,
                          fontSize: 28,
                          fontWeight: 700,
                          color: active ? tech.accent : AGT_C.text,
                        }}
                      >
                        {tech.name}
                      </div>
                      <div
                        style={{
                          fontFamily: AGT_MONO,
                          fontSize: 15,
                          color: AGT_C.textMuted,
                          marginTop: 2,
                        }}
                      >
                        {tech.role}
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: AGT_MONO,
                        fontSize: 16,
                        fontWeight: 700,
                        color: tech.accent,
                      }}
                    >
                      0{idx + 1}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Connected Pipeline Summary Bar */}
            <div
              style={{
                marginTop: 18,
                padding: "12px 16px",
                borderRadius: 12,
                background: "rgba(20, 184, 166, 0.10)",
                border: `1px solid ${AGT_C.tealBright}44`,
                fontFamily: AGT_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: AGT_C.text,
                textAlign: "center",
                letterSpacing: "0.04em",
              }}
            >
              React ──▶ FastAPI ──▶ LLM ──▶ LangGraph
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

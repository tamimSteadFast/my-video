import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  PillTag,
  SPRING_BOUNCY,
  SPRING_CINEMATIC,
  SceneFrame,
  SceneTitleBlock,
  useAgentVoice,
} from "../components/AiAgentPrimitives3D";
import { AGT_C, AGT_DISPLAY, AGT_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.4, type: "pop", volume: 0.24 },
  { atSec: 7.7, type: "click", volume: 0.24 },
  { atSec: 11.0, type: "pop", volume: 0.24 },
  { atSec: 14.0, type: "chime", volume: 0.34 },
];

const COMPONENTS = [
  {
    id: "llm",
    title: "LLM",
    role: "REASONING BRAIN",
    desc: "Understands goals & drives logical decisions",
    metric: "THINKING · CoT",
    accent: AGT_C.indigoBright,
    atSec: 4.3,
    micro: ["PROMPT →", "REASON →", "DECIDE ✓"],
  },
  {
    id: "tools",
    title: "TOOLS",
    role: "EXTERNAL HANDS",
    desc: "Connects to APIs, Web Search & Databases",
    metric: "REST · SQL · WEB",
    accent: AGT_C.amberBright,
    atSec: 7.6,
    micro: ["GET /search", "SQL query()", "POST /mail"],
  },
  {
    id: "memory",
    title: "MEMORY",
    role: "STATE & CONTEXT",
    desc: "Retains short-term & long-term knowledge",
    metric: "SHORT + VECTOR",
    accent: AGT_C.emeraldBright,
    atSec: 10.9,
    micro: ["SESSION: 12k", "VECTOR DB: ON", "RECALL: 99%"],
  },
  {
    id: "planning",
    title: "PLANNING",
    role: "TASK DECOMPOSER",
    desc: "Breaks complex goals into small subtasks",
    metric: "DAG · SUBTASKS",
    accent: AGT_C.tealBright,
    atSec: 13.9,
    micro: ["[1] Research", "[2] Synthesize", "[3] Publish"],
  },
] as const;

export const Scene04CoreComponents: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useAgentVoice("scene4");

  const activeComp =
    voiceSec >= 13.9
      ? COMPONENTS[3]
      : voiceSec >= 10.9
        ? COMPONENTS[2]
        : voiceSec >= 7.6
          ? COMPONENTS[1]
          : voiceSec >= 4.3
            ? COMPONENTS[0]
            : null;
  const activeIdx = activeComp ? COMPONENTS.indexOf(activeComp) : -1;

  const busEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const activeAccent = activeComp ? activeComp.accent : AGT_C.tealBright;

  return (
    <SceneFrame
      sceneId="scene4"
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
          badge="ARCHITECTURE · 4 PILLARS"
          title="CORE AGENT COMPONENTS"
          subtitle="LLM · TOOLS · MEMORY · PLANNING"
          accent={activeAccent}
        />

        {/* Central Agent Architecture Bus Strip */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(busEnter, [0, 1], [0, 1]),
          }}
        >
          <div
            style={{
              padding: "14px 20px",
              borderRadius: 16,
              background: "rgba(9, 14, 34, 0.90)",
              border: `1.5px solid ${activeAccent}77`,
              boxShadow: `0 0 24px ${activeAccent}33`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: AGT_MONO,
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: AGT_C.text }}>
              AGENT ORCHESTRATION BUS
            </span>
            <span style={{ fontSize: 15, fontWeight: 700, color: activeAccent }}>
              {activeComp
                ? `ACTIVE: ${activeComp.title}`
                : "4 MODULES LINKED"}
            </span>
          </div>
        </div>

        {/* 2x2 Modular Component Blueprint Grid */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          {COMPONENTS.map((comp, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - Math.round((0.5 + idx * 0.25) * fps)),
              fps,
              config: SPRING_BOUNCY,
            });
            const isSpotlight = idx === activeIdx;
            const isExplained = voiceSec >= comp.atSec;

            return (
              <div
                key={comp.id}
                style={{
                  opacity: interpolate(pop, [0, 1], [0, 1]),
                  transform: `scale(${isSpotlight ? 1.035 : interpolate(pop, [0, 1], [0.9, 1])})`,
                }}
              >
                <HoloCard3D
                  accent={comp.accent}
                  active={isSpotlight}
                  padding="22px 20px"
                  style={{ height: 430, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 12,
                      }}
                    >
                      <PillTag label={comp.role} accent={comp.accent} />
                    </div>
                    <div
                      style={{
                        fontFamily: AGT_DISPLAY,
                        fontSize: 34,
                        fontWeight: 700,
                        color: AGT_C.text,
                        marginBottom: 8,
                      }}
                    >
                      {comp.title}
                    </div>
                    <div
                      style={{
                        fontFamily: AGT_MONO,
                        fontSize: 16,
                        lineHeight: 1.45,
                        color: AGT_C.textMuted,
                      }}
                    >
                      {comp.desc}
                    </div>
                  </div>

                  {/* Animated micro-telemetry stack inside each module */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                      marginTop: 14,
                    }}
                  >
                    {comp.micro.map((line, mIdx) => {
                      const barGlow = isSpotlight
                        ? 0.55 + 0.45 * Math.sin(frame * 0.18 - mIdx * 1.1)
                        : isExplained
                          ? 0.75
                          : 0.35;
                      return (
                        <div
                          key={line}
                          style={{
                            padding: "9px 12px",
                            borderRadius: 10,
                            background: "rgba(4, 7, 18, 0.85)",
                            border: `1px solid ${comp.accent}${isSpotlight ? "99" : "33"}`,
                            fontFamily: AGT_MONO,
                            fontSize: 15,
                            fontWeight: 600,
                            color: isSpotlight ? comp.accent : AGT_C.text,
                            opacity: barGlow,
                          }}
                        >
                          {line}
                        </div>
                      );
                    })}
                  </div>

                  <div
                    style={{
                      marginTop: 12,
                      paddingTop: 10,
                      borderTop: "1px solid rgba(148,163,184,0.16)",
                      fontFamily: AGT_MONO,
                      fontSize: 14,
                      fontWeight: 700,
                      color: comp.accent,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {comp.metric}
                  </div>
                </HoloCard3D>
              </div>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};

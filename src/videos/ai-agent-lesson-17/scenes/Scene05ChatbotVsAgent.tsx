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
  { atSec: 3.1, type: "click", volume: 0.22 },
  { atSec: 6.7, type: "pop", volume: 0.26 },
  { atSec: 9.2, type: "click", volume: 0.24 },
  { atSec: 11.4, type: "chime", volume: 0.34 },
];

const AGENT_ACTIONS = [
  {
    cmd: "POST /v1/orders/refund",
    status: "200 OK",
    label: "EXTERNAL API CALL",
    accent: AGT_C.amberBright,
    atSec: 7.0,
  },
  {
    cmd: "SELECT * FROM customer_history",
    status: "14 ROWS",
    label: "DATABASE QUERY",
    accent: AGT_C.tealBright,
    atSec: 9.1,
  },
  {
    cmd: "dispatch([email, invoice, slack])",
    status: "3/3 DONE",
    label: "MULTI-STEP EXECUTION",
    accent: AGT_C.emeraldBright,
    atSec: 11.3,
  },
] as const;

export const Scene05ChatbotVsAgent: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useAgentVoice("scene5");

  const botEnter = spring({
    frame: Math.max(0, frame - Math.round(2.8 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const agentEnter = spring({
    frame: Math.max(0, frame - Math.round(6.6 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  const isAgentFocus = voiceSec >= 6.6;

  return (
    <SceneFrame
      sceneId="scene5"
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
          badge="COMPARISON · KEY DIFFERENCE"
          title="CHATBOT VS. AI AGENT"
          subtitle="ANSWERING QUESTIONS VS. EXECUTING WORKFLOWS"
          accent={isAgentFocus ? AGT_C.tealBright : AGT_C.roseBright}
        />

        {/* Top Card: Standard Chatbot */}
        <div
          style={{
            width: "100%",
            opacity:
              interpolate(botEnter, [0, 1], [0, 1]) * (isAgentFocus ? 0.58 : 1),
            transform: `translateY(${interpolate(botEnter, [0, 1], [20, 0])}px) scale(${isAgentFocus ? 0.97 : 1})`,
          }}
        >
          <HoloCard3D accent={AGT_C.rose} padding="22px 24px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <PillTag label="STANDARD CHATBOT" accent={AGT_C.roseBright} />
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: AGT_C.roseBright,
                }}
              >
                SINGLE-TURN Q&A
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
                padding: "16px 18px",
                borderRadius: 16,
                background: "rgba(4, 7, 18, 0.82)",
                border: `1px solid ${AGT_C.rose}44`,
              }}
            >
              <div style={{ fontFamily: AGT_MONO, fontSize: 18, color: AGT_C.text }}>
                USER QUESTION
              </div>
              <div style={{ fontFamily: AGT_MONO, fontSize: 20, color: AGT_C.roseBright }}>
                ───▶
              </div>
              <div style={{ fontFamily: AGT_MONO, fontSize: 18, color: AGT_C.textMuted }}>
                TEXT REPLY ONLY
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 14,
                fontFamily: AGT_MONO,
                fontSize: 15,
                color: AGT_C.textDim,
              }}
            >
              <span>✕ No API Calls</span>
              <span>·</span>
              <span>✕ No DB Access</span>
              <span>·</span>
              <span>✕ No Multi-Action</span>
            </div>
          </HoloCard3D>
        </div>

        {/* VS Divider Badge */}
        <div
          style={{
            padding: "8px 26px",
            borderRadius: 999,
            background: "rgba(10, 16, 40, 0.95)",
            border: `1.5px solid ${AGT_C.tealBright}77`,
            fontFamily: AGT_DISPLAY,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: AGT_C.tealBright,
            boxShadow: `0 0 22px ${AGT_C.tealGlow}`,
          }}
        >
          VS
        </div>

        {/* Bottom Hero Card: AI Agent */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(agentEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(agentEnter, [0, 1], [28, 0])}px)`,
          }}
        >
          <HoloCard3D accent={AGT_C.tealBright} active={isAgentFocus} padding="24px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 18,
              }}
            >
              <PillTag label="AUTONOMOUS AI AGENT" accent={AGT_C.tealBright} />
              <span
                style={{
                  fontFamily: AGT_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: AGT_C.emeraldBright,
                }}
              >
                LIVE EXECUTION ENGINE
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {AGENT_ACTIONS.map((act) => {
                const rowEnter = spring({
                  frame: Math.max(0, frame - Math.round(act.atSec * fps)),
                  fps,
                  config: SPRING_SNAPPY,
                });
                const active = voiceSec >= act.atSec;

                return (
                  <div
                    key={act.label}
                    style={{
                      padding: "16px 18px",
                      borderRadius: 16,
                      background: "rgba(4, 7, 18, 0.88)",
                      border: `1.5px solid ${active ? act.accent : "rgba(148,163,184,0.2)"}`,
                      boxShadow: active ? `0 0 20px ${act.accent}28` : "none",
                      opacity: active ? interpolate(rowEnter, [0, 1], [0.2, 1]) : 0.35,
                      transform: `translateX(${active ? interpolate(rowEnter, [0, 1], [20, 0]) : 0}px)`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: AGT_MONO,
                          fontSize: 15,
                          fontWeight: 700,
                          color: act.accent,
                          letterSpacing: "0.08em",
                        }}
                      >
                        {act.label}
                      </span>
                      <span
                        style={{
                          fontFamily: AGT_MONO,
                          fontSize: 14,
                          fontWeight: 700,
                          color: AGT_C.emeraldBright,
                          padding: "3px 10px",
                          borderRadius: 8,
                          background: "rgba(16, 185, 129, 0.16)",
                        }}
                      >
                        {active ? `✓ ${act.status}` : "QUEUED"}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: AGT_MONO,
                        fontSize: 19,
                        fontWeight: 600,
                        color: AGT_C.text,
                      }}
                    >
                      {act.cmd}
                    </div>
                  </div>
                );
              })}
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

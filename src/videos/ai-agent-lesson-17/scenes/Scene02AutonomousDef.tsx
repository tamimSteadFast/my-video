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
  { atSec: 3.6, type: "click", volume: 0.24 },
  { atSec: 7.4, type: "pop", volume: 0.26 },
  { atSec: 10.6, type: "chime", volume: 0.34 },
];

const CAPABILITIES = [
  {
    step: "01",
    label: "COLLECT FROM ENVIRONMENT",
    detail: "Reads Web, APIs, Files, User Input & Live State",
    badge: "OBSERVE",
    color: AGT_C.tealBright,
    atSec: 3.5,
  },
  {
    step: "02",
    label: "ANALYZE & DECIDE",
    detail: "Evaluates context, weighs options & picks next step",
    badge: "DECIDE",
    color: AGT_C.indigoBright,
    atSec: 7.3,
  },
  {
    step: "03",
    label: "EXECUTE ACTIONS FOR GOAL",
    detail: "Triggers tools & workflows until target Goal is met",
    badge: "ACT → GOAL",
    color: AGT_C.amberBright,
    atSec: 10.5,
  },
] as const;

export const Scene02AutonomousDef: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useAgentVoice("scene2");

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(0.3 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const goalAchieved = voiceSec >= 11.4;
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.14);

  return (
    <SceneFrame
      sceneId="scene2"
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
          badge="DEFINITION · CORE CONCEPT"
          title="WHAT IS AN AI AGENT?"
          subtitle="AUTONOMOUS SOFTWARE SYSTEM"
          accent={AGT_C.tealBright}
        />

        {/* Central Autonomous Core Card */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(coreEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <HoloCard3D accent={AGT_C.tealBright} active padding="22px 24px">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <PillTag label="AUTONOMOUS ENGINE" accent={AGT_C.tealBright} />
                <div
                  style={{
                    fontFamily: AGT_DISPLAY,
                    fontSize: 32,
                    fontWeight: 700,
                    color: AGT_C.text,
                  }}
                >
                  Self-Directed Software
                </div>
                <div
                  style={{
                    fontFamily: AGT_MONO,
                    fontSize: 16,
                    color: AGT_C.textMuted,
                  }}
                >
                  ENVIRONMENT → DECISION → GOAL
                </div>
              </div>

              {/* Animated orbital core emblem */}
              <svg width={116} height={116} viewBox="0 0 116 116">
                <circle
                  cx={58}
                  cy={58}
                  r={48}
                  fill="none"
                  stroke={AGT_C.tealBright}
                  strokeWidth={2}
                  strokeDasharray="10 8"
                  transform={`rotate(${frame * 1.4} 58 58)`}
                />
                <circle
                  cx={58}
                  cy={58}
                  r={34}
                  fill="none"
                  stroke={AGT_C.indigoBright}
                  strokeWidth={2.5}
                  strokeDasharray="16 10"
                  transform={`rotate(${-frame * 2.1} 58 58)`}
                />
                <circle
                  cx={58}
                  cy={58}
                  r={18}
                  fill={AGT_C.tealBright}
                  opacity={0.25 * pulse}
                />
                <circle cx={58} cy={58} r={10} fill={AGT_C.tealBright} />
              </svg>
            </div>
          </HoloCard3D>
        </div>

        {/* 3 Sequential Autonomous Pillars */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {CAPABILITIES.map((cap, idx) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(cap.atSec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isActive =
              voiceSec >= cap.atSec &&
              (idx === CAPABILITIES.length - 1 ||
                voiceSec < CAPABILITIES[idx + 1].atSec);

            return (
              <React.Fragment key={cap.step}>
                {idx > 0 ? (
                  <PipelineArrow
                    accent={cap.color}
                    progress={enter}
                    height={26}
                  />
                ) : null}
                <div
                  style={{
                    width: "100%",
                    opacity: interpolate(enter, [0, 1], [0.15, 1]),
                    transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px) scale(${isActive ? 1.02 : 1})`,
                  }}
                >
                  <HoloCard3D accent={cap.color} active={isActive} padding="18px 22px">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 8,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            background: `${cap.color}22`,
                            border: `1.5px solid ${cap.color}`,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: AGT_MONO,
                            fontSize: 17,
                            fontWeight: 700,
                            color: cap.color,
                          }}
                        >
                          {cap.step}
                        </span>
                        <span
                          style={{
                            fontFamily: AGT_DISPLAY,
                            fontSize: 24,
                            fontWeight: 700,
                            color: AGT_C.text,
                          }}
                        >
                          {cap.label}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: AGT_MONO,
                          fontSize: 14,
                          fontWeight: 700,
                          color: cap.color,
                          padding: "4px 10px",
                          borderRadius: 8,
                          background: `${cap.color}18`,
                          border: `1px solid ${cap.color}55`,
                        }}
                      >
                        {cap.badge}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: AGT_MONO,
                        fontSize: 17,
                        color: AGT_C.textMuted,
                        paddingLeft: 48,
                      }}
                    >
                      {cap.detail}
                    </div>
                  </HoloCard3D>
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Target Goal Beacon */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(
              spring({
                frame: Math.max(0, frame - Math.round(11.3 * fps)),
                fps,
                config: SPRING_BOUNCY,
              }),
              [0, 1],
              [0.2, 1],
            ),
          }}
        >
          <div
            style={{
              padding: "16px 24px",
              borderRadius: 18,
              background: goalAchieved
                ? "rgba(16, 185, 129, 0.16)"
                : "rgba(10, 15, 36, 0.75)",
              border: `1.5px solid ${goalAchieved ? AGT_C.emeraldBright : AGT_C.borderSubtle}`,
              boxShadow: goalAchieved ? `0 0 28px ${AGT_C.emeraldGlow}` : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: AGT_MONO,
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 700, color: AGT_C.text }}>
              🎯 TARGET GOAL STATUS
            </span>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: goalAchieved ? AGT_C.emeraldBright : AGT_C.textDim,
              }}
            >
              {goalAchieved ? "ACHIEVED AUTONOMOUSLY ✓" : "PENDING..."}
            </span>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

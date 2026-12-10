import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  PillTag,
  SPRING_BOUNCY,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useAgentVoice,
} from "../components/AiAgentPrimitives3D";
import { AGT_C, AGT_DISPLAY, AGT_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 3.1, type: "click", volume: 0.24 },
  { atSec: 7.0, type: "pop", volume: 0.24 },
  { atSec: 10.4, type: "click", volume: 0.26 },
  { atSec: 14.1, type: "chime", volume: 0.34 },
];

const LOOP_STEPS = [
  {
    num: "01",
    title: "PERCEPTION",
    desc: "Collects info from environment & inputs",
    tag: "INPUT STREAM",
    color: AGT_C.tealBright,
    atSec: 3.0,
    angleDeg: -90,
  },
  {
    num: "02",
    title: "REASONING",
    desc: "Analyzes context & makes a decision",
    tag: "LLM THINKING",
    color: AGT_C.indigoBright,
    atSec: 6.9,
    angleDeg: 0,
  },
  {
    num: "03",
    title: "ACTION",
    desc: "Calls Tools & External APIs",
    tag: "EXECUTE API",
    color: AGT_C.amberBright,
    atSec: 10.3,
    angleDeg: 90,
  },
  {
    num: "04",
    title: "FEEDBACK",
    desc: "Observes result & iterates next cycle",
    tag: "OBSERVE LOOP",
    color: AGT_C.emeraldBright,
    atSec: 14.0,
    angleDeg: 180,
  },
] as const;

export const Scene03AgentLoop: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useAgentVoice("scene3");

  const activeStep =
    voiceSec >= 14.0
      ? LOOP_STEPS[3]
      : voiceSec >= 10.3
        ? LOOP_STEPS[2]
        : voiceSec >= 6.9
          ? LOOP_STEPS[1]
          : voiceSec >= 3.0
            ? LOOP_STEPS[0]
            : null;
  const activeIdx = activeStep ? LOOP_STEPS.indexOf(activeStep) : -1;

  // Travelling orbital comet around the 4-step ring
  const cometAngleDeg = (frame * 2.4 - 90) % 360;
  const cometRad = (cometAngleDeg * Math.PI) / 180;
  const cx = 220;
  const cy = 220;
  const radius = 152;
  const cometX = cx + Math.cos(cometRad) * radius;
  const cometY = cy + Math.sin(cometRad) * radius;

  const activeAccent = activeStep ? activeStep.color : AGT_C.tealBright;

  return (
    <SceneFrame
      sceneId="scene3"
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
          badge="HOW IT WORKS · WORKFLOW"
          title="THE 4-STEP AGENTIC LOOP"
          subtitle="PERCEPTION → REASONING → ACTION → FEEDBACK"
          accent={activeAccent}
        />

        {/* Orbital SVG Closed Loop Visualizer */}
        <div
          style={{
            position: "relative",
            width: 440,
            height: 440,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width={440} height={440} viewBox="0 0 440 440">
            {/* Outer subtle halo */}
            <circle
              cx={cx}
              cy={cy}
              r={radius + 26}
              fill="none"
              stroke={activeAccent}
              strokeOpacity={0.18}
              strokeWidth={1.5}
              strokeDasharray="6 10"
            />
            {/* Main track circle */}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="rgba(148, 163, 184, 0.25)"
              strokeWidth={6}
            />
            {/* Active sweeping arc */}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={activeAccent}
              strokeWidth={6}
              strokeDasharray="240 720"
              strokeLinecap="round"
              transform={`rotate(${cometAngleDeg - 45} ${cx} ${cy})`}
              opacity={0.85}
            />

            {/* Travelling comet dot */}
            <circle cx={cometX} cy={cometY} r={13} fill={activeAccent} opacity={0.28} />
            <circle cx={cometX} cy={cometY} r={6} fill="#FFFFFF" />

            {/* 4 Orbital Nodes */}
            {LOOP_STEPS.map((step, idx) => {
              const rad = (step.angleDeg * Math.PI) / 180;
              const nx = cx + Math.cos(rad) * radius;
              const ny = cy + Math.sin(rad) * radius;
              const unlocked = voiceSec >= step.atSec;
              const isCurrent = idx === activeIdx;
              const pop = spring({
                frame: Math.max(0, frame - Math.round(step.atSec * fps)),
                fps,
                config: SPRING_BOUNCY,
              });
              const r = isCurrent ? 38 : unlocked ? 32 : 24;

              return (
                <g key={step.num}>
                  {isCurrent ? (
                    <circle
                      cx={nx}
                      cy={ny}
                      r={r + 12}
                      fill={step.color}
                      opacity={0.22}
                    />
                  ) : null}
                  <circle
                    cx={nx}
                    cy={ny}
                    r={r * interpolate(pop, [0, 1], [0.85, 1])}
                    fill="#080D22"
                    stroke={unlocked ? step.color : "rgba(148,163,184,0.35)"}
                    strokeWidth={isCurrent ? 4 : 2.5}
                  />
                  <text
                    x={nx}
                    y={ny + 7}
                    textAnchor="middle"
                    fill={unlocked ? step.color : AGT_C.textDim}
                    fontFamily={AGT_MONO}
                    fontSize={isCurrent ? 22 : 18}
                    fontWeight={700}
                  >
                    {step.num}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Center HUD Hub */}
          <div
            style={{
              position: "absolute",
              width: 176,
              height: 176,
              borderRadius: "50%",
              background: "rgba(7, 11, 28, 0.94)",
              border: `2px solid ${activeAccent}88`,
              boxShadow: `0 0 32px ${activeAccent}33`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: 12,
            }}
          >
            <div
              style={{
                fontFamily: AGT_MONO,
                fontSize: 13,
                color: activeAccent,
                letterSpacing: "0.1em",
                fontWeight: 700,
              }}
            >
              {activeStep ? `STEP ${activeStep.num}` : "LOOP READY"}
            </div>
            <div
              style={{
                fontFamily: AGT_DISPLAY,
                fontSize: 23,
                fontWeight: 700,
                color: AGT_C.text,
                marginTop: 4,
              }}
            >
              {activeStep ? activeStep.title : "AGENT CORE"}
            </div>
          </div>
        </div>

        {/* 4 Step Cards Deck */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {LOOP_STEPS.map((step, idx) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(step.atSec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isCurrent = idx === activeIdx;
            const unlocked = voiceSec >= step.atSec;

            return (
              <div
                key={step.num}
                style={{
                  width: "100%",
                  opacity: unlocked ? interpolate(enter, [0, 1], [0.25, 1]) : 0.32,
                  transform: `translateX(${unlocked ? interpolate(enter, [0, 1], [18, 0]) : 0}px) scale(${isCurrent ? 1.02 : 1})`,
                }}
              >
                <HoloCard3D accent={step.color} active={isCurrent} padding="14px 20px">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span
                        style={{
                          fontFamily: AGT_MONO,
                          fontSize: 20,
                          fontWeight: 700,
                          color: step.color,
                        }}
                      >
                        {step.num}
                      </span>
                      <div>
                        <div
                          style={{
                            fontFamily: AGT_DISPLAY,
                            fontSize: 23,
                            fontWeight: 700,
                            color: AGT_C.text,
                          }}
                        >
                          {step.title}
                        </div>
                        <div
                          style={{
                            fontFamily: AGT_MONO,
                            fontSize: 15,
                            color: AGT_C.textMuted,
                            marginTop: 2,
                          }}
                        >
                          {step.desc}
                        </div>
                      </div>
                    </div>
                    <PillTag label={step.tag} accent={step.color} />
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

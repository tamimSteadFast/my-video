import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  ZS28_BANGLA,
  ZS28_DISPLAY,
  ZS28_MONO,
  sceneDur,
} from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  BOUNCY,
  Card,
  FlowConnector,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

const SKIPPED_EXAMPLES = [
  { id: "EX #1", delay: 286 },
  { id: "EX #2", delay: 300 },
  { id: "EX #3", delay: 314 },
];

export const S02ZeroShotDefinition: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(2);

  // Beats aligned to WAV pauses (13.690s = 410 frames):
  // 0.00-3.46s (f 0-104): Zero-Shot Prompting is a Prompt Engineering Technique
  // 3.46-9.60s (f 104-288): Large Language Model (LLM) given a specific Task
  // 9.60-11.93s (f 288-358): No prior Examples given
  // 11.93-13.69s (f 358-410): Only ONE Instruction is given
  const llmSpring = springAt(frame, fps, 108, SNAPPY);
  const noExCardSpring = springAt(frame, fps, 272, SNAPPY);
  const instrSpring = springAt(frame, fps, 348, BOUNCY);

  const ringRot = frame * 1.1;
  const instrGlow = frame >= 348 ? 0.55 + Math.sin(frame / 6) * 0.45 : 0;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={108} enabled={sfx} />
      <Sfx name="click" at={286} enabled={sfx} />
      <Sfx name="click" at={300} enabled={sfx} />
      <Sfx name="click" at={314} enabled={sfx} />
      <Sfx name="chime" at={348} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Badge color={C.cyan} delay={2}>
          PROMPT ENGINEERING TECHNIQUE
        </Badge>

        <Title size={50} delay={6}>
          Anatomy of{" "}
          <span style={{ color: C.cyan }}>Zero-Shot Prompting</span>
        </Title>

        {/* Top Row: Skipped Examples (0) vs Single Instruction (1) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          {/* Left: 0 Examples */}
          <Card
            accent={C.red}
            delay={268}
            style={{
              padding: "18px 18px",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              background: "rgba(251, 113, 133, 0.08)",
              borderColor: `${C.red}66`,
              opacity: noExCardSpring,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: C.red,
                }}
              >
                EXAMPLES
              </span>
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  padding: "3px 9px",
                  borderRadius: 999,
                  background: `${C.red}28`,
                  color: C.red,
                }}
              >
                NONE ✕
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {SKIPPED_EXAMPLES.map((ex) => {
                const s = springAt(frame, fps, ex.delay, SNAPPY);
                return (
                  <div
                    key={ex.id}
                    style={{
                      padding: "8px 12px",
                      borderRadius: 12,
                      border: `1.5px dashed ${C.red}55`,
                      background: "rgba(6,10,24,0.55)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      opacity: s * 0.72,
                      transform: `translateX(${(1 - s) * -18}px)`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: ZS28_MONO,
                        fontSize: 16,
                        color: C.muted,
                        textDecoration: "line-through",
                      }}
                    >
                      {ex.id}
                    </span>
                    <span
                      style={{
                        fontFamily: ZS28_MONO,
                        fontSize: 15,
                        color: C.red,
                        fontWeight: 700,
                      }}
                    >
                      SKIPPED
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Right: Instruction Only */}
          <div
            style={{
              padding: "18px 18px",
              borderRadius: 24,
              background: "rgba(34, 211, 238, 0.14)",
              border: `2px solid rgba(34, 211, 238, ${0.5 + instrGlow * 0.5})`,
              boxShadow: `0 0 36px rgba(34, 211, 238, 0.25)`,
              opacity: instrSpring,
              transform: `translateY(${(1 - instrSpring) * 24}px) scale(${
                0.93 + instrSpring * 0.07
              })`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: C.cyan,
                }}
              >
                INSTRUCTION
              </span>
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  padding: "3px 9px",
                  borderRadius: 999,
                  background: `${C.green}26`,
                  color: C.green,
                }}
              >
                ONLY 1 ✓
              </span>
            </div>

            <div
              style={{
                padding: "14px 14px",
                borderRadius: 16,
                background: "rgba(6, 10, 24, 0.78)",
                border: `1px solid ${C.cyan}66`,
                fontFamily: ZS28_MONO,
                fontSize: 18,
                color: C.text,
                lineHeight: 1.4,
              }}
            >
              <span style={{ color: C.cyan }}>&gt;_</span> Clear task command
              directly to the model.
            </div>

            <div
              style={{
                fontFamily: ZS28_BANGLA,
                fontSize: 20,
                fontWeight: 700,
                color: C.cyan,
              }}
            >
              শুধু একটি Instruction!
            </div>
          </div>
        </div>

        {/* Signal Conduit into LLM Core */}
        <FlowConnector
          height={44}
          color={frame >= 348 ? C.cyan : C.violet}
          fromFrame={135}
          label="DIRECT INSTRUCTION → LLM"
        />

        {/* Central Animated LLM Core Card */}
        <Card
          accent={C.violet}
          delay={104}
          style={{
            padding: "24px 26px",
            opacity: llmSpring,
            display: "flex",
            alignItems: "center",
            gap: 24,
            background:
              "linear-gradient(135deg, rgba(13,21,46,0.95), rgba(30,22,68,0.88))",
          }}
        >
          {/* Orbiting SVG Neural Core */}
          <svg
            width={142}
            height={142}
            viewBox="0 0 142 142"
            style={{ flexShrink: 0 }}
          >
            <g transform={`rotate(${ringRot} 71 71)`}>
              <circle
                cx={71}
                cy={71}
                r={60}
                fill="none"
                stroke={C.cyan}
                strokeWidth={2.5}
                strokeDasharray="16 10"
                opacity={0.75}
              />
              <circle cx={71} cy={11} r={5.5} fill={C.cyan} />
              <circle cx={71} cy={131} r={5.5} fill={C.amber} />
            </g>
            <g transform={`rotate(${-ringRot * 0.7} 71 71)`}>
              <circle
                cx={71}
                cy={71}
                r={44}
                fill="none"
                stroke={C.violet}
                strokeWidth={2}
                strokeDasharray="8 8"
                opacity={0.8}
              />
            </g>
            <circle
              cx={71}
              cy={71}
              r={30}
              fill={`${C.violet}33`}
              stroke={C.violet}
              strokeWidth={2.5}
            />
            <text
              x={71}
              y={78}
              textAnchor="middle"
              fill={C.text}
              fontFamily={ZS28_MONO}
              fontWeight="700"
              fontSize="20"
            >
              LLM
            </text>
          </svg>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: C.violet,
                letterSpacing: 1.8,
              }}
            >
              LARGE LANGUAGE MODEL
            </span>
            <span
              style={{
                fontFamily: ZS28_DISPLAY,
                fontWeight: 800,
                fontSize: 30,
                color: C.text,
                lineHeight: 1.18,
              }}
            >
              Executes Specific Task Immediately
            </span>
            <span
              style={{
                fontFamily: ZS28_BANGLA,
                fontWeight: 600,
                fontSize: 22,
                color: C.muted,
                opacity: interpolate(frame, [140, 165], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              কোনো Example ছাড়াই নির্দিষ্ট Task সম্পন্ন করে
            </span>
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

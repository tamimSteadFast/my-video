import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP26_BANGLA, CP26_DISPLAY, CP26_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Badge, Card, SceneShell, SNAPPY, springAt, Title } from "../ui";

const DRIFT_LINES = [
  { text: "✓ Answered the main question...", offTopic: false, delay: 42 },
  { text: "⚠ Also here's a 500-word history lesson...", offTopic: true, delay: 78 },
  { text: "⚠ Random unrelated advice & extra guesses...", offTopic: true, delay: 118 },
  { text: "⚠ Hallucinated policy details...", offTopic: true, delay: 158 },
];

export const S01UnconstrainedVsConstrained: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(1);

  // At ~9.0s (frame 270), "Constraining Prompts" locks the boundaries
  const lockSpring = springAt(frame, fps, 270, SNAPPY);
  const pulse = 0.65 + Math.sin(frame / 7) * 0.35;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={78} enabled={sfx} />
      <Sfx name="chime" at={270} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <Badge color={lockSpring > 0.5 ? C.cyan : C.red} delay={2}>
          {lockSpring > 0.5 ? "PROMPT ENGINEERING" : "THE PROBLEM"}
        </Badge>

        <Title size={58} delay={6}>
          Why Does AI Go{" "}
          <span style={{ color: lockSpring > 0.5 ? C.cyan : C.red }}>
            {lockSpring > 0.5 ? "Back on Track?" : "Out of Bounds?"}
          </span>
        </Title>

        {/* Simulated Chat Interface */}
        <Card
          accent={lockSpring > 0.5 ? C.cyan : C.red}
          delay={16}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            padding: "22px 24px",
            borderColor:
              lockSpring > 0.5
                ? `rgba(34,211,238,0.65)`
                : `rgba(251,113,133,${0.35 + pulse * 0.35})`,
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
                fontFamily: CP26_MONO,
                fontSize: 19,
                color: C.muted,
                fontWeight: 700,
              }}
            >
              USER PROMPT (GENERIC)
            </span>
            <span
              style={{
                fontFamily: CP26_MONO,
                fontSize: 18,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background:
                  lockSpring > 0.5 ? `${C.green}22` : `${C.red}22`,
                color: lockSpring > 0.5 ? C.green : C.red,
              }}
            >
              {lockSpring > 0.5 ? "CONSTRAINED ✓" : "UNCONSTRAINED ⚠"}
            </span>
          </div>

          <div
            style={{
              padding: "14px 18px",
              borderRadius: 14,
              background: "rgba(255,255,255,0.06)",
              fontFamily: CP26_MONO,
              fontSize: 23,
              color: C.text,
            }}
          >
            &quot;Explain our refund policy.&quot;
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {DRIFT_LINES.map((line, idx) => {
              const s = springAt(frame, fps, line.delay, SNAPPY);
              const dimOut = line.offTopic
                ? interpolate(lockSpring, [0, 1], [1, 0.18])
                : 1;
              return (
                <div
                  key={idx}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 12,
                    background: line.offTopic
                      ? "rgba(251,113,133,0.12)"
                      : "rgba(52,211,153,0.14)",
                    border: `1px solid ${
                      line.offTopic
                        ? "rgba(251,113,133,0.4)"
                        : "rgba(52,211,153,0.45)"
                    }`,
                    fontFamily: CP26_MONO,
                    fontSize: 20,
                    color: line.offTopic ? C.red : C.green,
                    opacity: s * dimOut,
                    textDecoration:
                      line.offTopic && lockSpring > 0.5
                        ? "line-through"
                        : "none",
                    transform: `translateX(${(1 - s) * 24}px)`,
                  }}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Hero Solution Reveal */}
        <div
          style={{
            marginTop: 8,
            padding: "26px 28px",
            borderRadius: 26,
            background:
              "linear-gradient(135deg, rgba(34,211,238,0.18), rgba(167,139,250,0.16))",
            border: `2px solid ${C.cyan}`,
            boxShadow: `0 0 42px rgba(34,211,238,0.28)`,
            opacity: lockSpring,
            transform: `translateY(${(1 - lockSpring) * 32}px) scale(${
              0.92 + lockSpring * 0.08
            })`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: CP26_MONO,
              fontSize: 19,
              letterSpacing: 2.2,
              color: C.amber,
              fontWeight: 700,
            }}
          >
            THE SOLUTION
          </span>
          <div
            style={{
              fontFamily: CP26_DISPLAY,
              fontWeight: 800,
              fontSize: 48,
              color: C.text,
              letterSpacing: -0.8,
            }}
          >
            Constraining Prompts
          </div>
          <div
            style={{
              fontFamily: CP26_BANGLA,
              fontSize: 26,
              color: C.cyan,
              fontWeight: 600,
            }}
          >
            AI-এর উত্তরকে সঠিক সীমার মধ্যে রাখার কৌশল
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

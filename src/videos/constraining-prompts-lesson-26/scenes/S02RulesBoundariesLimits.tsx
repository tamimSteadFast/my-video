import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP26_BANGLA, CP26_DISPLAY, CP26_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Badge, Card, SceneShell, SNAPPY, springAt, Title } from "../ui";

const PILLARS = [
  { label: "Rules", bn: "নির্দিষ্ট নিয়ম", color: C.cyan, delay: 95 },
  { label: "Boundaries", bn: "স্পষ্ট সীমারেখা", color: C.violet, delay: 135 },
  { label: "Limitations", bn: "সীমাবদ্ধতা", color: C.amber, delay: 175 },
];

export const S02RulesBoundariesLimits: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(2);

  const matrixSpring = springAt(frame, fps, 245, SNAPPY);
  const orbitAngle = (frame * 1.4) % 360;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={95} enabled={sfx} />
      <Sfx name="pop" at={135} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="chime" at={245} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <Badge color={C.violet} delay={2}>
          CORE DEFINITION
        </Badge>

        <Title size={54} delay={6}>
          Setting Clear <span style={{ color: C.cyan }}>Guardrails</span> for
          LLMs
        </Title>

        {/* Central LLM + 3 Pillars */}
        <Card
          accent={C.cyan}
          delay={20}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            padding: "26px 22px",
          }}
        >
          {/* Animated LLM Core Ring */}
          <div
            style={{
              position: "relative",
              width: 164,
              height: 164,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: `3px dashed ${C.cyan}88`,
                transform: `rotate(${orbitAngle}deg)`,
              }}
            />
            <div
              style={{
                width: 124,
                height: 124,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(34,211,238,0.28), rgba(13,21,46,0.95))",
                border: `2px solid ${C.cyan}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 30px ${C.cyan}44`,
              }}
            >
              <span
                style={{
                  fontFamily: CP26_DISPLAY,
                  fontWeight: 800,
                  fontSize: 32,
                  color: C.text,
                }}
              >
                LLM
              </span>
              <span
                style={{
                  fontFamily: CP26_MONO,
                  fontSize: 14,
                  color: C.cyan,
                  letterSpacing: 1.5,
                }}
              >
                CONSTRAINED
              </span>
            </div>
          </div>

          {/* 3 Pillar Pills */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 14,
              width: "100%",
            }}
          >
            {PILLARS.map((p) => {
              const s = springAt(frame, fps, p.delay, SNAPPY);
              return (
                <div
                  key={p.label}
                  style={{
                    padding: "16px 12px",
                    borderRadius: 18,
                    background: `${p.color}18`,
                    border: `1.5px solid ${p.color}77`,
                    textAlign: "center",
                    opacity: s,
                    transform: `translateY(${(1 - s) * 20}px) scale(${
                      0.92 + s * 0.08
                    })`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: CP26_DISPLAY,
                      fontWeight: 800,
                      fontSize: 25,
                      color: p.color,
                    }}
                  >
                    {p.label}
                  </div>
                  <div
                    style={{
                      fontFamily: CP26_BANGLA,
                      fontSize: 20,
                      color: C.text,
                      marginTop: 4,
                    }}
                  >
                    {p.bn}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* CAN DO vs CANNOT DO Matrix */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            opacity: matrixSpring,
            transform: `translateY(${(1 - matrixSpring) * 26}px)`,
          }}
        >
          <div
            style={{
              padding: "20px 20px",
              borderRadius: 22,
              background: "rgba(52,211,153,0.12)",
              border: `1.5px solid ${C.green}66`,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                fontFamily: CP26_MONO,
                fontWeight: 700,
                fontSize: 20,
                color: C.green,
              }}
            >
              ✓ CAN DO
            </div>
            <div
              style={{
                fontFamily: CP26_BANGLA,
                fontSize: 24,
                color: C.text,
                fontWeight: 600,
              }}
            >
              AI কী করতে পারবে
            </div>
            <div
              style={{
                fontFamily: CP26_MONO,
                fontSize: 18,
                color: C.muted,
              }}
            >
              • Verified tasks
              <br />• Defined format
            </div>
          </div>

          <div
            style={{
              padding: "20px 20px",
              borderRadius: 22,
              background: "rgba(251,113,133,0.12)",
              border: `1.5px solid ${C.red}66`,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                fontFamily: CP26_MONO,
                fontWeight: 700,
                fontSize: 20,
                color: C.red,
              }}
            >
              ✕ CANNOT DO
            </div>
            <div
              style={{
                fontFamily: CP26_BANGLA,
                fontSize: 24,
                color: C.text,
                fontWeight: 600,
              }}
            >
              AI কী করতে পারবে না
            </div>
            <div
              style={{
                fontFamily: CP26_MONO,
                fontSize: 18,
                color: C.muted,
              }}
            >
              • Off-topic replies
              <br />• Unsafe guesses
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

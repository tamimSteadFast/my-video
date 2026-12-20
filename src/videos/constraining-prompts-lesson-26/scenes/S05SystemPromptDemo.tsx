import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP26_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Badge, Card, SceneShell, SNAPPY, springAt, Title } from "../ui";

const RULES = [
  {
    code: '1. "Always respond in Bangla"',
    tag: "LANGUAGE",
    color: C.cyan,
    delay: 80,
  },
  {
    code: '2. "Keep responses under 100 words"',
    tag: "LENGTH",
    color: C.amber,
    delay: 165,
  },
  {
    code: '3. "Return valid JSON only"',
    tag: "FORMAT",
    color: C.green,
    delay: 245,
  },
];

export const S05SystemPromptDemo: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(5);

  const jsonSpring = springAt(frame, fps, 325, SNAPPY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={80} enabled={sfx} />
      <Sfx name="click" at={165} enabled={sfx} />
      <Sfx name="click" at={245} enabled={sfx} />
      <Sfx name="chime" at={325} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Badge color={C.cyan} delay={2}>
          SYSTEM PROMPT EXAMPLE
        </Badge>

        <Title size={50} delay={6}>
          Writing <span style={{ color: C.amber }}>Explicit</span> Constraints
        </Title>

        {/* Code Editor Mockup */}
        <Card
          accent={C.cyan}
          delay={16}
          style={{
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            background: "rgba(7, 12, 28, 0.94)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              paddingBottom: 12,
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: C.red,
                }}
              />
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: C.amber,
                }}
              />
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: C.green,
                }}
              />
            </div>
            <span
              style={{
                fontFamily: CP26_MONO,
                fontSize: 18,
                color: C.muted,
                fontWeight: 700,
              }}
            >
              system_prompt.txt
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {RULES.map((r) => {
              const s = springAt(frame, fps, r.delay, SNAPPY);
              return (
                <div
                  key={r.tag}
                  style={{
                    padding: "14px 16px",
                    borderRadius: 14,
                    background: `${r.color}16`,
                    border: `1.5px solid ${r.color}66`,
                    opacity: s,
                    transform: `translateX(${(1 - s) * 24}px)`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: CP26_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: r.color,
                      letterSpacing: 1.5,
                    }}
                  >
                    {r.tag} CONSTRAINT
                  </span>
                  <span
                    style={{
                      fontFamily: CP26_MONO,
                      fontSize: 22,
                      color: C.text,
                      fontWeight: 700,
                    }}
                  >
                    {r.code}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Live Validated JSON Output */}
        <div
          style={{
            padding: "20px 22px",
            borderRadius: 22,
            background: "rgba(52,211,153,0.10)",
            border: `1.5px solid ${C.green}77`,
            opacity: jsonSpring,
            transform: `translateY(${(1 - jsonSpring) * 24}px)`,
            display: "flex",
            flexDirection: "column",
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
                fontFamily: CP26_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: C.green,
              }}
            >
              LIVE AI OUTPUT
            </span>
            <div style={{ display: "flex", gap: 8 }}>
              {["Lang: BN", "42/100 Words", "JSON ✓"].map((pill) => (
                <span
                  key={pill}
                  style={{
                    fontFamily: CP26_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: `${C.green}24`,
                    color: C.green,
                  }}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <pre
            style={{
              margin: 0,
              fontFamily: CP26_MONO,
              fontSize: 20,
              lineHeight: 1.45,
              color: C.text,
              whiteSpace: "pre-wrap",
            }}
          >
            {`{
  "language": "bn",
  "status": "ok",
  "reply": "আপনার অর্ডারটি কনফার্ম হয়েছে।"
}`}
          </pre>
        </div>
      </div>
    </SceneShell>
  );
};

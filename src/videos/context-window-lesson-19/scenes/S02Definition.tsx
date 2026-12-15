import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, CW_DISPLAY, CW_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title, WindowFrame, useSpring } from "../ui";

const TOKENS = [
  { t: "Hello", c: C.cyan },
  { t: "AI", c: C.amber },
  { t: "explain", c: C.cyan },
  { t: "what", c: C.violet },
  { t: "is", c: C.cyan },
  { t: "context", c: C.green },
  { t: "window", c: C.amber },
  { t: "in", c: C.cyan },
];

const OVERFLOW = ["LLM", "please", "answer"];

export const S02Definition: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(2);

  // Fill progress inside window
  const filledCount = Math.min(TOKENS.length, Math.floor(interpolate(frame, [30, 150], [0, TOKENS.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const overflowBounce = interpolate(frame, [155, 220], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={35} enabled={sfx} />
      <Sfx name="click" at={160} enabled={sfx} />
      <Sfx name="chime" at={215} enabled={sfx} />

      <Center gap={28}>
        <Label color={C.cyan} delay={0}>DEFINITION</Label>
        <Title size={64} delay={8}>
          Fixed <span style={{ color: C.amber }}>Token</span> Capacity
        </Title>

        <WindowFrame
          color={C.cyan}
          label="WORKING CONTEXT"
          rightLabel={`${filledCount}/${TOKENS.length} SLOTS`}
          delay={15}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, minHeight: 150, alignItems: "center" }}>
            {TOKENS.map((tok, i) => {
              const s = useSpring(30 + i * 14);
              return (
                <div
                  key={tok.t + i}
                  style={{
                    opacity: s,
                    transform: `translateX(${(1 - s) * -40}px) scale(${0.7 + 0.3 * s})`,
                    padding: "12px 22px",
                    borderRadius: 14,
                    background: `${tok.c}22`,
                    border: `2px solid ${tok.c}`,
                    fontFamily: CW_MONO,
                    fontWeight: 700,
                    fontSize: 30,
                    color: tok.c,
                  }}
                >
                  {tok.t}
                </div>
              );
            })}
          </div>
        </WindowFrame>

        {/* Overflow tokens rejected outside the window */}
        <div style={{ display: "flex", gap: 14, alignItems: "center", opacity: overflowBounce }}>
          <Chip color={C.red} mono delay={155} size={24}>OVERFLOW ✕</Chip>
          {OVERFLOW.map((word, idx) => (
            <div
              key={word}
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                background: "rgba(251,113,133,0.12)",
                border: `1.5px dashed ${C.red}`,
                fontFamily: CW_MONO,
                fontSize: 26,
                color: C.red,
                transform: `translateY(${Math.sin((frame + idx * 10) / 10) * 6}px)`,
              }}
            >
              {word}
            </div>
          ))}
        </div>

        <Card delay={205} color={C.amber} style={{ width: 860, textAlign: "center" }}>
          <div style={{ fontFamily: CW_MONO, fontSize: 24, color: C.amber, marginBottom: 8 }}>
            SINGLE INPUT PASS
          </div>
          <div style={{ fontFamily: CW_DISPLAY, fontSize: 34, fontWeight: 700, lineHeight: 1.35 }}>
            Model একবারে যতটুকু Input গ্রহণ ও Process করতে পারে
          </div>
        </Card>
      </Center>
    </SceneShell>
  );
};

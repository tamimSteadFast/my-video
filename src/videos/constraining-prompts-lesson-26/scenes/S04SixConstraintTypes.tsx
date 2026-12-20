import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP26_BANGLA, CP26_DISPLAY, CP26_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Badge, SceneShell, SNAPPY, springAt, Title } from "../ui";

const CONSTRAINT_TYPES = [
  {
    name: "Scope",
    sub: "Domain boundary",
    color: C.cyan,
    delay: 95,
  },
  {
    name: "Length",
    sub: "Word / token cap",
    color: C.amber,
    delay: 135,
  },
  {
    name: "Format",
    sub: "JSON / Markdown",
    color: C.violet,
    delay: 175,
  },
  {
    name: "Behavioral",
    sub: "Tone & conduct",
    color: C.green,
    delay: 215,
  },
  {
    name: "Input",
    sub: "Allowed queries",
    color: C.blue,
    delay: 255,
  },
  {
    name: "Output",
    sub: "Safe structure",
    color: C.red,
    delay: 295,
  },
];

export const S04SixConstraintTypes: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(4);

  const summarySpring = springAt(frame, fps, 345, SNAPPY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={95} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="pop" at={255} enabled={sfx} />
      <Sfx name="chime" at={345} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Badge color={C.amber} delay={2}>
          TAXONOMY • 6 TYPES
        </Badge>

        <Title size={52} delay={6}>
          Types of{" "}
          <span style={{ color: C.cyan }}>Constraining Prompts</span>
        </Title>

        {/* 2x3 Animated Bento Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            marginTop: 4,
          }}
        >
          {CONSTRAINT_TYPES.map((item, idx) => {
            const s = springAt(frame, fps, item.delay, SNAPPY);
            const isHighlighted =
              frame >= item.delay && frame < item.delay + 45;
            return (
              <div
                key={item.name}
                style={{
                  padding: "20px 20px",
                  borderRadius: 22,
                  background: isHighlighted ? `${item.color}22` : C.card,
                  border: `2px solid ${
                    isHighlighted ? item.color : `${item.color}55`
                  }`,
                  boxShadow: isHighlighted
                    ? `0 0 30px ${item.color}44`
                    : "0 12px 30px rgba(0,0,0,0.4)",
                  opacity: s,
                  transform: `translateY(${(1 - s) * 24}px) scale(${
                    (0.92 + s * 0.08) * (isHighlighted ? 1.03 : 1)
                  })`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    fontFamily: CP26_MONO,
                    fontSize: 16,
                    fontWeight: 700,
                    color: item.color,
                  }}
                >
                  0{idx + 1} • CONSTRAINT
                </div>
                <div
                  style={{
                    fontFamily: CP26_DISPLAY,
                    fontWeight: 800,
                    fontSize: 30,
                    color: C.text,
                  }}
                >
                  {item.name}
                </div>
                <div
                  style={{
                    fontFamily: CP26_MONO,
                    fontSize: 18,
                    color: C.muted,
                  }}
                >
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Lock Bar */}
        <div
          style={{
            marginTop: 6,
            padding: "18px 24px",
            borderRadius: 20,
            background: "rgba(34,211,238,0.14)",
            border: `1.5px solid ${C.cyan}77`,
            opacity: summarySpring,
            transform: `translateY(${(1 - summarySpring) * 18}px)`,
            textAlign: "center",
            fontFamily: CP26_BANGLA,
            fontSize: 26,
            fontWeight: 700,
            color: C.text,
          }}
        >
          প্রতিটি Constraint AI-এর কাজকে একটি নির্দিষ্ট সীমার মধ্যে রাখে
        </div>
      </div>
    </SceneShell>
  );
};

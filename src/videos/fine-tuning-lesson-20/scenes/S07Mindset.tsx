import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FT_DISPLAY, FT_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ForgeFrame, Label, SceneShell, Title, useSpring } from "../ui";

const RULES = [
  { need: "Need better instructions?", pick: "PROMPT", color: C.cyan, at: 55 },
  { need: "Need fresh private data?", pick: "RAG", color: C.violet, at: 115 },
  { need: "Need specialized behaviour?", pick: "FINE-TUNE", color: C.amber, at: 175 },
];

const RuleRow: React.FC<{ need: string; pick: string; color: string; at: number }> = ({
  need,
  pick,
  color,
  at,
}) => {
  const s = useSpring(at);
  return (
    <div
      style={{
        opacity: s,
        transform: `translateY(${(1 - s) * 24}px)`,
        padding: "14px 18px",
        borderRadius: 16,
        background: "rgba(255,255,255,0.05)",
        border: `1.5px solid ${color}55`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span style={{ fontFamily: FT_DISPLAY, fontSize: 25, fontWeight: 600, color: C.text }}>{need}</span>
      <Chip color={color} delay={at + 6} mono size={20}>
        {pick}
      </Chip>
    </div>
  );
};

export const S07Mindset: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(7);
  const quoteSpring = useSpring(265, { damping: 14, stiffness: 120, mass: 1 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={55} enabled={sfx} />
      <Sfx name="pop" at={115} enabled={sfx} />
      <Sfx name="click" at={175} enabled={sfx} />
      <Sfx name="chime" at={265} enabled={sfx} />

      <Center gap={22}>
        <Label color={C.cyan} delay={4}>AI ENGINEER MINDSET</Label>
        <Title size={50} delay={8}>
          Choose the <span style={{ color: C.amber }}>Right Tool</span>
        </Title>

        <ForgeFrame color={C.cyan} label="ENGINEERING DECISION MATRIX" rightLabel="OPTIMAL FIT" delay={25} style={{ width: 860 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {RULES.map((r) => (
              <RuleRow key={r.pick} need={r.need} pick={r.pick} color={r.color} at={r.at} />
            ))}
          </div>
        </ForgeFrame>

        <Card
          delay={265}
          color={C.green}
          style={{
            width: 860,
            opacity: quoteSpring,
            textAlign: "center",
            padding: "24px 28px",
            background: "rgba(52, 211, 153, 0.12)",
            border: `2px solid ${C.green}`,
          }}
        >
          <div style={{ fontFamily: FT_MONO, fontSize: 20, color: C.green, letterSpacing: 2, marginBottom: 8 }}>
            GOLDEN RULE {frame > 280 ? "★" : ""}
          </div>
          <div style={{ fontFamily: FT_DISPLAY, fontWeight: 800, fontSize: 34, lineHeight: 1.3, color: C.text }}>
            Right Solution for the <span style={{ color: C.amber }}>Right Problem</span>
          </div>
        </Card>
      </Center>
    </SceneShell>
  );
};

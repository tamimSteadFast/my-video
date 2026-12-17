import React from "react";
import { C, PE_BANGLA, PE_DISPLAY, PE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, SceneShell, Title, useSpring } from "../ui";

const PILLARS = [
  { label: "Prompt Design", sub: "কাঠামোবদ্ধ নির্দেশনা", color: C.cyan, delay: 115 },
  { label: "Context Management", sub: "সঠিক তথ্য সরবরাহ", color: C.violet, delay: 160 },
  { label: "Output Validation", sub: "আউটপুট যাচাই", color: C.amber, delay: 205 },
  { label: "AI Evaluation", sub: "মান ও নির্ভরযোগ্যতা পরীক্ষা", color: C.green, delay: 250 },
];

const EngineerCard: React.FC<(typeof PILLARS)[number]> = ({ label, sub, color, delay }) => {
  const s = useSpring(delay);
  return (
    <Card
      delay={delay}
      color={color}
      tilt={5}
      style={{
        opacity: s,
        padding: "20px 18px",
        borderTop: `4px solid ${color}`,
      }}
    >
      <div style={{ fontFamily: PE_DISPLAY, fontWeight: 800, fontSize: 28, color }}>{label}</div>
      <div style={{ fontFamily: PE_BANGLA, fontWeight: 600, fontSize: 22, color: C.text, marginTop: 8 }}>{sub}</div>
    </Card>
  );
};

export const S07Mindset: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(7); // 390f (13s)
  const strikeSpring = useSpring(25);
  const targetSpring = useSpring(295, { damping: 12, stiffness: 120, mass: 1 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={116} enabled={sfx} />
      <Sfx name="pop" at={161} enabled={sfx} />
      <Sfx name="pop" at={206} enabled={sfx} />
      <Sfx name="pop" at={251} enabled={sfx} />
      <Sfx name="chime" at={298} enabled={sfx} />

      <Center gap={18}>
        <Chip color={C.amber} mono>
          AI ENGINEER MINDSET
        </Chip>

        {/* Contrast Banner */}
        <div
          style={{
            opacity: strikeSpring,
            width: 860,
            padding: "14px 22px",
            borderRadius: 18,
            background: "rgba(251, 113, 133, 0.1)",
            border: `1.5px solid ${C.red}66`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: PE_BANGLA,
              fontWeight: 600,
              fontSize: 25,
              color: C.muted,
              textDecoration: "line-through",
            }}
          >
            শুধু AI-কে প্রশ্ন করা (Casual User)
          </span>
          <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 18, color: C.red }}>NOT ENOUGH</span>
        </div>

        <Title color={C.text} delay={65} size={44}>
          একজন AI Engineer-এর মূল দায়িত্ব
        </Title>

        {/* 2x2 Engineering Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: 860 }}>
          {PILLARS.map((p) => (
            <EngineerCard key={p.label} {...p} />
          ))}
        </div>

        {/* Convergence Target */}
        <div
          style={{
            opacity: targetSpring,
            transform: `scale(${0.82 + 0.18 * targetSpring})`,
            width: 860,
            padding: "20px 26px",
            borderRadius: 24,
            background: "linear-gradient(135deg, rgba(52,211,153,0.18), rgba(34,211,238,0.16))",
            border: `2.5px solid ${C.green}`,
            boxShadow: `0 0 42px ${C.green}33`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: PE_MONO, fontSize: 18, color: C.green, letterSpacing: 2, fontWeight: 700 }}>
            FINAL GOAL
          </div>
          <div style={{ fontFamily: PE_DISPLAY, fontWeight: 800, fontSize: 38, color: C.text, marginTop: 4 }}>
            Reliable AI Application
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

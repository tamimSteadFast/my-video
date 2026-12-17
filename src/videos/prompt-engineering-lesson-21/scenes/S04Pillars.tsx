import React from "react";
import { C, PE_BANGLA, PE_DISPLAY, PE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, SceneShell, Title, useSpring } from "../ui";

const PILLARS = [
  { num: "01", title: "Role", desc: "AI কোন ভূমিকায় উত্তর দেবে", color: C.cyan, delay: 95 },
  { num: "02", title: "Context", desc: "প্রাসঙ্গিক পটভূমি ও লক্ষ্য", color: C.violet, delay: 155 },
  { num: "03", title: "Task", desc: "নির্দিষ্ট কী কাজ করতে হবে", color: C.amber, delay: 215 },
  { num: "04", title: "Constraints", desc: "সীমাবদ্ধতা ও নিয়মকানুন", color: C.red, delay: 275 },
  { num: "05", title: "Output Format", desc: "উত্তরের কাঠামো ও ধরন", color: C.green, delay: 335 },
];

const PillarRow: React.FC<(typeof PILLARS)[number]> = ({ num, title, desc, color, delay }) => {
  const s = useSpring(delay);
  return (
    <Card
      delay={delay}
      color={color}
      tilt={3}
      style={{
        opacity: s,
        padding: "16px 22px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderLeft: `6px solid ${color}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: `${color}22`,
            border: `2px solid ${color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: PE_MONO,
            fontWeight: 700,
            fontSize: 22,
            color,
          }}
        >
          {num}
        </div>
        <div>
          <div style={{ fontFamily: PE_DISPLAY, fontWeight: 800, fontSize: 30, color: C.text }}>{title}</div>
          <div style={{ fontFamily: PE_BANGLA, fontWeight: 600, fontSize: 22, color: C.muted }}>{desc}</div>
        </div>
      </div>
      <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 22, color }}>✓</span>
    </Card>
  );
};

export const S04Pillars: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(4); // 510f (17s)
  const footerSpring = useSpring(410);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={96} enabled={sfx} />
      <Sfx name="pop" at={156} enabled={sfx} />
      <Sfx name="pop" at={216} enabled={sfx} />
      <Sfx name="pop" at={276} enabled={sfx} />
      <Sfx name="pop" at={336} enabled={sfx} />
      <Sfx name="chime" at={412} enabled={sfx} />

      <Center gap={16}>
        <Chip color={C.amber} mono>
          5 PILLARS OF A GOOD PROMPT
        </Chip>

        <Title color={C.text} delay={10} size={46}>
          ভালো Prompt তৈরির ৫টি মূল বিষয়
        </Title>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 860, marginTop: 4 }}>
          {PILLARS.map((p) => (
            <PillarRow key={p.num} {...p} />
          ))}
        </div>

        <div
          style={{
            opacity: footerSpring,
            transform: `translateY(${(1 - footerSpring) * 16}px)`,
            width: 860,
            padding: "14px 22px",
            borderRadius: 18,
            background: "rgba(52, 211, 153, 0.14)",
            border: `2px solid ${C.green}`,
            textAlign: "center",
            fontFamily: PE_MONO,
            fontWeight: 700,
            fontSize: 21,
            color: C.green,
            letterSpacing: 1.5,
          }}
        >
          CLEAR EXPECTATIONS → ACCURATE AI RESPONSE
        </div>
      </Center>
    </SceneShell>
  );
};

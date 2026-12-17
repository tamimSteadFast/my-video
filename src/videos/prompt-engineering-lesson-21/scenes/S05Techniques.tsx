import React from "react";
import { C, PE_BANGLA, PE_DISPLAY, PE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, SceneShell, Title, useSpring } from "../ui";

const TECHNIQUES = [
  {
    name: "Zero-Shot Prompting",
    badge: "0 EXAMPLES",
    desc: "কোনো Example ছাড়াই সরাসরি নির্দেশনা",
    visual: "Prompt → Output",
    color: C.cyan,
    delay: 65,
  },
  {
    name: "Few-Shot Prompting",
    badge: "2–3 EXAMPLES",
    desc: "কিছু Example দিয়ে প্যাটার্ন শেখানো",
    visual: "Ex₁ + Ex₂ + Prompt → Output",
    color: C.amber,
    delay: 165,
  },
  {
    name: "Chain-of-Thought (CoT)",
    badge: "STEP-BY-STEP",
    desc: "ধাপে ধাপে যুক্তি দিয়ে সমাধান",
    visual: "Step 1 → Step 2 → Answer",
    color: C.violet,
    delay: 265,
  },
  {
    name: "ReAct",
    badge: "REASON + ACT",
    desc: "চিন্তা ও কাজের সমন্বিত লুপ",
    visual: "Thought ⇄ Action → Result",
    color: C.green,
    delay: 325,
  },
];

const TechniqueCard: React.FC<(typeof TECHNIQUES)[number]> = ({ name, badge, desc, visual, color, delay }) => {
  const s = useSpring(delay);
  return (
    <Card
      delay={delay}
      color={color}
      tilt={4}
      style={{
        opacity: s,
        padding: "18px 22px",
        borderLeft: `6px solid ${color}`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontFamily: PE_DISPLAY, fontWeight: 800, fontSize: 30, color: C.text }}>{name}</span>
        <span
          style={{
            fontFamily: PE_MONO,
            fontWeight: 700,
            fontSize: 17,
            color,
            background: `${color}20`,
            border: `1.5px solid ${color}`,
            padding: "4px 12px",
            borderRadius: 999,
          }}
        >
          {badge}
        </span>
      </div>
      <div style={{ fontFamily: PE_BANGLA, fontWeight: 600, fontSize: 22, color: C.muted, marginBottom: 10 }}>
        {desc}
      </div>
      <div
        style={{
          fontFamily: PE_MONO,
          fontWeight: 700,
          fontSize: 20,
          color,
          background: "rgba(0,0,0,0.4)",
          padding: "8px 14px",
          borderRadius: 10,
          display: "inline-block",
        }}
      >
        {visual}
      </div>
    </Card>
  );
};

export const S05Techniques: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(5); // 450f (15s)

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={66} enabled={sfx} />
      <Sfx name="pop" at={166} enabled={sfx} />
      <Sfx name="click" at={266} enabled={sfx} />
      <Sfx name="chime" at={326} enabled={sfx} />

      <Center gap={18}>
        <Chip color={C.violet} mono>
          KEY PROMPTING TECHNIQUES
        </Chip>

        <Title color={C.text} delay={8} size={46}>
          গুরুত্বপূর্ণ Prompting Techniques
        </Title>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 860, marginTop: 4 }}>
          {TECHNIQUES.map((t) => (
            <TechniqueCard key={t.name} {...t} />
          ))}
        </div>
      </Center>
    </SceneShell>
  );
};

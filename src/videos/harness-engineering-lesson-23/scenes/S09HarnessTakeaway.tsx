import React from "react";
import { C, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Label, SceneShell, Title, useSpring } from "../ui";

const PILLARS = [
  { name: "Tools", icon: "🛠️", color: C.amber, delay: 195 },
  { name: "Context Management", icon: "🧠", color: C.violet, delay: 235 },
  { name: "Security", icon: "🛡️", color: C.red, delay: 275 },
  { name: "Feedback System", icon: "✅", color: C.green, delay: 315 },
];

export const S09HarnessTakeaway: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(9);
  const mythSpring = useSpring(25);
  const modelSpring = useSpring(155);
  const crownSpring = useSpring(385, { damping: 12, stiffness: 125, mass: 0.9 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={35} enabled={sfx} />
      <Sfx name="pop" at={160} enabled={sfx} />
      <Sfx name="pop" at={198} enabled={sfx} />
      <Sfx name="pop" at={238} enabled={sfx} />
      <Sfx name="pop" at={278} enabled={sfx} />
      <Sfx name="pop" at={318} enabled={sfx} />
      <Sfx name="riser" at={355} enabled={sfx} />
      <Sfx name="chime" at={388} enabled={sfx} />

      <Center gap={22}>
        <Label color={C.amber} delay={0}>KEY TAKEAWAY</Label>

        {/* Myth Buster Banner */}
        <div
          style={{
            opacity: mythSpring,
            transform: `scale(${0.85 + 0.15 * mythSpring})`,
            width: 860,
            padding: "18px 26px",
            borderRadius: 20,
            background: "rgba(251,113,133,0.14)",
            border: `2px solid ${C.red}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <span style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 30, color: C.text }}>
            Powerful AI Model
          </span>
          <span style={{ fontFamily: HE_MONO, fontWeight: 800, fontSize: 38, color: C.red }}>≠</span>
          <span style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 30, color: C.text }}>
            Powerful AI Agent
          </span>
        </div>

        {/* Model + 4 Pillars Formula */}
        <div
          style={{
            opacity: modelSpring,
            transform: `scale(${0.8 + 0.2 * modelSpring})`,
            width: 860,
            padding: "18px 26px",
            borderRadius: 22,
            background: "rgba(34,211,238,0.14)",
            border: `2px solid ${C.cyan}`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: HE_DISPLAY, fontWeight: 800, fontSize: 34, color: C.cyan }}>
            ⚡ Powerful AI Model +
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: 860 }}>
          {PILLARS.map((p) => (
            <Card
              key={p.name}
              delay={p.delay}
              color={p.color}
              tilt={4}
              style={{
                padding: "20px 22px",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ fontSize: 36 }}>{p.icon}</span>
              <span style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 27, color: p.color }}>
                {p.name}
              </span>
            </Card>
          ))}
        </div>

        {/* Final Crowned Discipline Reveal */}
        <div
          style={{
            opacity: crownSpring,
            transform: `scale(${0.72 + 0.28 * crownSpring})`,
            width: 860,
            padding: "26px 28px",
            borderRadius: 28,
            background: "linear-gradient(135deg, rgba(34,211,238,0.2), rgba(251,191,36,0.2))",
            border: `2.5px solid ${C.amber}`,
            boxShadow: `0 0 55px ${C.amber}44`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: HE_MONO, fontSize: 20, color: C.cyan, letterSpacing: 4, marginBottom: 6 }}>
            THE ENGINEERING DISCIPLINE
          </div>
          <Title size={60} color={C.amber} delay={392}>
            Harness Engineering
          </Title>
        </div>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { C, FT_DISPLAY, FT_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title, useSpring } from "../ui";

const STACK = [
  { name: "Hugging Face", color: C.amber, delay: 45 },
  { name: "LoRA", color: C.green, delay: 75 },
  { name: "QLoRA", color: C.cyan, delay: 105 },
];

export const S08Outro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(8);
  const ctaSpring = useSpring(180, { damping: 14, stiffness: 120, mass: 1 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={45} enabled={sfx} />
      <Sfx name="pop" at={75} enabled={sfx} />
      <Sfx name="pop" at={105} enabled={sfx} />
      <Sfx name="chime" at={180} enabled={sfx} />

      <Center gap={26}>
        <Label color={C.amber} delay={4}>COMING UP NEXT</Label>
        <Title size={58} delay={10}>
          Practical <span style={{ color: C.amber }}>Fine-Tuning</span>
        </Title>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, width: 860 }}>
          {STACK.map((item) => (
            <Chip key={item.name} color={item.color} delay={item.delay} mono size={28}>
              {item.name}
            </Chip>
          ))}
        </div>

        <Card
          delay={180}
          color={C.violet}
          style={{
            width: 840,
            opacity: ctaSpring,
            textAlign: "center",
            padding: "30px 28px",
            background: "rgba(167, 139, 250, 0.14)",
            border: `2px solid ${C.violet}`,
          }}
        >
          <div style={{ fontFamily: FT_MONO, fontSize: 22, color: C.cyan, letterSpacing: 3, marginBottom: 10 }}>
            AI ENGINEERING JOURNEY
          </div>
          <div style={{ fontFamily: FT_DISPLAY, fontWeight: 800, fontSize: 38, color: C.text }}>
            Stay Tuned for Hands-On Practice
          </div>
          <div style={{ fontFamily: FT_MONO, fontSize: 22, color: C.amber, marginTop: 12 }}>
            FOLLOW FOR NEXT LESSON →
          </div>
        </Card>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { C, CW_DISPLAY, CW_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title, WindowFrame, useSpring } from "../ui";

export const S07Outro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(7);
  const badgeSpring = useSpring(170, { damping: 12, stiffness: 120, mass: 1 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="riser" at={130} enabled={sfx} />
      <Sfx name="chime" at={175} enabled={sfx} />

      <Center gap={28}>
        <Label color={C.amber} delay={0}>KEY TAKEAWAY</Label>
        <Title size={58} delay={12}>
          Core of <span style={{ color: C.cyan }}>LLM App Design</span>
        </Title>

        <WindowFrame
          color={C.green}
          label="AI ENGINEER SKILL"
          rightLabel="ESSENTIAL"
          delay={155}
          style={{
            width: 860,
            textAlign: "center",
            transform: `scale(${0.85 + 0.15 * badgeSpring})`,
          }}
        >
          <div style={{ fontFamily: CW_DISPLAY, fontWeight: 800, fontSize: 64, color: C.amber, lineHeight: 1.15 }}>
            Context Management
          </div>
          <div style={{ fontFamily: CW_MONO, fontSize: 24, color: C.text, marginTop: 14 }}>
            Tokens • Memory • Retrieval • Optimization
          </div>
        </WindowFrame>

        <Card delay={240} color={C.cyan} style={{ width: 860, textAlign: "center" }}>
          <div style={{ fontFamily: CW_DISPLAY, fontWeight: 700, fontSize: 34, color: C.text }}>
            AI Engineer হতে চাইলে এটি অবশ্যই শিখতে হবে 🚀
          </div>
        </Card>

        <Chip color={C.amber} mono delay={280} size={26}>
          SAVE & FOLLOW FOR LESSON 20
        </Chip>
      </Center>
    </SceneShell>
  );
};

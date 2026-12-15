import React from "react";
import { C, CW_DISPLAY, CW_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title, useSpring } from "../ui";

const SENTENCE_TOKENS = [
  { txt: "AI", color: C.cyan },
  { txt: "Eng", color: C.amber },
  { txt: "ineers", color: C.violet },
  { txt: "love", color: C.green },
  { txt: "LLMs", color: C.cyan },
];

export const S04TokenExplainer: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(4);
  const neqSpring = useSpring(395, { damping: 10, stiffness: 150, mass: 0.9 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={60} enabled={sfx} />
      <Sfx name="pop" at={190} enabled={sfx} />
      <Sfx name="pop" at={260} enabled={sfx} />
      <Sfx name="chime" at={395} enabled={sfx} />

      <Center gap={24}>
        <Label color={C.violet} delay={0}>BUILDING BLOCK</Label>
        <Title size={72} delay={8}>
          What is a <span style={{ color: C.amber }}>Token</span>?
        </Title>

        {/* Sentence -> Token Chips */}
        <Card delay={40} color={C.cyan} style={{ width: 860, textAlign: "center" }}>
          <div style={{ fontFamily: CW_MONO, fontSize: 24, color: C.muted, marginBottom: 14 }}>
            TEXT PROCESSING UNIT
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
            {SENTENCE_TOKENS.map((tok, i) => (
              <Chip key={tok.txt} color={tok.color} mono delay={65 + i * 16} size={32}>
                {tok.txt}
              </Chip>
            ))}
          </div>
        </Card>

        {/* 1 Word = 1 Token vs Multiple Tokens */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 860 }}>
          <Card delay={185} color={C.green} style={{ padding: "20px 26px" }}>
            <div style={{ fontFamily: CW_MONO, fontSize: 22, color: C.green, marginBottom: 8 }}>
              1 WORD → 1 TOKEN
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontFamily: CW_DISPLAY, fontSize: 34, fontWeight: 700 }}>"cat"</span>
              <span style={{ fontFamily: CW_MONO, fontSize: 30, color: C.muted }}>→</span>
              <Chip color={C.green} mono delay={205} size={28}>cat</Chip>
            </div>
          </Card>

          <Card delay={255} color={C.amber} style={{ padding: "20px 26px" }}>
            <div style={{ fontFamily: CW_MONO, fontSize: 22, color: C.amber, marginBottom: 8 }}>
              1 WORD → MULTIPLE TOKENS
            </div>
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <span style={{ fontFamily: CW_DISPLAY, fontSize: 32, fontWeight: 700 }}>"unbelievable"</span>
              <span style={{ fontFamily: CW_MONO, fontSize: 28, color: C.muted }}>→</span>
              <Chip color={C.amber} mono delay={275} size={26}>un</Chip>
              <Chip color={C.cyan} mono delay={290} size={26}>believ</Chip>
              <Chip color={C.violet} mono delay={305} size={26}>able</Chip>
            </div>
          </Card>
        </div>

        {/* Golden Rule */}
        <div
          style={{
            opacity: neqSpring,
            transform: `scale(${0.8 + 0.2 * neqSpring})`,
            width: 860,
            padding: "22px 28px",
            borderRadius: 24,
            background: "rgba(251,113,133,0.14)",
            border: `2.5px solid ${C.red}`,
            textAlign: "center",
            boxShadow: `0 0 40px ${C.red}44`,
          }}
        >
          <div style={{ fontFamily: CW_MONO, fontWeight: 700, fontSize: 44, color: C.text }}>
            1 Token <span style={{ color: C.red }}>≠</span> 1 Word
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FT_DISPLAY, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title } from "../ui";

const TOOLS = [
  {
    name: "Prompt Engineering",
    tag: "INSTRUCTION CONTROL",
    desc: "Change tone, format & rules instantly",
    color: C.cyan,
    at: 95,
  },
  {
    name: "RAG (Retrieval)",
    tag: "EXTERNAL KNOWLEDGE",
    desc: "Inject live docs, PDFs & database facts",
    color: C.violet,
    at: 185,
  },
  {
    name: "Fine-Tuning",
    tag: "TASK & BEHAVIOUR",
    desc: "Deeply adapt model style, skill & structure",
    color: C.amber,
    at: 280,
  },
];

export const S06DecisionMatrix: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(6);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={95} enabled={sfx} />
      <Sfx name="pop" at={185} enabled={sfx} />
      <Sfx name="chime" at={280} enabled={sfx} />

      <Center gap={20}>
        <Label color={C.red} delay={4}>NOT A SILVER BULLET</Label>
        <Title size={50} delay={8}>
          Fine-Tuning <span style={{ color: C.red }}>≠</span> Every Solution
        </Title>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 860, marginTop: 8 }}>
          {TOOLS.map((t) => {
            const active = frame >= t.at;
            return (
              <Card
                key={t.name}
                delay={t.at}
                color={t.color}
                style={{
                  padding: "20px 24px",
                  borderLeft: `6px solid ${t.color}`,
                  boxShadow: active ? `0 0 36px ${t.color}33` : undefined,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontFamily: FT_DISPLAY, fontWeight: 800, fontSize: 32, color: C.text }}>
                    {t.name}
                  </span>
                  <Chip color={t.color} delay={t.at + 8} mono size={18}>
                    {t.tag}
                  </Chip>
                </div>
                <div style={{ fontFamily: FT_DISPLAY, fontSize: 24, color: C.muted }}>{t.desc}</div>
              </Card>
            );
          })}
        </div>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { C, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, DownArrow, Label, SceneShell, Title, useSpring } from "../ui";

export const S03Indexing: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const sources = [["📄", "PDF"], ["🌐", "Website"], ["🗄️", "Database"]];
  return (
    <SceneShell duration={sceneDur(3)}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={60} enabled={sfx} />
      <Sfx name="pop" at={75} enabled={sfx} />
      <Sfx name="pop" at={90} enabled={sfx} />
      <Sfx name="click" at={200} enabled={sfx} />
      <Sfx name="chime" at={260} enabled={sfx} />
      <Center gap={22}>
        <Label color={C.amber} delay={0}>Step 1</Label>
        <Title size={70} color={C.amber} delay={4}>Indexing Pipeline</Title>
        <div style={{ display: "flex", gap: 24, marginTop: 10 }}>
          {sources.map(([e, t], i) => (
            <Card key={t} delay={50 + i * 12} color={C.cyan} style={{ width: 250, textAlign: "center", padding: 20 }}>
              <div style={{ fontSize: 80 }}>{e}</div>
              <div style={{ fontSize: 34, fontWeight: 700 }}>{t}</div>
            </Card>
          ))}
        </div>
        <DownArrow delay={130} />
        <Chip color={C.violet} delay={140}>Document Processing</Chip>
        <DownArrow delay={170} color={C.violet} />
        <Chip color={C.green} delay={185}>✂️ Chunking</Chip>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center", width: 800, marginTop: 14 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Chunk key={i} delay={210 + i * 6} i={i} />
          ))}
        </div>
      </Center>
    </SceneShell>
  );
};

const Chunk: React.FC<{ delay: number; i: number }> = ({ delay, i }) => {
  const s = useSpring(delay);
  return (
    <div style={{ width: 180, height: 80, borderRadius: 14, background: `${C.green}1f`, border: `2px solid ${C.green}`, opacity: s, transform: `translateY(${(1 - s) * -50}px) rotate(${(i % 2 ? 1 : -1) * (1 - s) * 12}deg)`, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, padding: "0 16px" }}>
      <div style={{ height: 8, borderRadius: 4, background: C.green, width: "90%" }} />
      <div style={{ height: 8, borderRadius: 4, background: `${C.green}88`, width: "60%" }} />
    </div>
  );
};

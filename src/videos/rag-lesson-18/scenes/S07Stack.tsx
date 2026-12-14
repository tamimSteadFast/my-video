import React from "react";
import { C, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Label, SceneShell, Title } from "../ui";

const TECH: [string, string, string][] = [
  ["🦜", "LangChain", C.green],
  ["🦙", "LlamaIndex", C.amber],
  ["🎨", "ChromaDB", C.violet],
  ["🌲", "Pinecone", C.cyan],
  ["🐘", "PostgreSQL + pgvector", C.red],
];

export const S07Stack: React.FC<{ sfx: boolean }> = ({ sfx }) => (
  <SceneShell duration={sceneDur(7)}>
    <Sfx name="whoosh" at={0} enabled={sfx} />
    {TECH.map((_, i) => (
      <Sfx key={i} name="pop" at={60 + i * 25} enabled={sfx} />
    ))}
    <Sfx name="chime" at={230} enabled={sfx} />
    <Center gap={20}>
      <Label color={C.amber}>AI Engineer Toolkit</Label>
      <Title size={64} delay={4}>Build RAG Apps With</Title>
      {TECH.map(([e, t, col], i) => (
        <Card key={t} delay={50 + i * 25} color={col} tilt={25} style={{ width: 800, display: "flex", alignItems: "center", gap: 26, padding: "18px 34px" }}>
          <span style={{ fontSize: 64 }}>{e}</span>
          <span style={{ fontSize: 44, fontWeight: 800, color: col }}>{t}</span>
        </Card>
      ))}
    </Center>
  </SceneShell>
);

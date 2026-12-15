import React from "react";
import { C, CW_DISPLAY, CW_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title } from "../ui";

const TECHNIQUES = [
  { title: "Conversation Summarization", sub: "Compress older chat turns", color: C.cyan, icon: "🗜️" },
  { title: "Token Optimization", sub: "Trim redundant prompt bloat", color: C.amber, icon: "✂️" },
  { title: "Relevant Info Retrieval", sub: "Fetch only top-K chunks (RAG)", color: C.green, icon: "🎯" },
];

export const S06Management: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(6);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={35} enabled={sfx} />
      <Sfx name="pop" at={165} enabled={sfx} />
      <Sfx name="pop" at={225} enabled={sfx} />
      <Sfx name="pop" at={285} enabled={sfx} />

      <Center gap={24}>
        <Label color={C.green} delay={0}>AI ENGINEER PLAYBOOK</Label>
        <Title size={60} delay={8}>
          Context <span style={{ color: C.green }}>Management</span>
        </Title>

        {/* Apps row */}
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Chip color={C.cyan} delay={30} size={26}>💬 Chatbot</Chip>
          <Chip color={C.violet} delay={55} size={26}>📚 RAG</Chip>
          <Chip color={C.amber} delay={80} size={26}>⚡ AI Agent</Chip>
        </div>

        {/* 3 Techniques */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 860, marginTop: 8 }}>
          {TECHNIQUES.map((tech, i) => (
            <Card
              key={tech.title}
              delay={155 + i * 60}
              color={tech.color}
              style={{ padding: "22px 26px", display: "flex", alignItems: "center", gap: 20 }}
            >
              <span style={{ fontSize: 48 }}>{tech.icon}</span>
              <div>
                <div style={{ fontFamily: CW_DISPLAY, fontWeight: 700, fontSize: 34, color: tech.color }}>
                  {tech.title}
                </div>
                <div style={{ fontFamily: CW_MONO, fontSize: 22, color: C.muted, marginTop: 4 }}>
                  {tech.sub}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Center>
    </SceneShell>
  );
};

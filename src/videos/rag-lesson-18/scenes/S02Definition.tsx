import React from "react";
import { C, RAG_DISPLAY, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, DownArrow, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

export const S02Definition: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const join = useProgress(250, 290);
  const letters = ["R", "A", "G"];
  return (
    <SceneShell duration={sceneDur(2)}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={150} enabled={sfx} />
      <Sfx name="pop" at={260} enabled={sfx} />
      <Sfx name="chime" at={330} enabled={sfx} />
      <Center gap={28}>
        <Label color={C.amber}>Full Form</Label>
        <Title size={64} color={C.amber} delay={4}>Retrieval-Augmented Generation</Title>
        <div style={{ display: "flex", gap: 40, marginTop: 20 }}>
          {letters.map((l, i) => (
            <LetterBox key={l} l={l} delay={20 + i * 8} />
          ))}
        </div>
        <DownArrow delay={90} />
        <div style={{ display: "flex", gap: 30 - join * 30, alignItems: "center" }}>
          <Card delay={120} color={C.cyan} style={{ width: 400, textAlign: "center" }}>
            <div style={{ fontSize: 70 }}>🔎</div>
            <div style={{ fontSize: 40, fontWeight: 800, color: C.cyan }}>Retrieval</div>
            <div style={{ fontSize: 26, color: C.muted }}>খুঁজে বের করা</div>
          </Card>
          <div style={{ fontSize: 60, fontWeight: 800, color: C.text, opacity: useSpring(150) }}>+</div>
          <Card delay={170} color={C.violet} style={{ width: 400, textAlign: "center" }}>
            <div style={{ fontSize: 70 }}>✍️</div>
            <div style={{ fontSize: 40, fontWeight: 800, color: C.violet }}>Generation</div>
            <div style={{ fontSize: 26, color: C.muted }}>উত্তর তৈরি</div>
          </Card>
        </div>
        <div style={{ fontFamily: RAG_DISPLAY, fontSize: 38, fontWeight: 700, color: C.green, opacity: useSpring(340) }}>
          Find first → Then answer
        </div>
      </Center>
    </SceneShell>
  );
};

const LetterBox: React.FC<{ l: string; delay: number }> = ({ l, delay }) => {
  const s = useSpring(delay);
  return (
    <div style={{ opacity: s, transform: `scale(${s}) rotate(${(1 - s) * -15}deg)`, width: 150, height: 170, borderRadius: 28, background: `linear-gradient(145deg, ${C.amber}, ${C.amberDeep})`, color: "#1a1000", fontFamily: RAG_DISPLAY, fontWeight: 800, fontSize: 120, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 20px 60px ${C.amber}55` }}>
      {l}
    </div>
  );
};

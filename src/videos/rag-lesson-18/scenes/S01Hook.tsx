import React from "react";
import { useCurrentFrame } from "remotion";
import { C, RAG_DISPLAY, RAG_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, SceneShell, Title, useSpring } from "../ui";

export const S01Hook: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(1);
  const glitch = frame > 120 && frame < 300 ? Math.sin(frame * 2.3) * 5 : 0;
  const rag = useSpring(330, { damping: 12, stiffness: 120, mass: 1 });
  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={20} enabled={sfx} />
      <Sfx name="pop" at={130} enabled={sfx} />
      <Sfx name="riser" at={290} enabled={sfx} />
      <Sfx name="chime" at={335} enabled={sfx} />
      <Center gap={34}>
        <Chip color={C.amber} mono>AI CHATBOT</Chip>
        <Card delay={6} color={C.cyan} style={{ width: 860, fontSize: 40, fontWeight: 600 }}>
          <div style={{ color: C.muted, fontFamily: RAG_MONO, fontSize: 26, marginBottom: 10 }}>👤 USER</div>
          আমাদের Company-র Private Docs থেকে বলো…
        </Card>
        <Card delay={120} color={C.red} style={{ width: 860, fontSize: 44, fontWeight: 700, transform: `translateX(${glitch}px)` }}>
          <div style={{ color: C.red, fontFamily: RAG_MONO, fontSize: 26, marginBottom: 10 }}>🤖 LLM</div>
          <span style={{ fontFamily: RAG_DISPLAY }}>
            {frame > 200 ? "I don't have access… ❓" : "Thinking…"}
          </span>
        </Card>
        <div style={{ transform: `scale(${0.3 + 0.7 * rag})`, opacity: rag, fontFamily: RAG_DISPLAY, fontWeight: 800, fontSize: 190, letterSpacing: 8, color: C.amber, textShadow: `0 0 60px ${C.amber}aa` }}>
          RAG
        </div>
        <Title color={C.text} delay={345} size={46}>The Solution</Title>
      </Center>
    </SceneShell>
  );
};

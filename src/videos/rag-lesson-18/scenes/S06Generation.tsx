import React from "react";
import { C, RAG_DISPLAY, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, DownArrow, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

export const S06Generation: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const typed = useProgress(210, 330);
  const answer = "Refund 7 দিনের মধ্যে করা যাবে (Policy.pdf, p.4)";
  const badge = useSpring(340);
  return (
    <SceneShell duration={sceneDur(6)}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={50} enabled={sfx} />
      <Sfx name="click" at={150} enabled={sfx} />
      <Sfx name="chime" at={340} enabled={sfx} />
      <Center gap={22}>
        <Label color={C.violet}>Step 3</Label>
        <Title size={64} color={C.violet} delay={4}>Augmented Generation</Title>
        <div style={{ display: "flex", gap: 20 }}>
          <Card delay={25} color={C.amber} style={{ width: 380, textAlign: "center" }}>
            <div style={{ fontSize: 56 }}>📚</div>
            <div style={{ fontSize: 34, fontWeight: 800, color: C.amber }}>Context</div>
          </Card>
          <Card delay={40} color={C.cyan} style={{ width: 380, textAlign: "center" }}>
            <div style={{ fontSize: 56 }}>❓</div>
            <div style={{ fontSize: 34, fontWeight: 800, color: C.cyan }}>Question</div>
          </Card>
        </div>
        <DownArrow delay={100} color={C.violet} height={60} />
        <Card delay={120} color={C.violet} style={{ padding: "22px 60px", fontSize: 52, fontWeight: 800 }}>🤖 LLM</Card>
        <DownArrow delay={170} color={C.green} height={60} />
        <Card delay={190} color={C.green} style={{ width: 820, minHeight: 130, fontSize: 36, fontWeight: 700, fontFamily: RAG_DISPLAY }}>
          {answer.slice(0, Math.floor(typed * answer.length))}
          <span style={{ color: C.green }}>▌</span>
        </Card>
        <div style={{ opacity: badge, transform: `scale(${0.7 + 0.3 * badge})` }}>
          <Chip color={C.green} delay={340}>✔ Grounded in External Knowledge</Chip>
        </div>
      </Center>
    </SceneShell>
  );
};

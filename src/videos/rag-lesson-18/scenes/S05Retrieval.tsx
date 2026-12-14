import React from "react";
import { useCurrentFrame } from "remotion";
import { C, RAG_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, DownArrow, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

const TOP = new Set([3, 9, 14]);

export const S05Retrieval: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const scan = useProgress(130, 200);
  const hit = useSpring(200);
  return (
    <SceneShell duration={sceneDur(5)}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={40} enabled={sfx} />
      <Sfx name="riser" at={130} enabled={sfx} />
      <Sfx name="chime" at={205} enabled={sfx} />
      <Center gap={22}>
        <Label color={C.cyan}>Step 2</Label>
        <Title size={70} color={C.cyan} delay={4}>Retrieval</Title>
        <Card delay={20} color={C.amber} style={{ fontSize: 36, fontWeight: 700, padding: "18px 34px" }}>👤 "Refund policy কী?"</Card>
        <DownArrow delay={50} color={C.violet} height={50} />
        <Chip color={C.violet} mono delay={60}>[0.31, -0.52, 0.77 …]</Chip>
        <DownArrow delay={90} color={C.cyan} height={50} />
        <Card delay={100} color={C.cyan} style={{ width: 820, height: 380, padding: 0, position: "relative", overflow: "hidden" }}>
          {Array.from({ length: 20 }, (_, i) => {
            const x = ((i * 137) % 100) / 100;
            const y = ((i * 61 + 17) % 100) / 100;
            const top = TOP.has(i);
            const on = top ? hit : 0;
            return (
              <div key={i} style={{ position: "absolute", left: 40 + x * 720, top: 40 + y * 290, width: 26 + on * 14, height: 26 + on * 14, borderRadius: "50%", background: top && on > 0.5 ? C.amber : C.cyan, opacity: top ? 1 : 0.5 - on * 0.25, boxShadow: top && on > 0.5 ? `0 0 34px ${C.amber}` : `0 0 14px ${C.cyan}` }} />
            );
          })}
          <div style={{ position: "absolute", top: 0, bottom: 0, left: scan * 780, width: 6, background: C.cyan, boxShadow: `0 0 40px 10px ${C.cyan}88`, opacity: scan > 0 && scan < 1 ? 1 : 0 }} />
          <div style={{ position: "absolute", bottom: 12, right: 22, fontFamily: RAG_MONO, color: C.muted, fontSize: 24 }}>cosine similarity · frame {Math.floor(frame / 30)}s</div>
        </Card>
        <div style={{ opacity: hit, fontSize: 36, fontWeight: 800, color: C.amber }}>✅ Top 3 Relevant Chunks</div>
      </Center>
    </SceneShell>
  );
};

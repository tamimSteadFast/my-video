import React from "react";
import { useCurrentFrame } from "remotion";
import { C, RAG_DISPLAY, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title, useSpring } from "../ui";

export const S09Challenge: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 7) * 0.04;
  const cta = useSpring(190);
  return (
    <SceneShell duration={sceneDur(9)}>
      <Sfx name="riser" at={0} enabled={sfx} />
      <Sfx name="chime" at={20} enabled={sfx} />
      <Sfx name="pop" at={100} enabled={sfx} />
      <Sfx name="pop" at={115} enabled={sfx} />
      <Sfx name="pop" at={130} enabled={sfx} />
      <Sfx name="chime" at={190} enabled={sfx} />
      <Center gap={26}>
        <Label color={C.amber}>🏆 Challenge</Label>
        <Title size={76} color={C.amber} delay={4}>Build a PDF Q&A System</Title>
        <div style={{ display: "flex", gap: 16 }}>
          {["Python", "FastAPI", "ChromaDB"].map((t, i) => (
            <Chip key={t} delay={95 + i * 15} color={[C.cyan, C.green, C.violet][i]} size={36}>{t}</Chip>
          ))}
        </div>
        <Card delay={60} color={C.amber} style={{ width: 800, textAlign: "center", fontSize: 44, fontWeight: 800 }}>
          📄 PDF → ✂️ Chunks → 🧠 Vectors → 💬 Answer
        </Card>
        <div style={{ opacity: cta, transform: `scale(${(0.7 + 0.3 * cta) * pulse})`, padding: "26px 54px", borderRadius: 999, background: `linear-gradient(90deg, ${C.amber}, ${C.amberDeep})`, color: "#1a1000", fontFamily: RAG_DISPLAY, fontWeight: 800, fontSize: 46, boxShadow: `0 20px 60px ${C.amber}66`, marginTop: 20 }}>
          পারবে? কমেন্টে জানাও 💬
        </div>
      </Center>
    </SceneShell>
  );
};

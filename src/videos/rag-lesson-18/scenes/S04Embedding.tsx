import React from "react";
import { useCurrentFrame } from "remotion";
import { C, RAG_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, DownArrow, Label, SceneShell, Title, useSpring } from "../ui";

const VECS = [
  "[0.12, -0.83, 0.45 …]",
  "[0.91, 0.07, -0.33 …]",
  "[-0.24, 0.66, 0.18 …]",
];

export const S04Embedding: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const dots = Array.from({ length: 28 }, (_, i) => ({
    x: ((i * 137) % 100) / 100,
    y: ((i * 61 + 17) % 100) / 100,
    d: 230 + i * 4,
  }));
  return (
    <SceneShell duration={sceneDur(4)}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={60} enabled={sfx} />
      <Sfx name="click" at={160} enabled={sfx} />
      <Sfx name="chime" at={300} enabled={sfx} />
      <Center gap={20}>
        <Label color={C.violet}>Embedding</Label>
        <Title size={64} color={C.violet} delay={4}>Text → Vector</Title>
        <Chip color={C.green} delay={20}>Chunk</Chip>
        <DownArrow delay={40} color={C.violet} height={50} />
        <Card delay={55} color={C.violet} style={{ padding: "16px 34px", fontSize: 38, fontWeight: 800 }}>🧠 Embedding Model</Card>
        <DownArrow delay={85} color={C.violet} height={50} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {VECS.map((v, i) => (
            <VecRow key={v} v={v} delay={100 + i * 12} />
          ))}
        </div>
        <DownArrow delay={150} color={C.cyan} height={50} />
        <Card delay={165} color={C.cyan} style={{ width: 820, height: 330, padding: 0, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 14, left: 22, fontFamily: RAG_MONO, fontSize: 26, color: C.cyan, fontWeight: 700 }}>🛢️ Vector Database</div>
          {dots.map((p, i) => (
            <Dot key={i} x={p.x} y={p.y} delay={p.d} frame={frame} />
          ))}
        </Card>
      </Center>
    </SceneShell>
  );
};

const VecRow: React.FC<{ v: string; delay: number }> = ({ v, delay }) => {
  const s = useSpring(delay);
  return (
    <div style={{ opacity: s, transform: `translateX(${(1 - s) * 80}px)`, fontFamily: RAG_MONO, fontSize: 32, fontWeight: 700, color: C.violet, background: `${C.violet}1f`, border: `1.5px solid ${C.violet}`, borderRadius: 12, padding: "6px 26px" }}>
      {v}
    </div>
  );
};

const Dot: React.FC<{ x: number; y: number; delay: number; frame: number }> = ({ x, y, delay, frame }) => {
  const s = useSpring(delay);
  const pulse = 1 + Math.sin((frame + delay) / 10) * 0.15;
  return (
    <div style={{ position: "absolute", left: 30 + x * 760, top: 70 + y * 230, width: 22, height: 22, borderRadius: "50%", background: C.cyan, boxShadow: `0 0 20px ${C.cyan}`, opacity: s, transform: `scale(${s * pulse})` }} />
  );
};

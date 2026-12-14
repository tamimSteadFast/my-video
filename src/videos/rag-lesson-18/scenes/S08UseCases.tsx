import React from "react";
import { C, RAG_DISPLAY, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Label, SceneShell, useProgress, useSpring } from "../ui";

const CASES = [["📕", "PDF Chatbot"], ["🏢", "Company Knowledge Assistant"], ["🎧", "Customer Support Bot"], ["📖", "Documentation Assistant"]];

export const S08UseCases: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const warn = useSpring(250, { damping: 10, stiffness: 150, mass: 0.9 });
  const meter = useProgress(330, 430);
  return (
    <SceneShell duration={sceneDur(8)}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      {CASES.map((_, i) => (
        <Sfx key={i} name="pop" at={50 + i * 20} enabled={sfx} />
      ))}
      <Sfx name="riser" at={240} enabled={sfx} />
      <Sfx name="click" at={335} enabled={sfx} />
      <Center gap={18}>
        <Label color={C.green}>Use Cases</Label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, width: 880 }}>
          {CASES.map(([e, t], i) => (
            <Card key={t} delay={40 + i * 20} color={C.green} style={{ textAlign: "center", padding: 20 }}>
              <div style={{ fontSize: 64 }}>{e}</div>
              <div style={{ fontSize: 30, fontWeight: 800 }}>{t}</div>
            </Card>
          ))}
        </div>
        <div style={{ opacity: warn, transform: `scale(${0.6 + 0.4 * warn})`, width: 880 }}>
          <Card delay={250} color={C.red} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 44, fontWeight: 800, color: C.red, fontFamily: RAG_DISPLAY }}>⚠️ RAG ≠ Zero Hallucination</div>
            <div style={{ marginTop: 18, fontSize: 30, color: C.muted, fontWeight: 600 }}>Evaluate Retrieval & Answer Quality</div>
            <div style={{ marginTop: 18, height: 22, borderRadius: 11, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
              <div style={{ width: `${meter * 88}%`, height: "100%", background: `linear-gradient(90deg, ${C.amber}, ${C.green})` }} />
            </div>
          </Card>
        </div>
      </Center>
    </SceneShell>
  );
};

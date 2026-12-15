import React from "react";
import { C, CW_DISPLAY, CW_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title, WindowFrame, useSpring } from "../ui";

const BLOCKS = Array.from({ length: 18 }, (_, i) => i);

export const S05BigVsSmart: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(5);
  const vsSpring = useSpring(180);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={45} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="chime" at={240} enabled={sfx} />

      <Center gap={26}>
        <Label color={C.red} delay={0}>COMMON MYTH</Label>
        <Title size={64} delay={8}>
          Bigger Window <span style={{ color: C.red }}>≠</span> Smarter AI
        </Title>

        {/* Huge noisy window */}
        <WindowFrame color={C.muted} label="1,000,000 TOKENS" rightLabel="NOISY" delay={30} style={{ width: 860 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12 }}>
            {BLOCKS.map((idx) => {
              const isSignal = idx === 4 || idx === 13;
              const s = useSpring(40 + idx * 4);
              return (
                <div
                  key={idx}
                  style={{
                    opacity: s,
                    height: 44,
                    borderRadius: 10,
                    background: isSignal ? `${C.amber}33` : "rgba(255,255,255,0.06)",
                    border: `2px solid ${isSignal ? C.amber : "rgba(255,255,255,0.1)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: CW_MONO,
                    fontSize: 18,
                    fontWeight: 700,
                    color: isSignal ? C.amber : C.muted,
                    boxShadow: isSignal ? `0 0 20px ${C.amber}66` : "none",
                  }}
                >
                  {isSignal ? "KEY" : "•••"}
                </div>
              );
            })}
          </div>
        </WindowFrame>

        {/* Process vs Understand */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 860 }}>
          <Card delay={150} color={C.cyan} style={{ padding: "20px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: CW_MONO, fontSize: 22, color: C.cyan }}>CAPACITY</div>
              <div style={{ fontFamily: CW_DISPLAY, fontSize: 34, fontWeight: 700 }}>Process More Info</div>
            </div>
            <Chip color={C.cyan} mono delay={160} size={24}>INPUT</Chip>
          </Card>

          <div style={{ opacity: vsSpring, textAlign: "center", fontFamily: CW_MONO, fontWeight: 800, fontSize: 36, color: C.red }}>
            ≠
          </div>

          <Card delay={210} color={C.amber} style={{ padding: "20px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: CW_MONO, fontSize: 22, color: C.amber }}>INTELLIGENCE</div>
              <div style={{ fontFamily: CW_DISPLAY, fontSize: 34, fontWeight: 700 }}>Understand & Utilize</div>
            </div>
            <Chip color={C.amber} mono delay={225} size={24}>REASONING</Chip>
          </Card>
        </div>
      </Center>
    </SceneShell>
  );
};

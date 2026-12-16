import React from "react";
import { C, HE_BANGLA, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

export const S10Outro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(10);
  const bar = useProgress(90, 210);
  const outroSpring = useSpring(215, { damping: 12, stiffness: 130, mass: 0.9 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={45} enabled={sfx} />
      <Sfx name="pop" at={115} enabled={sfx} />
      <Sfx name="chime" at={220} enabled={sfx} />

      <Center gap={24}>
        <Label color={C.cyan} delay={0}>LEVEL UP YOUR AI SKILLS</Label>
        <Title size={68} color={C.text} delay={8}>
          Become an <span style={{ color: C.amber }}>AI Engineer</span>
        </Title>

        {/* Skill Evolution Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 860 }}>
          <Card
            delay={40}
            color={C.muted}
            tilt={3}
            style={{
              padding: "20px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 0.72,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 36 }}>💬</span>
              <div>
                <div style={{ fontFamily: HE_MONO, fontSize: 18, color: C.muted }}>LEVEL 1</div>
                <div style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 30, color: C.text }}>
                  Just Calling LLMs
                </div>
              </div>
            </div>
            <Chip color={C.muted} mono size={18}>BASICS</Chip>
          </Card>

          <Card
            delay={105}
            color={C.green}
            tilt={4}
            style={{
              padding: "24px 26px",
              border: `2.5px solid ${C.green}`,
              boxShadow: `0 0 48px ${C.green}40`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span style={{ fontSize: 40 }}>🚀</span>
                <div>
                  <div style={{ fontFamily: HE_MONO, fontSize: 18, color: C.green, letterSpacing: 2 }}>
                    LEVEL 2 • AI ENGINEERING
                  </div>
                  <div style={{ fontFamily: HE_DISPLAY, fontWeight: 800, fontSize: 32, color: C.text }}>
                    Building Reliable AI Agents
                  </div>
                </div>
              </div>
              <Chip color={C.green} mono size={18}>PRO ✓</Chip>
            </div>
            <div
              style={{
                height: 12,
                borderRadius: 999,
                background: "rgba(255,255,255,0.1)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${bar * 100}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${C.cyan}, ${C.green}, ${C.amber})`,
                  boxShadow: `0 0 18px ${C.green}`,
                }}
              />
            </div>
          </Card>
        </div>

        {/* Branded Bangla Outro */}
        <div
          style={{
            opacity: outroSpring,
            transform: `scale(${0.82 + 0.18 * outroSpring})`,
            textAlign: "center",
            marginTop: 12,
          }}
        >
          <div
            style={{
              fontFamily: HE_BANGLA,
              fontWeight: 700,
              fontSize: 44,
              color: C.amber,
              textShadow: `0 0 36px ${C.amber}66`,
            }}
          >
            পরবর্তী ভিডিওতে আবার দেখা হবে!
          </div>
          <div
            style={{
              fontFamily: HE_MONO,
              fontWeight: 700,
              fontSize: 22,
              color: C.cyan,
              letterSpacing: 3,
              marginTop: 8,
            }}
          >
            LESSON 23 • HARNESS ENGINEERING
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { useCurrentFrame } from "remotion";
import { C, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, HarnessFrame, Label, SceneShell, useSpring } from "../ui";

const PIPELINE = [
  { id: 1, label: "01 • WRITE CODE", detail: "Generated src/auth/jwt.ts", at: 120, color: C.cyan, icon: "💻" },
  { id: 2, label: "02 • RUN TESTS", detail: "npm test → 1 failed (JWT expiry)", at: 195, color: C.amber, icon: "🧪" },
  { id: 3, label: "03 • FIND & FIX ERROR", detail: '- expiresIn: 0  →  + expiresIn: "15m"', at: 265, color: C.violet, icon: "🔧" },
  { id: 4, label: "04 • RE-RUN & VERIFY", detail: "12/12 Auth Tests Passed ✓", at: 335, color: C.green, icon: "✅" },
];

export const S08AuthAgentExample: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(8);
  const done = frame >= 340;
  const harnessBadge = useSpring(375);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={50} enabled={sfx} />
      <Sfx name="pop" at={122} enabled={sfx} />
      <Sfx name="click" at={198} enabled={sfx} />
      <Sfx name="pop" at={268} enabled={sfx} />
      <Sfx name="chime" at={340} enabled={sfx} />

      <Center gap={20}>
        <Label color={C.cyan} delay={0}>REAL-WORLD EXAMPLE</Label>

        {/* User Prompt Bubble */}
        <Card
          delay={30}
          color={C.amber}
          tilt={4}
          style={{
            width: 860,
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontFamily: HE_MONO, fontSize: 18, color: C.amber, letterSpacing: 2 }}>
              👤 USER PROMPT
            </div>
            <div style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 32, color: C.text, marginTop: 4 }}>
              "Build an Authentication System"
            </div>
          </div>
          <Chip color={C.cyan} mono size={19}>CODING AGENT</Chip>
        </Card>

        {/* Live Agent Execution Harness */}
        <HarnessFrame
          color={done ? C.green : C.cyan}
          label="AI CODING AGENT • HARNESS PIPELINE"
          rightLabel={done ? "RELIABLE BUILD ✓" : "EXECUTING..."}
          rightColor={done ? C.green : C.amber}
          delay={85}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {PIPELINE.map((step) => {
              const sp = useSpring(step.at);
              const reached = frame >= step.at;
              return (
                <div
                  key={step.id}
                  style={{
                    opacity: reached ? sp : 0.25,
                    transform: `translateY(${reached ? (1 - sp) * 20 : 0}px)`,
                    padding: "14px 18px",
                    borderRadius: 16,
                    background: reached ? `${step.color}16` : "rgba(255,255,255,0.03)",
                    border: `1.5px solid ${reached ? step.color : C.border}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <span style={{ fontSize: 34 }}>{step.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: HE_MONO, fontWeight: 700, fontSize: 21, color: step.color }}>
                      {step.label}
                    </div>
                    <div style={{ fontFamily: HE_MONO, fontSize: 21, color: C.text, marginTop: 4 }}>
                      {step.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </HarnessFrame>

        <div
          style={{
            opacity: harnessBadge,
            transform: `scale(${0.75 + 0.25 * harnessBadge})`,
            padding: "14px 28px",
            borderRadius: 999,
            background: "rgba(52,211,153,0.16)",
            border: `2px solid ${C.green}`,
            boxShadow: `0 0 36px ${C.green}44`,
            fontFamily: HE_MONO,
            fontWeight: 700,
            fontSize: 24,
            color: C.green,
          }}
        >
          🛡️ MADE RELIABLE BY THE HARNESS
        </div>
      </Center>
    </SceneShell>
  );
};

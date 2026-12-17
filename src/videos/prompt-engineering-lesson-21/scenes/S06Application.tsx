import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, PE_BANGLA, PE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SceneShell, Title, useSpring } from "../ui";

const RULES = [
  {
    tag: "01 • ALLOWED SCOPE",
    title: "কী ধরনের প্রশ্নের উত্তর দেবে",
    detail: "Answer only Order, Billing & Product Support queries",
    color: C.cyan,
    delay: 95,
  },
  {
    tag: "02 • KNOWLEDGE SOURCE",
    title: "কোন Information ব্যবহার করবে",
    detail: "Use verified Help Center & Policy docs only",
    color: C.violet,
    delay: 185,
  },
  {
    tag: "03 • FALLBACK RULE",
    title: "Information না থাকলে কী করবে",
    detail: "Never guess → Politely escalate to Human Support",
    color: C.amber,
    delay: 275,
  },
];

const RuleRow: React.FC<(typeof RULES)[number]> = ({ tag, title, detail, color, delay }) => {
  const s = useSpring(delay);
  return (
    <Card
      delay={delay}
      color={color}
      tilt={3}
      style={{
        opacity: s,
        padding: "16px 20px",
        background: "rgba(255,255,255,0.04)",
        borderLeft: `5px solid ${color}`,
      }}
    >
      <div style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 18, color, marginBottom: 4 }}>{tag}</div>
      <div style={{ fontFamily: PE_BANGLA, fontWeight: 700, fontSize: 27, color: C.text }}>{title}</div>
      <div
        style={{
          fontFamily: PE_MONO,
          fontSize: 19,
          color: C.muted,
          marginTop: 6,
          background: "rgba(0,0,0,0.35)",
          padding: "8px 12px",
          borderRadius: 10,
        }}
      >
        {detail}
      </div>
    </Card>
  );
};

export const S06Application: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(6); // 510f (17s)

  const controlProg = interpolate(frame, [355, 425], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const statusSpring = useSpring(370);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={96} enabled={sfx} />
      <Sfx name="pop" at={186} enabled={sfx} />
      <Sfx name="pop" at={276} enabled={sfx} />
      <Sfx name="chime" at={372} enabled={sfx} />

      <Center gap={18}>
        <Chip color={C.cyan} mono>
          REAL-WORLD APPLICATION
        </Chip>

        <Title color={C.text} delay={8} size={46}>
          AI Customer Support System
        </Title>

        <ConsoleFrame
          color={C.cyan}
          label="SYSTEM INSTRUCTIONS"
          rightLabel="BEHAVIOUR GUARDRAILS"
          delay={22}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {RULES.map((r) => (
              <RuleRow key={r.tag} {...r} />
            ))}

            {/* Behaviour Control Meter */}
            <div
              style={{
                opacity: statusSpring,
                padding: "14px 18px",
                borderRadius: 16,
                background: "rgba(52, 211, 153, 0.12)",
                border: `2px solid ${C.green}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 19, color: C.green }}>
                  ✓ APPLICATION BEHAVIOUR CONTROLLED
                </span>
                <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 19, color: C.text }}>
                  {Math.round(controlProg * 100)}%
                </span>
              </div>
              <div style={{ height: 10, borderRadius: 999, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${controlProg * 100}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${C.cyan}, ${C.green})`,
                  }}
                />
              </div>
            </div>
          </div>
        </ConsoleFrame>
      </Center>
    </SceneShell>
  );
};

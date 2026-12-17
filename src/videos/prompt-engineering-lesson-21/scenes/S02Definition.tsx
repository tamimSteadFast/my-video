import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, PE_BANGLA, PE_DISPLAY, PE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SceneShell, Title, useSpring } from "../ui";

const OUTPUT_BADGES = [
  { label: "Accurate", sub: "সঠিক তথ্য", color: C.green, delay: 235 },
  { label: "Relevant", sub: "প্রাসঙ্গিক", color: C.cyan, delay: 265 },
  { label: "Useful", sub: "কার্যকর", color: C.amber, delay: 295 },
];

const OutputBadge: React.FC<(typeof OUTPUT_BADGES)[number]> = ({ label, sub, color, delay }) => {
  const bs = useSpring(delay);
  return (
    <div
      style={{
        opacity: bs,
        transform: `translateY(${(1 - bs) * 24}px) scale(${0.88 + 0.12 * bs})`,
        background: `${color}18`,
        border: `2px solid ${color}`,
        borderRadius: 18,
        padding: "14px 12px",
        textAlign: "center",
      }}
    >
      <div style={{ fontFamily: PE_DISPLAY, fontWeight: 800, fontSize: 27, color }}>✓ {label}</div>
      <div style={{ fontFamily: PE_BANGLA, fontWeight: 600, fontSize: 22, color: C.text, marginTop: 4 }}>{sub}</div>
    </div>
  );
};

export const S02Definition: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(2); // 390f (13s)

  const instrSpring = useSpring(45);
  const ctxSpring = useSpring(90);
  const llmSpring = useSpring(140, { damping: 12, stiffness: 120, mass: 1 });
  const flowProg = interpolate(frame, [130, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringRot = frame * 1.6;

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={48} enabled={sfx} />
      <Sfx name="pop" at={92} enabled={sfx} />
      <Sfx name="click" at={142} enabled={sfx} />
      <Sfx name="chime" at={238} enabled={sfx} />

      <Center gap={20}>
        <Chip color={C.cyan} mono>
          WHAT IS PROMPT ENGINEERING?
        </Chip>

        <Title color={C.text} delay={8} size={46}>
          LLM-কে সঠিক দিকনির্দেশনা দেওয়ার প্রক্রিয়া
        </Title>

        <ConsoleFrame
          color={C.cyan}
          label="PROMPT PIPELINE"
          rightLabel="LLM ENGINE"
          delay={16}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
            {/* Inputs Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: "100%" }}>
              <Card
                delay={45}
                color={C.cyan}
                tilt={4}
                style={{
                  opacity: instrSpring,
                  padding: "18px 20px",
                  background: "rgba(34, 211, 238, 0.1)",
                  border: `2px solid ${C.cyan}`,
                }}
              >
                <div style={{ fontFamily: PE_MONO, fontSize: 18, color: C.cyan, fontWeight: 700 }}>INPUT 01</div>
                <div style={{ fontFamily: PE_DISPLAY, fontSize: 32, fontWeight: 800, color: C.text, marginTop: 4 }}>
                  Instruction
                </div>
                <div style={{ fontFamily: PE_BANGLA, fontSize: 22, color: C.muted, marginTop: 4 }}>
                  নির্দিষ্ট নির্দেশনা
                </div>
              </Card>

              <Card
                delay={90}
                color={C.violet}
                tilt={4}
                style={{
                  opacity: ctxSpring,
                  padding: "18px 20px",
                  background: "rgba(167, 139, 250, 0.1)",
                  border: `2px solid ${C.violet}`,
                }}
              >
                <div style={{ fontFamily: PE_MONO, fontSize: 18, color: C.violet, fontWeight: 700 }}>INPUT 02</div>
                <div style={{ fontFamily: PE_DISPLAY, fontSize: 32, fontWeight: 800, color: C.text, marginTop: 4 }}>
                  Context
                </div>
                <div style={{ fontFamily: PE_BANGLA, fontSize: 22, color: C.muted, marginTop: 4 }}>
                  প্রাসঙ্গিক তথ্য
                </div>
              </Card>
            </div>

            {/* Animated SVG Flow Connectors */}
            <svg width="780" height="72" viewBox="0 0 780 72" style={{ overflow: "visible" }}>
              <path
                d="M 190 0 C 190 36, 390 26, 390 68"
                fill="none"
                stroke={C.cyan}
                strokeWidth="3.5"
                strokeDasharray="160"
                strokeDashoffset={160 * (1 - flowProg)}
              />
              <path
                d="M 590 0 C 590 36, 390 26, 390 68"
                fill="none"
                stroke={C.violet}
                strokeWidth="3.5"
                strokeDasharray="160"
                strokeDashoffset={160 * (1 - flowProg)}
              />
            </svg>

            {/* Central LLM Core */}
            <div
              style={{
                opacity: llmSpring,
                transform: `scale(${0.8 + 0.2 * llmSpring})`,
                position: "relative",
                width: 260,
                height: 110,
                borderRadius: 24,
                background: "linear-gradient(135deg, rgba(34,211,238,0.18), rgba(167,139,250,0.18))",
                border: `2.5px solid ${C.amber}`,
                boxShadow: `0 0 42px ${C.amber}33`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: 34,
                  height: 34,
                  top: -17,
                  borderRadius: "50%",
                  border: `2.5px dashed ${C.amber}`,
                  background: C.bg,
                  transform: `rotate(${ringRot}deg)`,
                }}
              />
              <div style={{ fontFamily: PE_DISPLAY, fontWeight: 800, fontSize: 34, color: C.amber }}>LLM</div>
              <div style={{ fontFamily: PE_MONO, fontSize: 16, color: C.muted, letterSpacing: 1.5 }}>
                LARGE LANGUAGE MODEL
              </div>
            </div>

            {/* Downward Arrow */}
            <div style={{ fontFamily: PE_MONO, fontSize: 28, color: C.green, opacity: flowProg }}>↓</div>

            {/* 3 Output Badges */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, width: "100%" }}>
              {OUTPUT_BADGES.map((b) => (
                <OutputBadge key={b.label} {...b} />
              ))}
            </div>
          </div>
        </ConsoleFrame>
      </Center>
    </SceneShell>
  );
};

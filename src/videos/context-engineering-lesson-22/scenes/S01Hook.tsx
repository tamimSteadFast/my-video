import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, CE_BANGLA, CE_DISPLAY, CE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SceneShell, Title, useSpring } from "../ui";

export const S01Hook: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(1); // 450f (15s)

  const promptOnlySpring = useSpring(45);
  const weakOutSpring = useSpring(130);
  const shiftPhase = frame >= 225;
  const infoSpring = useSpring(235);
  const structSpring = useSpring(275);
  const beamProgress = interpolate(frame, [260, 325], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroSpring = useSpring(320, { damping: 12, stiffness: 120, mass: 1 });
  const subSpring = useSpring(345);

  const pulse = 0.7 + 0.3 * Math.sin(frame / 10);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={48} enabled={sfx} />
      <Sfx name="click" at={132} enabled={sfx} />
      <Sfx name="pop" at={238} enabled={sfx} />
      <Sfx name="pop" at={278} enabled={sfx} />
      <Sfx name="riser" at={290} enabled={sfx} />
      <Sfx name="chime" at={322} enabled={sfx} />

      <Center gap={20}>
        <Chip color={shiftPhase ? C.amber : C.cyan} mono>
          {shiftPhase ? "BEYOND PROMPTING" : "AI ENGINEERING • CORE SKILL"}
        </Chip>

        <Title size={56} delay={8}>
          Context Engineering
        </Title>

        <ConsoleFrame
          color={shiftPhase ? C.amber : C.cyan}
          label="AI MODEL INPUT PIPELINE"
          rightLabel={shiftPhase ? "STRUCTURED" : "PROMPT ONLY"}
          delay={16}
          style={{ width: 850 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Prompt Only vs Weak Output */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div
                style={{
                  opacity: promptOnlySpring * (shiftPhase ? 0.42 : 1),
                  transform: `translateY(${(1 - promptOnlySpring) * 20}px)`,
                  background: "rgba(34, 211, 238, 0.1)",
                  border: `1.5px solid ${shiftPhase ? C.muted : C.cyan}`,
                  borderRadius: 18,
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontFamily: CE_MONO, fontSize: 18, color: C.cyan, marginBottom: 6 }}>INPUT</div>
                <div style={{ fontFamily: CE_DISPLAY, fontWeight: 700, fontSize: 26, color: C.text }}>
                  Just a Prompt
                </div>
                <div style={{ fontFamily: CE_BANGLA, fontSize: 22, color: C.muted, marginTop: 4 }}>
                  শুধু Prompt দিলেই হবে না
                </div>
              </div>

              <div
                style={{
                  opacity: weakOutSpring * (shiftPhase ? 0.42 : 1),
                  transform: `scale(${0.88 + 0.12 * weakOutSpring})`,
                  background: "rgba(251, 113, 133, 0.12)",
                  border: `1.5px solid ${C.red}`,
                  borderRadius: 18,
                  padding: "16px 18px",
                }}
              >
                <div style={{ fontFamily: CE_MONO, fontSize: 18, color: C.red, marginBottom: 6 }}>
                  ⚠ RESULT
                </div>
                <div style={{ fontFamily: CE_DISPLAY, fontWeight: 700, fontSize: 25, color: C.text }}>
                  Generic / Incomplete
                </div>
                <div style={{ fontFamily: CE_BANGLA, fontSize: 22, color: C.muted, marginTop: 4 }}>
                  নির্ভরযোগ্য উত্তর নয়
                </div>
              </div>
            </div>

            {/* Required Two Pillars */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div
                style={{
                  opacity: infoSpring,
                  transform: `translateY(${(1 - infoSpring) * 26}px) scale(${0.92 + 0.08 * infoSpring})`,
                  background: "rgba(34, 211, 238, 0.14)",
                  border: `2px solid ${C.cyan}`,
                  borderRadius: 18,
                  padding: "16px 18px",
                  boxShadow: `0 0 28px ${C.cyan}2A`,
                }}
              >
                <div style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 18, color: C.cyan }}>
                  01 • ACCURATE DATA
                </div>
                <div style={{ fontFamily: CE_DISPLAY, fontWeight: 800, fontSize: 27, color: C.text, marginTop: 6 }}>
                  Right Information
                </div>
                <div style={{ fontFamily: CE_BANGLA, fontSize: 22, color: C.muted, marginTop: 4 }}>
                  সঠিক Information
                </div>
              </div>

              <div
                style={{
                  opacity: structSpring,
                  transform: `translateY(${(1 - structSpring) * 26}px) scale(${0.92 + 0.08 * structSpring})`,
                  background: "rgba(251, 191, 36, 0.14)",
                  border: `2px solid ${C.amber}`,
                  borderRadius: 18,
                  padding: "16px 18px",
                  boxShadow: `0 0 28px ${C.amber}2A`,
                }}
              >
                <div style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 18, color: C.amber }}>
                  02 • ARCHITECTURE
                </div>
                <div style={{ fontFamily: CE_DISPLAY, fontWeight: 800, fontSize: 27, color: C.text, marginTop: 6 }}>
                  Structured Context
                </div>
                <div style={{ fontFamily: CE_BANGLA, fontSize: 22, color: C.muted, marginTop: 4 }}>
                  গোছানো Context কাঠামো
                </div>
              </div>
            </div>

            {/* Energy Beam to Model */}
            <div style={{ height: 30, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div
                style={{
                  width: `${beamProgress * 100}%`,
                  height: 4,
                  borderRadius: 99,
                  background: `linear-gradient(90deg, ${C.cyan}, ${C.amber}, ${C.green})`,
                  boxShadow: `0 0 18px ${C.amber}`,
                }}
              />
            </div>
          </div>
        </ConsoleFrame>

        {/* Hero Reveal */}
        <Card
          delay={320}
          color={C.green}
          style={{
            width: 850,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: heroSpring,
          }}
        >
          <div>
            <div style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 19, color: C.green, letterSpacing: 2 }}>
              ● ENGINE READY
            </div>
            <div style={{ fontFamily: CE_DISPLAY, fontWeight: 800, fontSize: 34, color: C.text, marginTop: 4 }}>
              Context Engineering
            </div>
          </div>
          <div
            style={{
              opacity: subSpring,
              padding: "10px 20px",
              borderRadius: 14,
              background: `${C.green}22`,
              border: `1.5px solid ${C.green}`,
              fontFamily: CE_MONO,
              fontWeight: 700,
              fontSize: 22,
              color: C.green,
              boxShadow: `0 0 ${18 * pulse}px ${C.green}55`,
            }}
          >
            INFO + STRUCTURE
          </div>
        </Card>
      </Center>
    </SceneShell>
  );
};

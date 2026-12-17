import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, PE_BANGLA, PE_DISPLAY, PE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SceneShell, Title, useSpring } from "../ui";

export const S01Hook: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(1); // 390f (13s)

  const promptSpring = useSpring(10);
  const goodSpring = useSpring(75);
  const badSpring = useSpring(155);
  const revealPhase = frame >= 240;
  const beamProgress = interpolate(frame, [245, 310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroSpring = useSpring(295, { damping: 12, stiffness: 120, mass: 1 });
  const subSpring = useSpring(318);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={14} enabled={sfx} />
      <Sfx name="pop" at={78} enabled={sfx} />
      <Sfx name="click" at={158} enabled={sfx} />
      <Sfx name="riser" at={265} enabled={sfx} />
      <Sfx name="chime" at={298} enabled={sfx} />

      <Center gap={20}>
        <Chip color={revealPhase ? C.amber : C.cyan} mono>
          {revealPhase ? "THE MISSING LINK" : "CHATGPT / LLM MYSTERY"}
        </Chip>

        <ConsoleFrame
          color={revealPhase ? C.amber : C.cyan}
          label="AI CHAT INTERFACE"
          rightLabel={revealPhase ? "PROMPT ENGINEERED" : "SAME QUESTION"}
          delay={6}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* User Prompt Bubble */}
            <div
              style={{
                opacity: promptSpring,
                transform: `translateY(${(1 - promptSpring) * 20}px)`,
                alignSelf: "flex-end",
                background: "rgba(34, 211, 238, 0.14)",
                border: `1.5px solid ${C.cyan}`,
                borderRadius: "20px 20px 4px 20px",
                padding: "14px 20px",
                maxWidth: "85%",
              }}
            >
              <div style={{ fontFamily: PE_MONO, fontSize: 18, color: C.cyan, marginBottom: 4 }}>USER PROMPT</div>
              <div style={{ fontFamily: PE_BANGLA, fontWeight: 600, fontSize: 27, color: C.text }}>
                &ldquo;একই প্রশ্ন...&rdquo; (Same Question)
              </div>
            </div>

            {/* Split Outcomes */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div
                style={{
                  opacity: goodSpring,
                  transform: `scale(${0.86 + 0.14 * goodSpring})`,
                  background: "rgba(52, 211, 153, 0.12)",
                  border: `2px solid ${C.green}`,
                  borderRadius: 18,
                  padding: "16px 18px",
                  boxShadow: `0 0 28px ${C.green}22`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 24, color: C.green }}>✓</span>
                  <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 20, color: C.green }}>
                    GOOD OUTPUT
                  </span>
                </div>
                <div style={{ fontFamily: PE_BANGLA, fontWeight: 600, fontSize: 25, color: C.text }}>
                  ভালো ও সঠিক উত্তর
                </div>
                <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ height: 7, width: "92%", borderRadius: 4, background: `${C.green}66` }} />
                  <div style={{ height: 7, width: "74%", borderRadius: 4, background: `${C.green}44` }} />
                </div>
              </div>

              <div
                style={{
                  opacity: badSpring,
                  transform: `scale(${0.86 + 0.14 * badSpring})`,
                  background: "rgba(251, 113, 133, 0.12)",
                  border: `2px solid ${C.red}`,
                  borderRadius: 18,
                  padding: "16px 18px",
                  boxShadow: `0 0 28px ${C.red}22`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 24, color: C.red }}>✕</span>
                  <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 20, color: C.red }}>
                    IRRELEVANT
                  </span>
                </div>
                <div style={{ fontFamily: PE_BANGLA, fontWeight: 600, fontSize: 25, color: C.text }}>
                  অপ্রাসঙ্গিক উত্তর
                </div>
                <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ height: 7, width: "85%", borderRadius: 4, background: `${C.red}55` }} />
                  <div style={{ height: 7, width: "52%", borderRadius: 4, background: `${C.red}33` }} />
                </div>
              </div>
            </div>

            {/* Calibration Progress Bar */}
            <Card
              delay={235}
              color={C.amber}
              tilt={0}
              style={{
                padding: "14px 20px",
                background: "rgba(251, 191, 36, 0.12)",
                border: `2px solid ${C.amber}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 19, color: C.amber }}>
                  WHY THIS HAPPENS
                </span>
                <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 19, color: C.cyan }}>
                  {Math.round(beamProgress * 100)}% DECODED
                </span>
              </div>
              <div style={{ height: 10, borderRadius: 999, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${beamProgress * 100}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${C.cyan}, ${C.amber})`,
                    boxShadow: `0 0 14px ${C.amber}`,
                  }}
                />
              </div>
            </Card>
          </div>
        </ConsoleFrame>

        <div
          style={{
            opacity: heroSpring,
            transform: `scale(${0.74 + 0.26 * heroSpring})`,
            textAlign: "center",
            marginTop: 4,
          }}
        >
          <div
            style={{
              fontFamily: PE_DISPLAY,
              fontWeight: 800,
              fontSize: 74,
              lineHeight: 1.08,
              color: C.amber,
              textShadow: `0 0 54px ${C.amber}88`,
            }}
          >
            Prompt Engineering
          </div>
          <div style={{ opacity: subSpring, marginTop: 6 }}>
            <Title color={C.text} delay={318} size={31}>
              Guiding AI to the Right Output
            </Title>
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

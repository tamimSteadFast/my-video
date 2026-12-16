import React from "react";
import { useCurrentFrame } from "remotion";
import { C, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, HarnessFrame, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

const CHECKS = [
  { name: "Unit Tests", icon: "🧪", failMsg: "FAIL (1 Error)", passMsg: "PASS (18/18) ✓", color: C.cyan },
  { name: "Linters", icon: "🔍", failMsg: "2 Warnings", passMsg: "0 Errors ✓", color: C.amber },
  { name: "Evals", icon: "📊", failMsg: "Score: 61%", passMsg: "Score: 98% ✓", color: C.violet },
];

export const S07FeedbackMechanism: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(7);

  // Phase 1 (75..205): Run checks & find error
  // Phase 2 (205..285): Feedback loop routes error back to Agent
  // Phase 3 (285..end): Second pass all green
  const pass1 = useProgress(75, 175);
  const isErrorPhase = frame >= 165 && frame < 285;
  const isFixedPhase = frame >= 285;
  const fixSpring = useSpring(210);
  const pass2 = useProgress(285, 345);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={80} enabled={sfx} />
      <Sfx name="pop" at={115} enabled={sfx} />
      <Sfx name="click" at={170} enabled={sfx} />
      <Sfx name="riser" at={225} enabled={sfx} />
      <Sfx name="chime" at={290} enabled={sfx} />

      <Center gap={22}>
        <Label color={C.green} delay={0}>COMPONENT 05</Label>
        <Title size={68} color={C.text} delay={8}>
          Feedback <span style={{ color: C.green }}>Mechanism</span>
        </Title>

        <HarnessFrame
          color={isErrorPhase ? C.red : isFixedPhase ? C.green : C.cyan}
          label="AUTOMATED VERIFICATION SUITE"
          rightLabel={isFixedPhase ? "ALL PASSED ✓" : isErrorPhase ? "ERROR DETECTED" : "VERIFYING..."}
          rightColor={isFixedPhase ? C.green : isErrorPhase ? C.red : C.amber}
          delay={45}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {CHECKS.map((chk, i) => {
              const barPct = isFixedPhase ? pass2 * 100 : Math.min(100, pass1 * 125 - i * 15);
              const barColor = isFixedPhase ? C.green : isErrorPhase ? C.red : chk.color;
              const statusText = isFixedPhase
                ? chk.passMsg
                : isErrorPhase
                  ? chk.failMsg
                  : "RUNNING...";
              return (
                <div
                  key={chk.name}
                  style={{
                    padding: "16px 20px",
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.04)",
                    border: `1.5px solid ${barColor}66`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 32 }}>{chk.icon}</span>
                      <span style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 30, color: C.text }}>
                        {chk.name}
                      </span>
                    </div>
                    <span style={{ fontFamily: HE_MONO, fontWeight: 700, fontSize: 22, color: barColor }}>
                      {statusText}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 10,
                      borderRadius: 999,
                      background: "rgba(255,255,255,0.1)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.max(0, barPct)}%`,
                        height: "100%",
                        background: barColor,
                        boxShadow: `0 0 14px ${barColor}`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </HarnessFrame>

        {/* Feedback Self-Correction Loop Banner */}
        <Card
          delay={205}
          color={isFixedPhase ? C.green : C.amber}
          tilt={0}
          style={{
            width: 860,
            padding: "20px 26px",
            opacity: fixSpring,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 38 }}>{isFixedPhase ? "✅" : "🔁"}</span>
            <div>
              <div
                style={{
                  fontFamily: HE_DISPLAY,
                  fontWeight: 700,
                  fontSize: 28,
                  color: isFixedPhase ? C.green : C.amber,
                }}
              >
                {isFixedPhase ? "Error Fixed Automatically" : "Feeding Error Back to Agent..."}
              </div>
              <div style={{ fontFamily: HE_MONO, fontSize: 19, color: C.muted }}>
                {isFixedPhase
                  ? "Verified via Tests + Linters + Evals"
                  : "Trace → Agent Loop → Regenerate Patch"}
              </div>
            </div>
          </div>
          <Chip color={isFixedPhase ? C.green : C.amber} mono size={19}>
            {isFixedPhase ? "VERIFIED" : "RETRY #2"}
          </Chip>
        </Card>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, COT31_BANGLA, COT31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  DevBadge,
  FlowConnector,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S02DirectVsSteps: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(2); // 162 frames (5.41s)

  // Beat 1 (0.00s - 2.40s, f0..72): "এখানে AI-কে সরাসরি উত্তর না দিয়ে"
  const strikeShake =
    frame >= 20 && frame < 30 ? Math.sin((frame - 20) * 2.5) * 6 : 0;

  // Beat 2 (2.40s - 5.41s, f72..162): "সমস্যাটিকে ছোট ছোট ধাপে সমাধান করতে বলা হয়।"
  const showSteps = frame >= 68;
  const step1 = springAt(frame, fps, 76, SNAPPY);
  const step2 = springAt(frame, fps, 94, SNAPPY);
  const step3 = springAt(frame, fps, 112, SNAPPY);
  const ansS = springAt(frame, fps, 132, PUNCH);

  return (
    <SceneShell duration={dur} direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={20} enabled={sfx} />
      <Sfx name="pop" at={74} enabled={sfx} />
      <Sfx name="click" at={94} enabled={sfx} />
      <Sfx name="chime" at={132} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge label="HOW CoT WORKS" accent={C.cyan} delay={2} />

        {/* Top card: Direct Answer (Warn / Crossed Out) */}
        <div style={{ transform: `translateX(${strikeShake}px)` }}>
          <Card
            accent={C.red}
            delay={6}
            highlighted={!showSteps}
            style={{
              opacity: showSteps ? 0.58 : 1,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontFamily: COT31_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: C.red,
                  letterSpacing: 1.5,
                }}
              >
                ✕ DIRECT ANSWER
              </span>
              <span
                style={{
                  fontFamily: COT31_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.yellow,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: `${C.yellow}1F`,
                  border: `1.5px solid ${C.yellow}88`,
                }}
              >
                SKIPS LOGIC
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 20px",
                borderRadius: 18,
                background: "rgba(5, 9, 22, 0.85)",
                border: `1.5px solid ${C.red}66`,
              }}
            >
              <span
                style={{
                  fontFamily: COT31_MONO,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                Problem
              </span>
              <span
                style={{
                  fontFamily: COT31_MONO,
                  fontSize: 34,
                  fontWeight: 800,
                  color: C.red,
                }}
              >
                ──✕──▶
              </span>
              <span
                style={{
                  fontFamily: COT31_MONO,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.yellow,
                }}
              >
                Guess
              </span>
            </div>
          </Card>
        </div>

        <FlowConnector
          height={54}
          color={C.cyan}
          fromFrame={62}
          label="INSTEAD: STEP-BY-STEP"
        />

        {/* Bottom card: Chain-of-Thought Step-by-Step Breakdown */}
        <Card accent={C.cyan} delay={68} highlighted={showSteps}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontFamily: COT31_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 1.5,
              }}
            >
              ✓ CHAIN-OF-THOUGHT
            </span>
            <span
              style={{
                fontFamily: COT31_BANGLA,
                fontSize: 22,
                fontWeight: 700,
                color: C.purple,
              }}
            >
              ছোট ছোট ধাপ
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              {
                step: "Step 1",
                desc: "Understand inputs",
                s: step1,
                color: C.cyan,
              },
              {
                step: "Step 2",
                desc: "Compute intermediate logic",
                s: step2,
                color: C.purple,
              },
              {
                step: "Step 3",
                desc: "Combine & verify",
                s: step3,
                color: C.cyan,
              },
            ].map((row) => (
              <div
                key={row.step}
                style={{
                  opacity: row.s,
                  transform: `translateX(${(1 - row.s) * 28}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "14px 18px",
                  borderRadius: 16,
                  background: "rgba(5, 9, 22, 0.88)",
                  border: `1.5px solid ${row.color}88`,
                }}
              >
                <span
                  style={{
                    fontFamily: COT31_MONO,
                    fontSize: 26,
                    fontWeight: 800,
                    color: row.color,
                    minWidth: 108,
                  }}
                >
                  {row.step}
                </span>
                <span
                  style={{
                    fontFamily: COT31_MONO,
                    fontSize: 28,
                    fontWeight: 600,
                    color: C.text,
                  }}
                >
                  {row.desc}
                </span>
              </div>
            ))}

            {/* Final Verified Answer pill */}
            <div
              style={{
                opacity: ansS,
                transform: `scale(${0.9 + ansS * 0.1})`,
                marginTop: 4,
                padding: "14px 20px",
                borderRadius: 16,
                background: `${C.green}1E`,
                border: `2px solid ${C.green}`,
                fontFamily: COT31_MONO,
                fontSize: 32,
                fontWeight: 800,
                color: C.green,
                textAlign: "center",
              }}
            >
              ✓ Accurate Final Answer
            </div>
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

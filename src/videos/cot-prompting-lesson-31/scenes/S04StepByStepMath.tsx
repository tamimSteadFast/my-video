import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, COT31_BANGLA, COT31_DISPLAY, COT31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  CodeWindow,
  DevBadge,
  FlowConnector,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S04StepByStepMath: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(4); // 208 frames (6.94s)

  // Beat 1 (0.00s - 3.18s, f0..95): "একশ বিশের পঁচিশ শতাংশ মানে ত্রিশ ডলার।"
  const step1Ans = springAt(frame, fps, 48, PUNCH);

  // Beat 2 (3.18s - 6.94s, f95..208): "এবার মূল দাম থেকে ত্রিশ বাদ দিলে থাকে নব্বই ডলার।"
  const showStep2 = frame >= 95;
  const step2Card = springAt(frame, fps, 96, SNAPPY);
  const finalAns = springAt(frame, fps, 152, PUNCH);

  return (
    <SceneShell duration={dur} direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={18} enabled={sfx} />
      <Sfx name="chime" at={48} enabled={sfx} />
      <Sfx name="pop" at={96} enabled={sfx} />
      <Sfx name="chime" at={152} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <DevBadge label="STEP-BY-STEP MATH" accent={C.cyan} delay={2} />

        {/* Step 1: 120 * 25% = $30 */}
        <CodeWindow
          filename="cot_steps.log"
          statusLabel={frame >= 48 ? "✓ STEP 1 DONE" : "COMPUTING"}
          statusColor={frame >= 48 ? C.green : C.cyan}
          accent={frame < 95 ? C.cyan : C.green}
          delay={6}
        >
          <div
            style={{
              fontFamily: COT31_MONO,
              fontSize: 36,
              fontWeight: 700,
              color: C.text,
              lineHeight: 1.4,
            }}
          >
            <span style={{ color: C.purple }}>Step 1:</span> 120 × 25%
          </div>

          <div
            style={{
              opacity: step1Ans,
              transform: `scale(${0.88 + step1Ans * 0.12})`,
              padding: "16px 20px",
              borderRadius: 18,
              background: `${C.cyan}1A`,
              border: `2px solid ${C.cyan}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: COT31_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.muted,
              }}
            >
              Discount =
            </span>
            <span
              style={{
                fontFamily: COT31_DISPLAY,
                fontSize: 60,
                fontWeight: 800,
                color: C.cyan,
                textShadow: `0 0 24px ${C.cyan}66`,
              }}
            >
              $30
            </span>
          </div>
        </CodeWindow>

        <FlowConnector
          height={48}
          color={C.purple}
          fromFrame={86}
          label="SUBTRACT DISCOUNT"
        />

        {/* Step 2: $120 - $30 = $90 */}
        <div
          style={{
            opacity: step2Card,
            transform: `translateY(${(1 - step2Card) * 20}px)`,
          }}
        >
          <Card accent={C.purple} delay={96} highlighted={showStep2}>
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
                  fontSize: 24,
                  fontWeight: 800,
                  color: C.purple,
                }}
              >
                STEP 2: FINAL PRICE
              </span>
              <span
                style={{
                  fontFamily: COT31_BANGLA,
                  fontSize: 22,
                  fontWeight: 700,
                  color: C.muted,
                }}
              >
                মূল দাম − ৩০
              </span>
            </div>

            <div
              style={{
                fontFamily: COT31_MONO,
                fontSize: 42,
                fontWeight: 800,
                color: C.text,
                textAlign: "center",
                padding: "8px 0 16px",
              }}
            >
              $120 − <span style={{ color: C.cyan }}>$30</span>
            </div>

            {/* Big verified final result */}
            <div
              style={{
                opacity: finalAns,
                transform: `scale(${0.84 + finalAns * 0.16})`,
                padding: "20px 24px",
                borderRadius: 20,
                background:
                  "linear-gradient(135deg, rgba(52,211,153,0.18), rgba(34,211,238,0.22))",
                border: `2.5px solid ${C.green}`,
                boxShadow: `0 0 36px ${C.green}44`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: COT31_MONO,
                  fontSize: 28,
                  fontWeight: 800,
                  color: C.green,
                }}
              >
                ✓ FINAL PRICE
              </span>
              <span
                style={{
                  fontFamily: COT31_DISPLAY,
                  fontSize: 72,
                  fontWeight: 800,
                  color: C.text,
                  textShadow: `0 0 28px ${C.cyan}88`,
                }}
              >
                $90
              </span>
            </div>
          </Card>
        </div>
      </div>
    </SceneShell>
  );
};

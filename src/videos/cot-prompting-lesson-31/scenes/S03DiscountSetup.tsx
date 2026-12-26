import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, COT31_BANGLA, COT31_DISPLAY, COT31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  CodeWindow,
  DevBadge,
  FlowConnector,
  PUNCH,
  SceneShell,
  springAt,
} from "../ui";

export const S03DiscountSetup: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(3); // 184 frames (6.12s)

  // Beat 1 (0.00s - 1.80s, f0..54): "$120" Product Price enters
  // Beat 2 (1.80s - 3.92s, f54..118): "25% Discount" slams in
  // Beat 3 (3.92s - 6.12s, f118..184): "প্রথমে Discount হিসাব করবে।" -> Step 1 Focus
  const priceS = springAt(frame, fps, 16, PUNCH);
  const discS = springAt(frame, fps, 54, PUNCH);
  const step1S = springAt(frame, fps, 118, PUNCH);
  const scanBar = interpolate(frame, [126, 178], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell duration={dur} direction="up">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={18} enabled={sfx} />
      <Sfx name="pop" at={55} enabled={sfx} />
      <Sfx name="click" at={118} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge label="LIVE EXAMPLE" accent={C.purple} delay={2} />

        {/* Prompt Window showing the exact CoT prompt */}
        <CodeWindow
          filename="cot_prompt.txt"
          statusLabel="PROMPT"
          statusColor={C.cyan}
          accent={C.cyan}
          delay={6}
        >
          <div
            style={{
              fontFamily: COT31_MONO,
              fontSize: 34,
              lineHeight: 1.42,
              color: C.text,
            }}
          >
            Price: <span style={{ color: C.cyan }}>$120</span>, Discount:{" "}
            <span style={{ color: C.purple }}>25%</span>
            <br />
            <span style={{ color: C.green }}>
              &quot;Solve step by step.&quot;
            </span>
          </div>
        </CodeWindow>

        {/* Visual Price & Discount Cards side by side */}
        <div style={{ display: "flex", gap: 16 }}>
          <Card
            accent={C.cyan}
            delay={16}
            highlighted={frame >= 16 && frame < 54}
            style={{
              flex: 1,
              textAlign: "center",
              opacity: priceS,
              transform: `scale(${0.9 + priceS * 0.1})`,
            }}
          >
            <div
              style={{
                fontFamily: COT31_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.muted,
                letterSpacing: 1.5,
              }}
            >
              ORIGINAL PRICE
            </div>
            <div
              style={{
                fontFamily: COT31_DISPLAY,
                fontSize: 72,
                fontWeight: 800,
                color: C.cyan,
                lineHeight: 1.1,
                marginTop: 8,
                textShadow: `0 0 28px ${C.cyan}55`,
              }}
            >
              $120
            </div>
          </Card>

          <Card
            accent={C.purple}
            delay={54}
            highlighted={frame >= 54 && frame < 118}
            style={{
              flex: 1,
              textAlign: "center",
              opacity: discS,
              transform: `scale(${0.9 + discS * 0.1})`,
            }}
          >
            <div
              style={{
                fontFamily: COT31_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.muted,
                letterSpacing: 1.5,
              }}
            >
              DISCOUNT
            </div>
            <div
              style={{
                fontFamily: COT31_DISPLAY,
                fontSize: 72,
                fontWeight: 800,
                color: C.purple,
                lineHeight: 1.1,
                marginTop: 8,
                textShadow: `0 0 28px ${C.purple}66`,
              }}
            >
              25%
            </div>
          </Card>
        </div>

        <FlowConnector
          height={48}
          color={C.cyan}
          fromFrame={106}
          label="STEP 1 FOCUS"
        />

        {/* Step 1 Focus Card: Calculate Discount First */}
        <div
          style={{
            opacity: step1S,
            transform: `translateY(${(1 - step1S) * 20}px) scale(${0.95 + step1S * 0.05})`,
            padding: "22px 24px",
            borderRadius: 24,
            background:
              "linear-gradient(145deg, rgba(10, 20, 48, 0.95), rgba(24, 12, 52, 0.95))",
            border: `2.5px solid ${C.cyan}`,
            boxShadow: `0 0 38px ${C.cyan}38`,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: COT31_MONO,
                fontSize: 24,
                fontWeight: 800,
                color: C.cyan,
              }}
            >
              STEP 1: DISCOUNT
            </span>
            <span
              style={{
                fontFamily: COT31_BANGLA,
                fontSize: 24,
                fontWeight: 700,
                color: C.text,
              }}
            >
              প্রথমে হিসাব করো
            </span>
          </div>

          <div
            style={{
              fontFamily: COT31_MONO,
              fontSize: 40,
              fontWeight: 800,
              color: C.text,
              textAlign: "center",
              padding: "10px 0",
            }}
          >
            $120 × 25% = <span style={{ color: C.cyan }}>?</span>
          </div>

          {/* Animated computation bar */}
          <div
            style={{
              height: 8,
              borderRadius: 999,
              background: "rgba(255,255,255,0.12)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${scanBar}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${C.cyan}, ${C.purple})`,
                boxShadow: `0 0 14px ${C.cyan}`,
              }}
            />
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

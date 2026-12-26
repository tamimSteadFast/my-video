import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, COT31_BANGLA, COT31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  CodeWindow,
  DevBadge,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S05VerifyAndCaution: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(5); // 203 frames (6.76s)

  // Beat 1 (0.00s - 2.53s, f0..76): "এভাবে intermediate steps যাচাই করা যায়।"
  const row1 = springAt(frame, fps, 10, SNAPPY);
  const row2 = springAt(frame, fps, 28, SNAPPY);
  const scanY = interpolate(frame, [10, 72], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (2.53s - 6.76s, f76..203): "তবে মনে রেখো, AI-এর প্রতিটি reasoning সঠিক নাও হতে পারে।"
  const showCaution = frame >= 76;
  const cautionS = springAt(frame, fps, 78, PUNCH);
  const warnRowS = springAt(frame, fps, 118, SNAPPY);
  const pulse = showCaution
    ? 0.65 + Math.sin((frame - 76) * 0.22) * 0.35
    : 0;

  return (
    <SceneShell duration={dur} direction="zoom">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="chime" at={28} enabled={sfx} />
      <Sfx name="pop" at={78} enabled={sfx} />
      <Sfx name="click" at={118} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge
          label={showCaution ? "CRITICAL CAUTION" : "VERIFY STEPS"}
          accent={showCaution ? C.yellow : C.cyan}
          delay={2}
        />

        {/* Reasoning Trace Audit Window */}
        <CodeWindow
          filename="reasoning_trace.log"
          statusLabel="INTERMEDIATE STEPS"
          statusColor={C.cyan}
          accent={C.cyan}
          delay={6}
          style={{ position: "relative", overflow: "hidden" }}
        >
          {/* Subtle cyan verification scan line during Beat 1 */}
          {!showCaution ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: `${scanY}%`,
                height: 3,
                background: C.cyan,
                boxShadow: `0 0 18px ${C.cyan}`,
                opacity: 0.7,
              }}
            />
          ) : null}

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                opacity: row1,
                transform: `translateX(${(1 - row1) * 20}px)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderRadius: 14,
                background: `${C.green}14`,
                border: `1.5px solid ${C.green}77`,
                fontFamily: COT31_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.text,
              }}
            >
              <span>1. 120 × 25% = $30</span>
              <span style={{ color: C.green }}>✓</span>
            </div>

            <div
              style={{
                opacity: row2,
                transform: `translateX(${(1 - row2) * 20}px)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderRadius: 14,
                background: `${C.green}14`,
                border: `1.5px solid ${C.green}77`,
                fontFamily: COT31_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.text,
              }}
            >
              <span>2. $120 − $30 = $90</span>
              <span style={{ color: C.green }}>✓</span>
            </div>
          </div>
        </CodeWindow>

        {/* Beat 2: Caution Alert Card (Warning Yellow) */}
        {showCaution ? (
          <div
            style={{
              opacity: cautionS,
              transform: `translateY(${(1 - cautionS) * 24}px) scale(${0.94 + cautionS * 0.06})`,
              padding: "24px 24px",
              borderRadius: 26,
              background:
                "linear-gradient(145deg, rgba(32, 22, 8, 0.94), rgba(14, 14, 34, 0.96))",
              border: `2.5px solid ${C.yellow}`,
              boxShadow: `0 0 ${Math.round(28 + pulse * 18)}px ${C.yellow}44, 0 20px 46px rgba(0,0,0,0.68)`,
              display: "flex",
              flexDirection: "column",
              gap: 16,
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
                  color: C.yellow,
                  letterSpacing: 1.5,
                }}
              >
                ⚠ REMEMBER
              </span>
              <span
                style={{
                  fontFamily: COT31_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.yellow,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: `${C.yellow}22`,
                  border: `1.5px solid ${C.yellow}88`,
                }}
              >
                VERIFY REASONING
              </span>
            </div>

            <div
              style={{
                fontFamily: COT31_BANGLA,
                fontSize: 38,
                fontWeight: 700,
                lineHeight: 1.32,
                color: C.text,
              }}
            >
              AI-এর প্রতিটি{" "}
              <span style={{ color: C.cyan }}>reasoning</span>{" "}
              <span style={{ color: C.yellow }}>সঠিক নাও</span> হতে পারে!
            </div>

            <div
              style={{
                opacity: warnRowS,
                transform: `translateY(${(1 - warnRowS) * 14}px)`,
                padding: "14px 18px",
                borderRadius: 16,
                background: "rgba(5, 9, 22, 0.85)",
                border: `1.5px solid ${C.yellow}77`,
                fontFamily: COT31_MONO,
                fontSize: 30,
                fontWeight: 700,
                color: C.yellow,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>CoT = Transparent</span>
              <span style={{ color: C.text }}>≠ 100% Error-Free</span>
            </div>
          </div>
        ) : null}
      </div>
    </SceneShell>
  );
};

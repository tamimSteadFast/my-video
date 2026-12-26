import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  COT31_BANGLA,
  COT31_DISPLAY,
  COT31_MONO,
  HOOK_TEXT,
  sceneDur,
} from "../config";
import { Sfx } from "../Sfx";
import {
  CodeWindow,
  FlowConnector,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S01HookOpenLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(1); // 233 frames (7.77s)

  // Instant pattern interrupt: fast scale-in within first 0.43s (f0..13), NO slow fade-in
  const hookScale = interpolate(frame, [0, 9, 13], [0.84, 1.04, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1 (0.00s - 1.35s, f0..40): AI gives instant answer ("total = 85")
  // Beat 2 (1.35s - 3.70s, f40..111): X-ray reveals hidden wrong middle step + shake
  const showWrongMiddle = frame >= 40;
  const wrongReveal = springAt(frame, fps, 40, PUNCH);
  const shakeX =
    frame >= 42 && frame < 54 ? Math.sin((frame - 42) * 2.6) * 8 : 0;

  // Beat 3 (3.70s - 6.20s, f111..186): Solution pivot ("এই সমস্যার সমাধানে কাজে আসে")
  // Beat 4 (6.20s - 7.77s, f186..233): Big kinetic reveal "Chain-of-Thought Prompting"
  const showSolution = frame >= 111;
  const solS = springAt(frame, fps, 112, PUNCH);
  const node1 = springAt(frame, fps, 120, SNAPPY);
  const node2 = springAt(frame, fps, 136, SNAPPY);
  const node3 = springAt(frame, fps, 152, SNAPPY);
  const cotReveal = springAt(frame, fps, 186, PUNCH);

  const parts = HOOK_TEXT.split("ভুল");

  return (
    <SceneShell duration={dur} instantEnter direction="left">
      <Sfx name="pop" at={2} enabled={sfx} />
      <Sfx name="click" at={41} enabled={sfx} />
      <Sfx name="pop" at={112} enabled={sfx} />
      <Sfx name="click" at={136} enabled={sfx} />
      <Sfx name="chime" at={186} enabled={sfx} />
      <Sfx name="riser" at={204} enabled={sfx} />

      {/* HOOK TEXT — top safe zone, huge, instant pattern interrupt */}
      <div
        style={{
          transform: `scale(${hookScale})`,
          transformOrigin: "center top",
          textAlign: "center",
          marginBottom: 22,
          padding: "16px 18px",
          borderRadius: 24,
          background: "rgba(5, 9, 22, 0.82)",
          border: "2px solid rgba(250, 204, 21, 0.52)",
          boxShadow: "0 18px 46px rgba(0,0,0,0.68)",
        }}
      >
        <div
          style={{
            fontFamily: COT31_BANGLA,
            fontWeight: 700,
            fontSize: 56,
            lineHeight: 1.22,
            color: C.text,
            textShadow: "0 6px 24px rgba(0,0,0,0.85)",
          }}
        >
          {parts[0]}
          <span
            style={{
              color: C.yellow,
              textShadow: `0 0 26px ${C.yellow}88, 0 4px 16px rgba(0,0,0,0.9)`,
            }}
          >
            ভুল
          </span>
          {parts[1]}
        </div>
      </div>

      {!showSolution ? (
        /* Beat 1-2 (0.00s - 3.70s): Instant AI fix -> X-ray exposes wrong middle calculation */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            transform: `translateX(${shakeX}px)`,
          }}
        >
          <CodeWindow
            filename="discount_fix.ts"
            statusLabel={showWrongMiddle ? "LOGIC BUG" : "AI OUTPUT"}
            statusColor={showWrongMiddle ? C.yellow : C.cyan}
            accent={showWrongMiddle ? C.red : C.cyan}
            delay={8}
          >
            <div
              style={{
                fontFamily: COT31_MONO,
                fontSize: 34,
                lineHeight: 1.4,
                color: C.text,
              }}
            >
              <span style={{ color: C.purple }}>const</span> total ={" "}
              <span style={{ color: C.cyan }}>85</span>;{" "}
              <span style={{ color: C.muted }}>// AI fix</span>
            </div>

            {showWrongMiddle ? (
              <div
                style={{
                  opacity: wrongReveal,
                  transform: `translateY(${(1 - wrongReveal) * 16}px) scale(${0.95 + wrongReveal * 0.05})`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: 16,
                    background: "rgba(251, 113, 133, 0.14)",
                    border: `2px solid ${C.red}`,
                    fontFamily: COT31_MONO,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.38,
                    color: C.text,
                  }}
                >
                  <span style={{ color: C.muted }}>{"// hidden step:"}</span>
                  <br />
                  120 × 25% = <span style={{ color: C.yellow }}>35</span>{" "}
                  <span style={{ color: C.red }}>✕</span>
                </div>

                <div
                  style={{
                    padding: "12px 18px",
                    borderRadius: 14,
                    background: "rgba(250, 204, 21, 0.14)",
                    border: `1.5px solid ${C.yellow}99`,
                    fontFamily: COT31_BANGLA,
                    fontSize: 30,
                    fontWeight: 700,
                    color: C.yellow,
                    textAlign: "center",
                  }}
                >
                  ⚠ মাঝের হিসাবটাই ভুল → ফাইনাল উত্তরও ভুল!
                </div>
              </div>
            ) : null}
          </CodeWindow>
        </div>
      ) : (
        /* Beat 3-4 (3.70s - 7.77s): Reasoning Chain Lights Up -> Chain-of-Thought Prompting */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: solS,
            transform: `translateY(${(1 - solS) * 20}px)`,
          }}
        >
          <div
            style={{
              padding: "22px 22px",
              borderRadius: 26,
              background:
                "linear-gradient(145deg, rgba(10, 20, 48, 0.94), rgba(22, 12, 48, 0.94))",
              border: `2px solid ${C.cyan}`,
              boxShadow: `0 0 38px ${C.cyan}33, 0 18px 46px rgba(0,0,0,0.65)`,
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
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: C.cyan,
                }}
              >
                SOLUTION UNLOCKED
              </span>
              <span
                style={{
                  fontFamily: COT31_MONO,
                  fontSize: 20,
                  fontWeight: 700,
                  color: C.green,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: `${C.green}22`,
                  border: `1.5px solid ${C.green}88`,
                }}
              >
                CoT
              </span>
            </div>

            {/* 3 reasoning chain nodes lighting up in sequence */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              {[
                { label: "Step 1", sub: "Break down", s: node1, color: C.cyan },
                { label: "Step 2", sub: "Calculate", s: node2, color: C.purple },
                { label: "Step 3", sub: "Verify", s: node3, color: C.green },
              ].map((n, i) => (
                <React.Fragment key={n.label}>
                  <div
                    style={{
                      flex: 1,
                      opacity: n.s,
                      transform: `scale(${0.86 + n.s * 0.14})`,
                      padding: "14px 10px",
                      borderRadius: 18,
                      background: "rgba(5, 9, 22, 0.88)",
                      border: `2px solid ${n.color}`,
                      boxShadow: `0 0 22px ${n.color}33`,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: COT31_MONO,
                        fontSize: 26,
                        fontWeight: 800,
                        color: n.color,
                      }}
                    >
                      {n.label}
                    </div>
                    <div
                      style={{
                        fontFamily: COT31_MONO,
                        fontSize: 18,
                        fontWeight: 600,
                        color: C.text,
                        marginTop: 4,
                      }}
                    >
                      {n.sub}
                    </div>
                  </div>
                  {i < 2 ? (
                    <span
                      style={{
                        fontFamily: COT31_MONO,
                        fontSize: 28,
                        fontWeight: 800,
                        color: C.cyan,
                        opacity: i === 0 ? node2 : node3,
                      }}
                    >
                      →
                    </span>
                  ) : null}
                </React.Fragment>
              ))}
            </div>
          </div>

          <FlowConnector
            height={44}
            color={C.purple}
            fromFrame={170}
            label="TECHNIQUE"
          />

          {/* Kinetic reveal of Chain-of-Thought Prompting at 6.20s (f186) */}
          <div
            style={{
              opacity: cotReveal,
              transform: `scale(${0.86 + cotReveal * 0.14})`,
              padding: "22px 24px",
              borderRadius: 24,
              background:
                "linear-gradient(135deg, rgba(34,211,238,0.16), rgba(168,85,247,0.22))",
              border: `2.5px solid ${C.cyan}`,
              boxShadow: `0 0 40px ${C.cyan}44`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: COT31_DISPLAY,
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1.12,
                color: C.text,
              }}
            >
              <span style={{ color: C.cyan }}>Chain-of-Thought</span>
              <br />
              Prompting
            </div>
          </div>
        </div>
      )}
    </SceneShell>
  );
};

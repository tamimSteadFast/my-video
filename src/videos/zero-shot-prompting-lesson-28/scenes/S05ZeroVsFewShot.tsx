import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  ZS28_BANGLA,
  ZS28_DISPLAY,
  ZS28_MONO,
  sceneDur,
} from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  BOUNCY,
  Card,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

const FEW_SHOT_EXAMPLES = [
  { input: '"Great app!"', output: "Positive", delay: 224 },
  { input: '"Too slow."', output: "Negative", delay: 250 },
  { input: '"Works fine."', output: "Neutral", delay: 276 },
];

export const S05ZeroVsFewShot: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(5);

  // Beats aligned to WAV pauses (12.230s = 367 frames):
  // 0.00-4.21s (f 0-126): "Zero-Shot এবং Few-Shot Prompting-এর মধ্যে পার্থক্য হলো Example।"
  // 4.21-6.68s (f 126-200): "Zero-Shot-এ কোনো Example দেওয়া হয় না।"
  // 6.68-9.93s (f 200-298): "কিন্তু Few-Shot-এ Model-কে কয়েকটি Example দেওয়া হয়,"
  // 9.93-12.23s (f 298-367): "যাতে সে সেই Pattern অনুসরণ করতে পারে।"
  const diffPillSpring = springAt(frame, fps, 75, BOUNCY);
  const zeroSpring = springAt(frame, fps, 126, SNAPPY);
  const fewSpring = springAt(frame, fps, 200, SNAPPY);
  const patternLockSpring = springAt(frame, fps, 298, BOUNCY);

  const zeroActive = frame >= 126 && frame < 200;
  const fewActive = frame >= 200;
  const zeroDim = interpolate(fewSpring, [0, 1], [1, 0.72]);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={75} enabled={sfx} />
      <Sfx name="click" at={126} enabled={sfx} />
      <Sfx name="pop" at={200} enabled={sfx} />
      <Sfx name="click" at={224} enabled={sfx} />
      <Sfx name="click" at={250} enabled={sfx} />
      <Sfx name="click" at={276} enabled={sfx} />
      <Sfx name="chime" at={298} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Badge color={C.violet} delay={2}>
          CORE COMPARISON
        </Badge>

        <Title size={48} delay={6}>
          <span style={{ color: C.cyan }}>Zero-Shot</span>{" "}
          <span style={{ color: C.muted }}>vs</span>{" "}
          <span style={{ color: C.violet }}>Few-Shot</span>
        </Title>

        {/* Key Difference Banner */}
        <div
          style={{
            alignSelf: "flex-start",
            padding: "8px 18px",
            borderRadius: 999,
            background: `${C.amber}1C`,
            border: `1.5px solid ${C.amber}77`,
            fontFamily: ZS28_MONO,
            fontSize: 17,
            fontWeight: 700,
            color: C.amber,
            letterSpacing: 1.5,
            opacity: diffPillSpring,
            transform: `scale(${0.9 + diffPillSpring * 0.1})`,
          }}
        >
          KEY DIFFERENCE: EXAMPLES
        </div>

        {/* Card 1: Zero-Shot */}
        <Card
          accent={C.cyan}
          delay={122}
          style={{
            padding: "18px 22px",
            opacity: zeroSpring * zeroDim,
            borderColor: zeroActive ? C.cyan : `${C.cyan}44`,
            boxShadow: zeroActive
              ? `0 0 36px ${C.cyan}30`
              : "0 14px 32px rgba(0,0,0,0.4)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: ZS28_DISPLAY,
                fontWeight: 800,
                fontSize: 28,
                color: C.cyan,
              }}
            >
              Zero-Shot Prompting
            </span>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 15,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.cyan}24`,
                color: C.cyan,
              }}
            >
              0 EXAMPLES
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: ZS28_MONO,
              fontSize: 18,
            }}
          >
            <span
              style={{
                padding: "8px 14px",
                borderRadius: 12,
                background: `${C.cyan}1E`,
                border: `1px solid ${C.cyan}66`,
                color: C.text,
                fontWeight: 700,
              }}
            >
              [ Instruction ]
            </span>
            <span style={{ color: C.cyan, fontWeight: 700 }}>→</span>
            <span
              style={{
                padding: "8px 14px",
                borderRadius: 12,
                background: `${C.green}1E`,
                border: `1px solid ${C.green}66`,
                color: C.green,
                fontWeight: 700,
              }}
            >
              [ Direct Output ]
            </span>
          </div>

          <div
            style={{
              fontFamily: ZS28_BANGLA,
              fontSize: 20,
              fontWeight: 600,
              color: C.muted,
            }}
          >
            কোনো Example দেওয়া হয় না — সরাসরি Instruction
          </div>
        </Card>

        {/* Card 2: Few-Shot */}
        <Card
          accent={C.violet}
          delay={196}
          style={{
            padding: "20px 22px",
            opacity: fewSpring,
            borderColor: fewActive ? C.violet : `${C.violet}55`,
            boxShadow: fewActive
              ? `0 0 38px ${C.violet}30`
              : "0 14px 32px rgba(0,0,0,0.4)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: ZS28_DISPLAY,
                fontWeight: 800,
                fontSize: 28,
                color: C.violet,
              }}
            >
              Few-Shot Prompting
            </span>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 15,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.violet}28`,
                color: C.violet,
              }}
            >
              2–5 EXAMPLES
            </span>
          </div>

          {/* Stacked mini example rows */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {FEW_SHOT_EXAMPLES.map((ex, i) => {
              const s = springAt(frame, fps, ex.delay, SNAPPY);
              return (
                <div
                  key={ex.input}
                  style={{
                    padding: "9px 14px",
                    borderRadius: 12,
                    background: "rgba(6, 10, 24, 0.72)",
                    border: `1px solid ${C.violet}55`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: ZS28_MONO,
                    fontSize: 18,
                    opacity: s,
                    transform: `translateX(${(1 - s) * 22}px)`,
                  }}
                >
                  <span style={{ color: C.muted }}>
                    <span style={{ color: C.violet, fontWeight: 700 }}>
                      Ex {i + 1}:
                    </span>{" "}
                    {ex.input}
                  </span>
                  <span style={{ color: C.green, fontWeight: 700 }}>
                    → {ex.output}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Pattern Follow Lock */}
          <div
            style={{
              padding: "10px 14px",
              borderRadius: 12,
              background: `${C.green}1A`,
              border: `1.5px solid ${C.green}77`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: patternLockSpring,
              transform: `scale(${0.92 + patternLockSpring * 0.08})`,
            }}
          >
            <span
              style={{
                fontFamily: ZS28_BANGLA,
                fontSize: 20,
                fontWeight: 700,
                color: C.text,
              }}
            >
              Model দেওয়া Pattern অনুসরণ করে
            </span>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: C.green,
              }}
            >
              PATTERN MATCH ✓
            </span>
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

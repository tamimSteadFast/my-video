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
  FlowConnector,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

const DATA_SOURCES = [
  { label: "Books", icon: "▤", color: C.cyan, delay: 132 },
  { label: "Articles", icon: "◈", color: C.blue, delay: 148 },
  { label: "Code", icon: "</>", color: C.violet, delay: 164 },
  { label: "Web Text", icon: "◎", color: C.amber, delay: 180 },
];

export const S04PretrainingHowItWorks: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(4);

  // Beats aligned to WAV pauses (12.040s = 361 frames):
  // 0.00-4.05s (f 0-122): "এখন প্রশ্ন হলো, AI কীভাবে Example ছাড়াই উত্তর দেয়?"
  // 4.05-9.29s (f 122-279): "কারণ Large Language Model Pre-training Phase-এ বিপুল পরিমাণ Text Data থেকে"
  // 9.29-12.04s (f 279-361): "Language Pattern এবং Context শিখে রাখে।"
  const pretrainSpring = springAt(frame, fps, 122, SNAPPY);
  const patternSpring = springAt(frame, fps, 276, BOUNCY);
  const contextSpring = springAt(frame, fps, 304, BOUNCY);

  const tokenCount = Math.floor(
    interpolate(frame, [130, 265], [0, 15], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={122} enabled={sfx} />
      <Sfx name="click" at={164} enabled={sfx} />
      <Sfx name="chime" at={276} enabled={sfx} />
      <Sfx name="pop" at={304} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Badge color={C.amber} delay={2}>
          UNDER THE HOOD
        </Badge>

        <Title size={48} delay={6}>
          How AI Knows{" "}
          <span style={{ color: C.amber }}>Without Examples?</span>
        </Title>

        {/* Massive Pre-training Text Data Sources */}
        <Card
          accent={C.cyan}
          delay={118}
          style={{
            padding: "18px 20px",
            opacity: pretrainSpring,
            display: "flex",
            flexDirection: "column",
            gap: 14,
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
                fontFamily: ZS28_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 1.5,
              }}
            >
              PRE-TRAINING PHASE • MASSIVE TEXT DATA
            </span>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 15,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.amber}22`,
                color: C.amber,
              }}
            >
              {tokenCount}T+ TOKENS
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 10,
            }}
          >
            {DATA_SOURCES.map((src) => {
              const s = springAt(frame, fps, src.delay, SNAPPY);
              return (
                <div
                  key={src.label}
                  style={{
                    padding: "14px 8px",
                    borderRadius: 16,
                    background: `${src.color}16`,
                    border: `1.5px solid ${src.color}66`,
                    textAlign: "center",
                    opacity: s,
                    transform: `translateY(${(1 - s) * 18}px) scale(${
                      0.9 + s * 0.1
                    })`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: ZS28_MONO,
                      fontSize: 24,
                      fontWeight: 700,
                      color: src.color,
                    }}
                  >
                    {src.icon}
                  </span>
                  <span
                    style={{
                      fontFamily: ZS28_DISPLAY,
                      fontSize: 17,
                      fontWeight: 700,
                      color: C.text,
                    }}
                  >
                    {src.label}
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        <FlowConnector
          height={44}
          color={C.violet}
          fromFrame={198}
          label="PRE-TRAINED LLM KNOWLEDGE"
        />

        {/* Learned Internal Representations: Language Pattern + Context */}
        <Card
          accent={C.violet}
          delay={220}
          style={{
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            background:
              "linear-gradient(135deg, rgba(13,21,46,0.95), rgba(26,20,62,0.90))",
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
                fontFamily: ZS28_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: C.violet,
                letterSpacing: 1.5,
              }}
            >
              LARGE LANGUAGE MODEL MEMORY
            </span>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: C.green,
                padding: "3px 10px",
                borderRadius: 999,
                background: `${C.green}22`,
              }}
            >
              PRE-LEARNED ✓
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            {/* Language Patterns */}
            <div
              style={{
                padding: "18px 18px",
                borderRadius: 18,
                background: `${C.cyan}16`,
                border: `1.5px solid ${C.cyan}88`,
                boxShadow: `0 0 28px ${C.cyan}22`,
                opacity: patternSpring,
                transform: `translateY(${(1 - patternSpring) * 20}px) scale(${
                  0.92 + patternSpring * 0.08
                })`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: C.cyan,
                  letterSpacing: 1.2,
                }}
              >
                01 • LEARNED
              </span>
              <span
                style={{
                  fontFamily: ZS28_DISPLAY,
                  fontWeight: 800,
                  fontSize: 27,
                  color: C.text,
                  lineHeight: 1.15,
                }}
              >
                Language Patterns
              </span>
              <span
                style={{
                  fontFamily: ZS28_BANGLA,
                  fontSize: 19,
                  fontWeight: 600,
                  color: C.muted,
                }}
              >
                ভাষার গঠন ও নিয়ম
              </span>
            </div>

            {/* Deep Context */}
            <div
              style={{
                padding: "18px 18px",
                borderRadius: 18,
                background: `${C.violet}1A`,
                border: `1.5px solid ${C.violet}88`,
                boxShadow: `0 0 28px ${C.violet}24`,
                opacity: contextSpring,
                transform: `translateY(${(1 - contextSpring) * 20}px) scale(${
                  0.92 + contextSpring * 0.08
                })`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: C.violet,
                  letterSpacing: 1.2,
                }}
              >
                02 • LEARNED
              </span>
              <span
                style={{
                  fontFamily: ZS28_DISPLAY,
                  fontWeight: 800,
                  fontSize: 27,
                  color: C.text,
                  lineHeight: 1.15,
                }}
              >
                Deep Context
              </span>
              <span
                style={{
                  fontFamily: ZS28_BANGLA,
                  fontSize: 19,
                  fontWeight: 600,
                  color: C.muted,
                }}
              >
                শব্দের অর্থ ও প্রেক্ষাপট
              </span>
            </div>
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

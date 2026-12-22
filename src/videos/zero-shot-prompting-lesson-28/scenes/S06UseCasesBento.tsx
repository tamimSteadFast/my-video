import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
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

const USE_CASES = [
  {
    num: "01",
    title: "Sentiment Analysis",
    preview: '"Love it!" → Positive',
    tag: "OPINION",
    color: C.green,
    delay: 105,
  },
  {
    num: "02",
    title: "Text Classification",
    preview: "Ticket → Billing",
    tag: "ROUTING",
    color: C.cyan,
    delay: 150,
  },
  {
    num: "03",
    title: "Translation",
    preview: "EN ⇄ Bangla",
    tag: "LANGUAGE",
    color: C.violet,
    delay: 196,
  },
  {
    num: "04",
    title: "Text Summarization",
    preview: "Report → 3 Bullets",
    tag: "DISTILL",
    color: C.amber,
    delay: 228,
  },
];

export const S06UseCasesBento: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(6);

  // Beats aligned to WAV pauses (10.320s = 310 frames):
  // 0.00-3.50s (f 0-105): "AI Engineering-এ Zero-Shot Prompting ব্যবহার করা যায়"
  // 3.50s (f 105): Sentiment Analysis
  // 5.00s (f 150): Text Classification
  // 6.52s (f 196): Translation
  // 7.60s (f 228): Text Summarization
  const hubSpring = springAt(frame, fps, 24, SNAPPY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={105} enabled={sfx} />
      <Sfx name="pop" at={150} enabled={sfx} />
      <Sfx name="pop" at={196} enabled={sfx} />
      <Sfx name="chime" at={228} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Badge color={C.cyan} delay={2}>
          AI ENGINEERING APPLICATIONS
        </Badge>

        <Title size={48} delay={6}>
          Where <span style={{ color: C.cyan }}>Zero-Shot</span> Shines
        </Title>

        {/* Central Hub Pill */}
        <Card
          accent={C.cyan}
          delay={22}
          style={{
            padding: "16px 22px",
            opacity: hubSpring,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background:
              "linear-gradient(135deg, rgba(34,211,238,0.14), rgba(13,21,46,0.92))",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 1.8,
              }}
            >
              ZERO-SHOT ENGINE
            </span>
            <span
              style={{
                fontFamily: ZS28_BANGLA,
                fontSize: 22,
                fontWeight: 700,
                color: C.text,
              }}
            >
              একটি Instruction → তাৎক্ষণিক Production Task
            </span>
          </div>
          <span
            style={{
              fontFamily: ZS28_MONO,
              fontSize: 22,
              fontWeight: 700,
              padding: "8px 14px",
              borderRadius: 14,
              background: `${C.cyan}24`,
              border: `1.5px solid ${C.cyan}`,
              color: C.cyan,
            }}
          >
            0× EX
          </span>
        </Card>

        <FlowConnector
          height={36}
          color={C.cyan}
          fromFrame={82}
          label="REAL-WORLD TASKS"
        />

        {/* 2x2 Bento Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          {USE_CASES.map((item) => {
            const s = springAt(frame, fps, item.delay, BOUNCY);
            const active =
              frame >= item.delay && frame < item.delay + 46;
            return (
              <div
                key={item.num}
                style={{
                  padding: "20px 20px",
                  borderRadius: 22,
                  background: active
                    ? `${item.color}1C`
                    : "rgba(13, 21, 46, 0.92)",
                  border: `1.5px solid ${
                    active ? item.color : `${item.color}55`
                  }`,
                  boxShadow: active
                    ? `0 0 32px ${item.color}30`
                    : "0 14px 32px rgba(0,0,0,0.42)",
                  opacity: s,
                  transform: `translateY(${(1 - s) * 24}px) scale(${
                    0.9 + s * 0.1
                  })`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                  minHeight: 196,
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
                      color: item.color,
                    }}
                  >
                    {item.num}
                  </span>
                  <span
                    style={{
                      fontFamily: ZS28_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      padding: "3px 9px",
                      borderRadius: 999,
                      background: `${item.color}22`,
                      color: item.color,
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: ZS28_DISPLAY,
                    fontWeight: 800,
                    fontSize: 27,
                    color: C.text,
                    lineHeight: 1.15,
                  }}
                >
                  {item.title}
                </div>

                <div
                  style={{
                    fontFamily: ZS28_MONO,
                    fontSize: 16,
                    fontWeight: 600,
                    color: item.color,
                    background: "rgba(6, 10, 24, 0.72)",
                    padding: "8px 12px",
                    borderRadius: 10,
                    border: `1px solid ${item.color}44`,
                  }}
                >
                  {item.preview}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};

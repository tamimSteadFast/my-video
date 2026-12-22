import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, SO27_BANGLA, SO27_DISPLAY, SO27_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  FlowConnector,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

const PILLARS = [
  { label: "Structured", bn: "সুসংগঠিত", color: C.cyan, delay: 168 },
  { label: "Predictable", bn: "নির্ভরযোগ্য", color: C.violet, delay: 202 },
  { label: "Machine-readable", bn: "কোড-উপযোগী", color: C.green, delay: 238 },
];

export const S08AiEngineerOutro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(8);

  // Beats aligned to WAV pauses (14.01s = 420 frames):
  // 0.0-4.45s (f 0-133): Goal is not just getting an answer from AI
  // 4.45-11.45s (f 133-343): Structured (f168), Predictable (f202), Machine-readable (f238) -> Real Software App (f276)
  // 11.45-14.01s (f 343-420): Core Power of Structured Outputs seal (f340)
  const card1 = springAt(frame, fps, 28, SNAPPY);
  const appCard = springAt(frame, fps, 276, SNAPPY);
  const seal = springAt(frame, fps, 336, SNAPPY);
  const spin = (frame * 1.2) % 360;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={168} enabled={sfx} />
      <Sfx name="pop" at={202} enabled={sfx} />
      <Sfx name="pop" at={238} enabled={sfx} />
      <Sfx name="click" at={276} enabled={sfx} />
      <Sfx name="chime" at={336} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Badge color={C.amber} delay={2}>
          AI ENGINEER MINDSET
        </Badge>

        <Title size={50} delay={6}>
          The Core Power of{" "}
          <span style={{ color: C.cyan }}>Structured Outputs</span>
        </Title>

        {/* Not Just Getting an Answer */}
        <div
          style={{
            padding: "16px 22px",
            borderRadius: 20,
            background: "rgba(255,255,255,0.05)",
            border: "1.5px solid rgba(255,255,255,0.16)",
            opacity: card1,
            transform: `translateY(${(1 - card1) * 20}px)`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 16,
                color: C.muted,
                fontWeight: 700,
                letterSpacing: 1.4,
              }}
            >
              NOT JUST
            </span>
            <span
              style={{
                fontFamily: SO27_BANGLA,
                fontSize: 27,
                color: C.text,
                fontWeight: 700,
              }}
            >
              শুধু AI থেকে উত্তর পাওয়া নয়
            </span>
          </div>
          <span
            style={{
              fontFamily: SO27_MONO,
              fontSize: 22,
              color: C.muted,
              opacity: 0.65,
            }}
          >
            ✕
          </span>
        </div>

        {/* 3 Core Qualities Pop-in */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
          }}
        >
          {PILLARS.map((p) => {
            const s = springAt(frame, fps, p.delay, SNAPPY);
            return (
              <div
                key={p.label}
                style={{
                  padding: "18px 10px",
                  borderRadius: 20,
                  background: `${p.color}1C`,
                  border: `1.8px solid ${p.color}88`,
                  boxShadow: `0 0 26px ${p.color}28`,
                  textAlign: "center",
                  opacity: s,
                  transform: `translateY(${(1 - s) * 22}px) scale(${
                    0.9 + s * 0.1
                  })`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                }}
              >
                <span
                  style={{
                    fontFamily: SO27_DISPLAY,
                    fontWeight: 800,
                    fontSize: 21,
                    color: p.color,
                    lineHeight: 1.18,
                  }}
                >
                  {p.label}
                </span>
                <span
                  style={{
                    fontFamily: SO27_BANGLA,
                    fontSize: 19,
                    fontWeight: 600,
                    color: C.text,
                  }}
                >
                  {p.bn}
                </span>
              </div>
            );
          })}
        </div>

        <FlowConnector height={34} color={C.cyan} fromFrame={258} />

        {/* Real-World Software Application Target */}
        <div
          style={{
            padding: "18px 22px",
            borderRadius: 20,
            background:
              "linear-gradient(135deg, rgba(34,211,238,0.16), rgba(167,139,250,0.16))",
            border: `2px solid ${C.cyan}`,
            boxShadow: `0 0 32px ${C.cyan}2A`,
            opacity: appCard,
            transform: `translateY(${(1 - appCard) * 20}px)`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 1.5,
              }}
            >
              PRODUCTION GOAL
            </span>
            <span
              style={{
                fontFamily: SO27_DISPLAY,
                fontWeight: 800,
                fontSize: 28,
                color: C.text,
              }}
            >
              Real-World Software Application
            </span>
          </div>
          <span
            style={{
              fontFamily: SO27_MONO,
              fontSize: 18,
              fontWeight: 700,
              padding: "6px 14px",
              borderRadius: 999,
              background: `${C.green}26`,
              color: C.green,
            }}
          >
            READY ✓
          </span>
        </div>

        {/* Lesson 27 Completion Seal */}
        <Card
          accent={C.green}
          delay={336}
          style={{
            marginTop: 6,
            display: "flex",
            alignItems: "center",
            gap: 22,
            padding: "22px 24px",
            opacity: seal,
            transform: `scale(${0.92 + seal * 0.08})`,
            boxShadow: `0 0 42px rgba(52,211,153,0.24)`,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 96,
              height: 96,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: `3px dashed ${C.green}`,
                transform: `rotate(${spin}deg)`,
              }}
            />
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                background: `${C.cyan}22`,
                border: `2px solid ${C.cyan}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: SO27_MONO,
                fontWeight: 800,
                fontSize: 28,
                color: C.cyan,
              }}
            >
              {"{ }"}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: C.green,
                letterSpacing: 1.8,
              }}
            >
              LESSON 27 COMPLETE
            </span>
            <div
              style={{
                fontFamily: SO27_DISPLAY,
                fontWeight: 800,
                fontSize: 34,
                color: C.text,
              }}
            >
              Structured Outputs
            </div>
            <div
              style={{
                fontFamily: SO27_BANGLA,
                fontSize: 22,
                color: C.amber,
                fontWeight: 600,
              }}
            >
              নির্ভরযোগ্য AI Application তৈরির মূল শক্তি
            </div>
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

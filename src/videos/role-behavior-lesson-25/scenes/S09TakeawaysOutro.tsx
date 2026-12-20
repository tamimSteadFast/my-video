import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, RB25_BANGLA, RB25_DISPLAY, RB25_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  HEAVY,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
  useSpring,
} from "../ui";

const TAKEAWAYS = [
  {
    label: "ROLE",
    question: "AI কে?",
    sub: "Identity & Expertise",
    color: C.cyan,
    delay: 55,
  },
  {
    label: "PERSONALITY",
    question: "AI কেমন?",
    sub: "Tone & Communication Style",
    color: C.violet,
    delay: 125,
  },
  {
    label: "BEHAVIOR",
    question: "AI কীভাবে কাজ করবে?",
    sub: "Rules, Steps & Actions",
    color: C.green,
    delay: 195,
  },
] as const;

export const S09TakeawaysOutro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(9);

  const nextS = useSpring(290, HEAVY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="pop" at={55} enabled={sfx} />
      <Sfx name="pop" at={125} enabled={sfx} />
      <Sfx name="pop" at={195} enabled={sfx} />
      <Sfx name="chime" at={290} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.amber} delay={4}>
          LESSON 25 RECAP
        </Badge>
        <Title size={58} delay={8}>
          মনে রাখার <span style={{ color: C.cyan }}>৩টি সূত্র</span>
        </Title>
      </div>

      {/* 3 Key Takeaway Cards */}
      <div
        style={{
          marginTop: 32,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {TAKEAWAYS.map((t) => {
          const s = springAt(frame, fps, t.delay, SNAPPY);
          return (
            <div
              key={t.label}
              style={{
                padding: "24px 26px",
                borderRadius: 24,
                background: C.card,
                border: `2px solid ${t.color}88`,
                boxShadow: `0 16px 38px rgba(0,0,0,0.45), 0 0 24px ${t.color}22`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: s,
                transform: `translateY(${(1 - s) * 26}px) scale(${0.95 + s * 0.05})`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: RB25_MONO,
                    fontWeight: 800,
                    fontSize: 22,
                    color: t.color,
                    letterSpacing: 2,
                  }}
                >
                  {t.label}
                </div>
                <div
                  style={{
                    fontFamily: RB25_MONO,
                    fontSize: 17,
                    color: C.muted,
                    marginTop: 4,
                  }}
                >
                  {t.sub}
                </div>
              </div>
              <div
                style={{
                  fontFamily: RB25_BANGLA,
                  fontWeight: 700,
                  fontSize: 34,
                  color: C.text,
                  textAlign: "right",
                }}
              >
                {t.question}
              </div>
            </div>
          );
        })}
      </div>

      {/* Next Lesson Teaser */}
      <div
        style={{
          marginTop: 34,
          padding: "28px 28px",
          borderRadius: 26,
          background: `linear-gradient(135deg, ${C.cyan}24 0%, ${C.violet}30 100%)`,
          border: `2px solid ${C.cyan}`,
          boxShadow: `0 20px 48px rgba(0,0,0,0.5), 0 0 40px ${C.cyan}33`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: nextS,
          transform: `translateY(${(1 - nextS) * 30}px) scale(${0.94 + nextS * 0.06})`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: RB25_MONO,
              fontWeight: 700,
              fontSize: 19,
              color: C.amber,
              letterSpacing: 2.5,
            }}
          >
            NEXT UP • LESSON 26
          </div>
          <div
            style={{
              fontFamily: RB25_DISPLAY,
              fontWeight: 800,
              fontSize: 40,
              color: C.text,
              marginTop: 6,
            }}
          >
            Context
          </div>
          <div
            style={{
              fontFamily: RB25_BANGLA,
              fontSize: 24,
              color: C.muted,
              marginTop: 2,
            }}
          >
            পরবর্তী Lesson-এ শিখব Context সম্পর্কে
          </div>
        </div>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: "50%",
            background: C.cyan,
            color: C.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            fontWeight: 900,
            flexShrink: 0,
          }}
        >
          →
        </div>
      </div>
    </SceneShell>
  );
};

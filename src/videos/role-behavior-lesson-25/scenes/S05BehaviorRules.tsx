import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, RB25_BANGLA, RB25_DISPLAY, RB25_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  SceneShell,
  SNAPPY,
  springAt,
  SubtitleLine,
  Title,
} from "../ui";

const BEHAVIORS = [
  {
    step: "RULE 01",
    title: "Step-by-Step Explain",
    bn: "প্রতিটি Concept ধাপে ধাপে ব্যাখ্যা করবে",
    preview: "01 Concept  →  02 Logic  →  03 Summary",
    color: C.cyan,
    delay: 100,
  },
  {
    step: "RULE 02",
    title: "Practical Examples",
    bn: "বাস্তব উদাহরণ ও কোড স্নিপেট দেবে",
    preview: "example.ts  •  Real-world use case",
    color: C.amber,
    delay: 165,
  },
  {
    step: "RULE 03",
    title: "Identify Code Bugs",
    bn: "Code-এর ভুলগুলো খুঁজে বের করবে",
    preview: "✕ Bug Detected   →   ✓ Suggested Fix",
    color: C.green,
    delay: 225,
  },
] as const;

export const S05BehaviorRules: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(5);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="pop" at={100} enabled={sfx} />
      <Sfx name="pop" at={165} enabled={sfx} />
      <Sfx name="chime" at={225} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.green} delay={4}>
          03 / BEHAVIOR
        </Badge>
        <Title size={60} delay={8}>
          AI কীভাবে <span style={{ color: C.green }}>কাজ করবে?</span>
        </Title>
        <SubtitleLine delay={16}>
          Behavior rules দিয়ে AI-এর কাজের পদ্ধতি নির্ধারণ করা হয়
        </SubtitleLine>
      </div>

      {/* Animated Behavior Execution Spec List */}
      <div
        style={{
          marginTop: 34,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {BEHAVIORS.map((b) => {
          const s = springAt(frame, fps, b.delay, SNAPPY);
          const checkS = springAt(frame, fps, b.delay + 18, SNAPPY);
          return (
            <div
              key={b.step}
              style={{
                padding: "24px 24px",
                borderRadius: 24,
                background: C.card,
                border: `2px solid ${b.color}66`,
                boxShadow: `0 16px 38px rgba(0,0,0,0.45)`,
                opacity: s,
                transform: `translateX(${(1 - s) * 44}px)`,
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
                    fontFamily: RB25_MONO,
                    fontWeight: 700,
                    fontSize: 18,
                    color: b.color,
                    letterSpacing: 2,
                  }}
                >
                  {b.step}
                </span>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: `${b.color}24`,
                    border: `1.5px solid ${b.color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: b.color,
                    fontWeight: 800,
                    fontSize: 22,
                    transform: `scale(${0.6 + checkS * 0.4})`,
                    opacity: checkS,
                  }}
                >
                  ✓
                </div>
              </div>

              <div
                style={{
                  fontFamily: RB25_DISPLAY,
                  fontWeight: 800,
                  fontSize: 34,
                  color: C.text,
                  marginTop: 8,
                }}
              >
                {b.title}
              </div>
              <div
                style={{
                  fontFamily: RB25_BANGLA,
                  fontWeight: 600,
                  fontSize: 24,
                  color: C.muted,
                  marginTop: 4,
                }}
              >
                {b.bn}
              </div>

              <div
                style={{
                  marginTop: 16,
                  padding: "12px 16px",
                  borderRadius: 14,
                  background: "rgba(6, 10, 24, 0.75)",
                  border: `1px solid ${b.color}44`,
                  fontFamily: RB25_MONO,
                  fontSize: 19,
                  fontWeight: 700,
                  color: b.color,
                }}
              >
                {b.preview}
              </div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};

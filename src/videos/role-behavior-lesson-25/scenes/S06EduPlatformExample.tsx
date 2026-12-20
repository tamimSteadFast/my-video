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
  useSpring,
} from "../ui";

const ASSISTANTS = [
  {
    name: "AI Teacher",
    prompt: '"Explain concepts clearly to students"',
    bn: "শিক্ষার্থীদের শেখাবে",
    color: C.cyan,
    delay: 120,
  },
  {
    name: "AI Code Reviewer",
    prompt: '"Find bugs & suggest clean fixes"',
    bn: "Programming-এর ভুল খুঁজবে",
    color: C.green,
    delay: 195,
  },
  {
    name: "AI Interviewer",
    prompt: '"Ask technical questions & evaluate"',
    bn: "Mock Interview নেবে",
    color: C.amber,
    delay: 270,
  },
] as const;

export const S06EduPlatformExample: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(6);

  const baseS = useSpring(375, SNAPPY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="pop" at={120} enabled={sfx} />
      <Sfx name="pop" at={195} enabled={sfx} />
      <Sfx name="pop" at={270} enabled={sfx} />
      <Sfx name="chime" at={375} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.amber} delay={4}>
          REAL-WORLD ARCHITECTURE
        </Badge>
        <Title size={54} delay={8}>
          AI Educational <span style={{ color: C.cyan }}>Platform</span>
        </Title>
        <SubtitleLine delay={16}>
          একই LLM — আলাদা আলাদা System Prompt
        </SubtitleLine>
      </div>

      {/* 3 Specialized Assistant Modules */}
      <div
        style={{
          marginTop: 28,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {ASSISTANTS.map((a, idx) => {
          const s = springAt(frame, fps, a.delay, SNAPPY);
          return (
            <div
              key={a.name}
              style={{
                padding: "20px 22px",
                borderRadius: 22,
                background: C.card,
                border: `2px solid ${a.color}66`,
                boxShadow: `0 14px 34px rgba(0,0,0,0.42)`,
                opacity: s,
                transform: `translateY(${(1 - s) * 26}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: RB25_DISPLAY,
                    fontWeight: 800,
                    fontSize: 30,
                    color: a.color,
                  }}
                >
                  {a.name}
                </div>
                <div
                  style={{
                    fontFamily: RB25_MONO,
                    fontSize: 16,
                    fontWeight: 700,
                    color: C.text,
                    padding: "5px 12px",
                    borderRadius: 999,
                    background: `${a.color}24`,
                  }}
                >
                  PROMPT #{idx + 1}
                </div>
              </div>
              <div
                style={{
                  fontFamily: RB25_BANGLA,
                  fontSize: 22,
                  color: C.muted,
                  marginTop: 4,
                }}
              >
                {a.bn}
              </div>
              <div
                style={{
                  marginTop: 12,
                  padding: "10px 14px",
                  borderRadius: 12,
                  background: "rgba(6, 10, 24, 0.78)",
                  fontFamily: RB25_MONO,
                  fontSize: 18,
                  color: C.text,
                  borderLeft: `4px solid ${a.color}`,
                }}
              >
                {a.prompt}
              </div>
            </div>
          );
        })}
      </div>

      {/* Shared Base LLM Engine at Bottom */}
      <div
        style={{
          marginTop: 26,
          padding: "22px 24px",
          borderRadius: 24,
          background: `linear-gradient(135deg, ${C.violet}28, ${C.cyan}22)`,
          border: `2px solid ${C.cyan}`,
          boxShadow: `0 0 36px ${C.cyan}33`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: baseS,
          transform: `translateY(${(1 - baseS) * 24}px) scale(${0.95 + baseS * 0.05})`,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: RB25_MONO,
              fontWeight: 700,
              fontSize: 18,
              color: C.cyan,
              letterSpacing: 2,
            }}
          >
            SHARED FOUNDATION
          </div>
          <div
            style={{
              fontFamily: RB25_DISPLAY,
              fontWeight: 800,
              fontSize: 32,
              color: C.text,
              marginTop: 4,
            }}
          >
            Same Base LLM Engine
          </div>
        </div>
        <div
          style={{
            padding: "12px 18px",
            borderRadius: 16,
            background: "rgba(6, 10, 24, 0.85)",
            border: `1.5px solid ${C.amber}`,
            fontFamily: RB25_MONO,
            fontWeight: 700,
            fontSize: 20,
            color: C.amber,
          }}
        >
          1 MODEL → 3 APPS
        </div>
      </div>
    </SceneShell>
  );
};

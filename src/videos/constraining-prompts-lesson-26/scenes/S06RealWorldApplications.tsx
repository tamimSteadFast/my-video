import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP26_DISPLAY, CP26_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Badge, SceneShell, SNAPPY, springAt, Title } from "../ui";

const APPS = [
  {
    title: "Customer Support Bot",
    desc: "Locked to store policies & order data",
    icon: "💬",
    color: C.cyan,
    delay: 115,
  },
  {
    title: "AI Code Assistant",
    desc: "Strict language, style & safety rules",
    icon: "💻",
    color: C.violet,
    delay: 165,
  },
  {
    title: "Resume Analyzer",
    desc: "Structured JSON scoring & skill extraction",
    icon: "📄",
    color: C.amber,
    delay: 215,
  },
  {
    title: "Content Generator",
    desc: "Brand tone, word cap & format control",
    icon: "✍️",
    color: C.green,
    delay: 265,
  },
];

export const S06RealWorldApplications: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(6);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={115} enabled={sfx} />
      <Sfx name="pop" at={165} enabled={sfx} />
      <Sfx name="pop" at={215} enabled={sfx} />
      <Sfx name="pop" at={265} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Badge color={C.violet} delay={2}>
          AI ENGINEERING USE CASES
        </Badge>

        <Title size={50} delay={6}>
          Real-World{" "}
          <span style={{ color: C.cyan }}>Software Applications</span>
        </Title>

        {/* Central Hub Pill */}
        <div
          style={{
            alignSelf: "center",
            padding: "12px 26px",
            borderRadius: 999,
            background: "rgba(34,211,238,0.16)",
            border: `1.5px solid ${C.cyan}`,
            fontFamily: CP26_MONO,
            fontWeight: 700,
            fontSize: 20,
            color: C.cyan,
            boxShadow: `0 0 24px ${C.cyan}33`,
          }}
        >
          CONSTRAINED LLM ENGINE ↓
        </div>

        {/* 4 Application Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {APPS.map((app) => {
            const s = springAt(frame, fps, app.delay, SNAPPY);
            return (
              <div
                key={app.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "20px 22px",
                  borderRadius: 22,
                  background: C.card,
                  border: `1.5px solid ${app.color}66`,
                  boxShadow: `0 12px 30px rgba(0,0,0,0.42)`,
                  opacity: s,
                  transform: `translateX(${(1 - s) * 32}px) scale(${
                    0.95 + s * 0.05
                  })`,
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 18,
                    background: `${app.color}1E`,
                    border: `1.5px solid ${app.color}77`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    flexShrink: 0,
                  }}
                >
                  {app.icon}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div
                    style={{
                      fontFamily: CP26_DISPLAY,
                      fontWeight: 800,
                      fontSize: 28,
                      color: C.text,
                    }}
                  >
                    {app.title}
                  </div>
                  <div
                    style={{
                      fontFamily: CP26_MONO,
                      fontSize: 18,
                      color: C.muted,
                    }}
                  >
                    {app.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};

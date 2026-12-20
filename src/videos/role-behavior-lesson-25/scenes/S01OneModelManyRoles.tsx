import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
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

const PERSONAS = [
  {
    name: "Teacher",
    bn: "শিক্ষক",
    tag: "Explain Concepts",
    color: C.cyan,
    delay: 82,
    icon: "🎓",
  },
  {
    name: "Software Engineer",
    bn: "সফটওয়্যার ইঞ্জিনিয়ার",
    tag: "Write & Debug Code",
    color: C.green,
    delay: 145,
    icon: "</>",
  },
  {
    name: "Interviewer",
    bn: "ইন্টারভিউয়ার",
    tag: "Conduct Mock Interviews",
    color: C.amber,
    delay: 195,
    icon: "🎙",
  },
] as const;

export const S01OneModelManyRoles: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(1);

  const pulse = 1 + Math.sin(frame / 10) * 0.05;
  const ringRot = frame * 1.1;
  const revealS = useSpring(265, HEAVY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="pop" at={82} enabled={sfx} />
      <Sfx name="pop" at={145} enabled={sfx} />
      <Sfx name="pop" at={195} enabled={sfx} />
      <Sfx name="chime" at={265} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Badge color={C.cyan} delay={4}>
          SYSTEM PROMPTING • HOOK
        </Badge>
        <Title size={58} delay={8}>
          একই AI Model,{" "}
          <span style={{ color: C.cyan }}>ভিন্ন ভিন্ন রূপ?</span>
        </Title>
      </div>

      {/* Central LLM Core Orb + Animated Persona Connections */}
      <div
        style={{
          marginTop: 34,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          flex: 1,
        }}
      >
        {/* Central Core */}
        <div
          style={{
            position: "relative",
            width: 210,
            height: 210,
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
              border: `2px dashed ${C.cyan}66`,
              transform: `rotate(${ringRot}deg)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 18,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${C.cyan}44 0%, ${C.violet}22 65%, transparent 100%)`,
              transform: `scale(${pulse})`,
              boxShadow: `0 0 60px ${C.cyan}44`,
            }}
          />
          <div
            style={{
              position: "relative",
              width: 146,
              height: 146,
              borderRadius: "50%",
              background: C.cardSolid,
              border: `2.5px solid ${C.cyan}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 36px ${C.cyan}55`,
            }}
          >
            <span
              style={{
                fontFamily: RB25_MONO,
                fontWeight: 700,
                fontSize: 32,
                color: C.cyan,
                letterSpacing: 2,
              }}
            >
              LLM
            </span>
            <span
              style={{
                fontFamily: RB25_MONO,
                fontSize: 16,
                color: C.muted,
                marginTop: 4,
              }}
            >
              SINGLE MODEL
            </span>
          </div>
        </div>

        {/* 3 Persona Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {PERSONAS.map((p) => {
            const s = springAt(frame, fps, p.delay, SNAPPY);
            const activeGlow = interpolate(
              frame,
              [p.delay, p.delay + 18, p.delay + 55],
              [0, 1, 0.45],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return (
              <div
                key={p.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  padding: "20px 24px",
                  borderRadius: 22,
                  background: C.card,
                  border: `2px solid ${p.color}${activeGlow > 0.6 ? "CC" : "55"}`,
                  boxShadow: `0 12px 34px rgba(0,0,0,0.42), 0 0 ${Math.round(activeGlow * 28)}px ${p.color}44`,
                  opacity: s,
                  transform: `translateX(${(1 - s) * 50}px) scale(${0.95 + s * 0.05})`,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 18,
                    background: `${p.color}20`,
                    border: `1.5px solid ${p.color}88`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: RB25_MONO,
                    fontWeight: 700,
                    fontSize: 28,
                    color: p.color,
                    flexShrink: 0,
                  }}
                >
                  {p.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: RB25_DISPLAY,
                      fontWeight: 800,
                      fontSize: 32,
                      color: C.text,
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      fontFamily: RB25_BANGLA,
                      fontWeight: 600,
                      fontSize: 22,
                      color: C.muted,
                      marginTop: 2,
                    }}
                  >
                    {p.bn} • <span style={{ color: p.color }}>{p.tag}</span>
                  </div>
                </div>
                <div
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    background: `${p.color}22`,
                    color: p.color,
                    fontFamily: RB25_MONO,
                    fontWeight: 700,
                    fontSize: 17,
                  }}
                >
                  ACTIVE
                </div>
              </div>
            );
          })}
        </div>

        {/* Concept Reveal Banner */}
        <div
          style={{
            width: "100%",
            marginTop: 8,
            padding: "24px 28px",
            borderRadius: 24,
            background: `linear-gradient(135deg, ${C.cyan}24 0%, ${C.violet}28 100%)`,
            border: `2px solid ${C.cyan}99`,
            boxShadow: `0 0 40px ${C.cyan}33`,
            textAlign: "center",
            opacity: revealS,
            transform: `translateY(${(1 - revealS) * 28}px) scale(${0.92 + revealS * 0.08})`,
          }}
        >
          <div
            style={{
              fontFamily: RB25_MONO,
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: 3,
              color: C.amber,
            }}
          >
            SYSTEM PROMPTING CONCEPT
          </div>
          <div
            style={{
              fontFamily: RB25_DISPLAY,
              fontWeight: 800,
              fontSize: 48,
              color: C.text,
              marginTop: 6,
            }}
          >
            Role <span style={{ color: C.cyan }}>&amp;</span> Behavior
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

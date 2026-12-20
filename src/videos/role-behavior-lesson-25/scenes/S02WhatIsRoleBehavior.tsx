import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RB25_BANGLA, RB25_DISPLAY, RB25_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  SceneShell,
  SNAPPY,
  springAt,
  SubtitleLine,
  Title,
  useSpring,
} from "../ui";

const PILLARS = [
  {
    key: "IDENTITY",
    bn: "পরিচয় (Role)",
    desc: "AI কী হিসেবে কাজ করবে",
    color: C.cyan,
    delay: 145,
  },
  {
    key: "PERSONALITY",
    bn: "ব্যক্তিত্ব (Tone)",
    desc: "AI-এর কথা বলার ধরন কেমন হবে",
    color: C.violet,
    delay: 200,
  },
  {
    key: "BEHAVIOR",
    bn: "আচরণ (Rules)",
    desc: "AI কীভাবে সমস্যার সমাধান করবে",
    color: C.green,
    delay: 255,
  },
] as const;

export const S02WhatIsRoleBehavior: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(2);

  const flowS = useSpring(340, SNAPPY);
  const packetPos = ((frame - 340) * 3.2) % 100;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="pop" at={145} enabled={sfx} />
      <Sfx name="pop" at={200} enabled={sfx} />
      <Sfx name="pop" at={255} enabled={sfx} />
      <Sfx name="chime" at={340} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.violet} delay={4}>
          CORE DEFINITION
        </Badge>
        <Title size={56} delay={8}>
          Role &amp; Behavior <span style={{ color: C.cyan }}>কী?</span>
        </Title>
        <SubtitleLine delay={16}>
          System Prompting-এর মাধ্যমে AI-এর পরিচয় ও আচরণ নির্ধারণ
        </SubtitleLine>
      </div>

      {/* System Prompt Blueprint Header */}
      <Card accent={C.cyan} delay={40} style={{ marginTop: 28 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: RB25_MONO,
              fontWeight: 700,
              fontSize: 20,
              color: C.cyan,
            }}
          >
            system_prompt.config
          </span>
          <span
            style={{
              fontFamily: RB25_MONO,
              fontSize: 16,
              color: C.green,
              padding: "4px 12px",
              borderRadius: 999,
              background: `${C.green}22`,
            }}
          >
            INSTRUCTION LAYER
          </span>
        </div>

        {/* 3 Pillars */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {PILLARS.map((p, idx) => {
            const s = springAt(frame, fps, p.delay, SNAPPY);
            return (
              <div
                key={p.key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "18px 20px",
                  borderRadius: 18,
                  background: "rgba(6, 10, 24, 0.72)",
                  border: `1.5px solid ${p.color}66`,
                  opacity: s,
                  transform: `translateY(${(1 - s) * 20}px)`,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: `${p.color}22`,
                    border: `1.5px solid ${p.color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: RB25_MONO,
                    fontWeight: 800,
                    fontSize: 22,
                    color: p.color,
                    flexShrink: 0,
                  }}
                >
                  0{idx + 1}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: RB25_DISPLAY,
                      fontWeight: 800,
                      fontSize: 28,
                      color: C.text,
                    }}
                  >
                    {p.key}{" "}
                    <span
                      style={{
                        fontFamily: RB25_BANGLA,
                        fontSize: 24,
                        color: p.color,
                      }}
                    >
                      • {p.bn}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: RB25_BANGLA,
                      fontSize: 22,
                      color: C.muted,
                      marginTop: 2,
                    }}
                  >
                    {p.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Instruction -> AI Model -> User Interaction Flow */}
      <div
        style={{
          marginTop: 28,
          padding: "24px 22px",
          borderRadius: 24,
          background: C.card,
          border: `1.5px solid ${C.amber}55`,
          opacity: flowS,
          transform: `translateY(${(1 - flowS) * 24}px)`,
        }}
      >
        <div
          style={{
            fontFamily: RB25_MONO,
            fontWeight: 700,
            fontSize: 18,
            color: C.amber,
            letterSpacing: 2,
            marginBottom: 18,
            textAlign: "center",
          }}
        >
          INSTRUCTION → INTERACTION FLOW
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          {[
            { label: "Instruction", color: C.amber },
            { label: "AI Model", color: C.cyan },
            { label: "Interaction", color: C.green },
          ].map((node, i) => (
            <React.Fragment key={node.label}>
              <div
                style={{
                  flex: 1,
                  padding: "16px 10px",
                  borderRadius: 16,
                  background: `${node.color}1A`,
                  border: `1.5px solid ${node.color}88`,
                  textAlign: "center",
                  fontFamily: RB25_DISPLAY,
                  fontWeight: 700,
                  fontSize: 22,
                  color: C.text,
                }}
              >
                {node.label}
              </div>
              {i < 2 && (
                <div
                  style={{
                    width: 44,
                    height: 6,
                    borderRadius: 99,
                    background: "rgba(255,255,255,0.14)",
                    position: "relative",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      width: 18,
                      borderRadius: 99,
                      background: C.cyan,
                      boxShadow: `0 0 10px ${C.cyan}`,
                      left: `${interpolate(packetPos, [0, 100], [-30, 100])}%`,
                    }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </SceneShell>
  );
};

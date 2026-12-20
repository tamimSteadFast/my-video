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
} from "../ui";

const GUARDRAILS = [
  {
    name: "Testing",
    bn: "নিয়মিত Prompt ও Output যাচাই",
    color: C.cyan,
    delay: 175,
  },
  {
    name: "Validation",
    bn: "Schema ও Accuracy ভ্যালিডেশন",
    color: C.amber,
    delay: 215,
  },
  {
    name: "Safety",
    bn: "Guardrails ও Policy সুরক্ষা",
    color: C.green,
    delay: 255,
  },
] as const;

export const S08ProductionGuardrails: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(8);

  const gaugeVal = Math.round(
    interpolate(frame, [35, 110], [50, 92], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="pop" at={215} enabled={sfx} />
      <Sfx name="chime" at={255} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.red} delay={4}>
          PRODUCTION REALITY CHECK
        </Badge>
        <Title size={54} delay={8}>
          Guide করে,{" "}
          <span style={{ color: C.red }}>100% Guarantee নয়</span>
        </Title>
        <SubtitleLine delay={16}>
          System Prompt-এর পাশাপাশি Engineering Guardrails জরুরি
        </SubtitleLine>
      </div>

      {/* Caution Accuracy Meter */}
      <Card accent={C.red} delay={28} style={{ marginTop: 30 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: RB25_MONO,
                fontWeight: 700,
                fontSize: 18,
                color: C.red,
                letterSpacing: 2,
              }}
            >
              PROMPT GUIDANCE ONLY
            </div>
            <div
              style={{
                fontFamily: RB25_BANGLA,
                fontSize: 25,
                fontWeight: 700,
                color: C.text,
                marginTop: 4,
              }}
            >
              শতভাগ নির্ভুল Output নিশ্চিত নয়
            </div>
          </div>
          <div
            style={{
              fontFamily: RB25_MONO,
              fontWeight: 800,
              fontSize: 42,
              color: C.amber,
            }}
          >
            ~{gaugeVal}%
          </div>
        </div>
        <div
          style={{
            marginTop: 16,
            height: 12,
            borderRadius: 99,
            background: "rgba(255,255,255,0.12)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${gaugeVal}%`,
              height: "100%",
              borderRadius: 99,
              background: `linear-gradient(90deg, ${C.amber}, ${C.red})`,
            }}
          />
        </div>
      </Card>

      {/* 3 Interlocking Production Guardrails */}
      <div
        style={{
          marginTop: 30,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {GUARDRAILS.map((g, idx) => {
          const s = springAt(frame, fps, g.delay, SNAPPY);
          return (
            <div
              key={g.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "22px 24px",
                borderRadius: 22,
                background: C.card,
                border: `2px solid ${g.color}77`,
                boxShadow: `0 14px 36px rgba(0,0,0,0.42)`,
                opacity: s,
                transform: `translateX(${(1 - s) * 40}px)`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: `${g.color}22`,
                  border: `1.5px solid ${g.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: RB25_MONO,
                  fontWeight: 800,
                  fontSize: 24,
                  color: g.color,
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
                    fontSize: 32,
                    color: g.color,
                  }}
                >
                  {g.name}
                </div>
                <div
                  style={{
                    fontFamily: RB25_BANGLA,
                    fontSize: 23,
                    color: C.muted,
                    marginTop: 2,
                  }}
                >
                  {g.bn}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};

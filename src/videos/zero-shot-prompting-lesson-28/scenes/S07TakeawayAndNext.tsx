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
  HEAVY,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

export const S07TakeawayAndNext: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(7);

  // Beats aligned to WAV pauses (11.060s = 332 frames):
  // 0.00-4.73s (f 0-142): "মনে রাখবে, Zero-Shot Prompting মানে AI আগে কিছুই শেখেনি, এমন নয়।"
  // 4.73-8.36s (f 142-251): "বরং নির্দিষ্ট Task-এর জন্য তাকে কোনো Example দেওয়া হয়নি।"
  // 8.36-11.06s (f 251-332): "পরবর্তী Lesson-এ আমরা শিখব Few-Shot Prompting।"
  const mythSpring = springAt(frame, fps, 24, SNAPPY);
  const truthSpring = springAt(frame, fps, 142, BOUNCY);
  const nextSpring = springAt(frame, fps, 251, HEAVY);

  const mythDim = interpolate(truthSpring, [0, 1], [1, 0.52]);
  const sealRot = frame * 1.25;
  const glow = 0.55 + Math.sin(frame / 6) * 0.45;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={24} enabled={sfx} />
      <Sfx name="chime" at={142} enabled={sfx} />
      <Sfx name="riser" at={246} enabled={sfx} />
      <Sfx name="pop" at={254} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Badge color={C.green} delay={2}>
          KEY TAKEAWAY
        </Badge>

        <Title size={48} delay={6}>
          Remember This{" "}
          <span style={{ color: C.cyan }}>Core Principle</span>
        </Title>

        {/* Myth Card (Strikethrough) */}
        <div
          style={{
            padding: "18px 22px",
            borderRadius: 22,
            background: "rgba(251, 113, 133, 0.09)",
            border: `1.5px solid ${C.red}55`,
            opacity: mythSpring * mythDim,
            transform: `translateY(${(1 - mythSpring) * 20}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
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
                fontSize: 15,
                fontWeight: 700,
                color: C.red,
                letterSpacing: 1.5,
              }}
            >
              ✕ COMMON MYTH
            </span>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 14,
                fontWeight: 700,
                padding: "3px 10px",
                borderRadius: 999,
                background: `${C.red}24`,
                color: C.red,
              }}
            >
              FALSE
            </span>
          </div>
          <div
            style={{
              fontFamily: ZS28_BANGLA,
              fontSize: 25,
              fontWeight: 700,
              color: C.muted,
              textDecoration: "line-through",
            }}
          >
            &quot;AI আগে কিছুই শেখেনি&quot;
          </div>
        </div>

        {/* Truth Card (Emerald) */}
        <Card
          accent={C.green}
          delay={140}
          style={{
            padding: "22px 24px",
            background: "rgba(52, 211, 153, 0.12)",
            borderColor: `${C.green}99`,
            boxShadow: `0 0 36px rgba(52, 211, 153, 0.22)`,
            opacity: truthSpring,
            transform: `translateY(${(1 - truthSpring) * 22}px) scale(${
              0.94 + truthSpring * 0.06
            })`,
            display: "flex",
            flexDirection: "column",
            gap: 10,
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
                fontSize: 15,
                fontWeight: 700,
                color: C.green,
                letterSpacing: 1.5,
              }}
            >
              ✓ REALITY OF ZERO-SHOT
            </span>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 14,
                fontWeight: 700,
                padding: "3px 10px",
                borderRadius: 999,
                background: `${C.green}26`,
                color: C.green,
              }}
            >
              PRE-TRAINED LLM
            </span>
          </div>
          <div
            style={{
              fontFamily: ZS28_DISPLAY,
              fontWeight: 800,
              fontSize: 28,
              color: C.text,
              lineHeight: 1.25,
            }}
          >
            No Task-Specific Examples in the Prompt
          </div>
          <div
            style={{
              fontFamily: ZS28_BANGLA,
              fontWeight: 600,
              fontSize: 22,
              color: C.green,
            }}
          >
            নির্দিষ্ট Task-এর জন্য কোনো Example দেওয়া হয়নি।
          </div>
        </Card>

        {/* Next Lesson Teaser + Completion Seal */}
        <div
          style={{
            padding: "22px 24px",
            borderRadius: 24,
            background:
              "linear-gradient(135deg, rgba(167,139,250,0.18), rgba(34,211,238,0.14))",
            border: `2px solid rgba(167, 139, 250, ${0.45 + glow * 0.45})`,
            boxShadow: `0 0 42px rgba(167, 139, 250, 0.25)`,
            opacity: nextSpring,
            transform: `translateY(${(1 - nextSpring) * 26}px) scale(${
              0.93 + nextSpring * 0.07
            })`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: C.amber,
                letterSpacing: 2,
              }}
            >
              UP NEXT • LESSON 29 →
            </span>
            <span
              style={{
                fontFamily: ZS28_DISPLAY,
                fontWeight: 800,
                fontSize: 36,
                color: C.text,
                lineHeight: 1.1,
              }}
            >
              Few-Shot Prompting
            </span>
            <span
              style={{
                fontFamily: ZS28_BANGLA,
                fontSize: 21,
                fontWeight: 600,
                color: C.muted,
              }}
            >
              পরবর্তী Lesson-এ আমরা শিখব Few-Shot Prompting
            </span>
          </div>

          {/* Rotating Completion Seal */}
          <svg
            width={92}
            height={92}
            viewBox="0 0 92 92"
            style={{ flexShrink: 0 }}
          >
            <g transform={`rotate(${sealRot} 46 46)`}>
              <circle
                cx={46}
                cy={46}
                r={39}
                fill="none"
                stroke={C.cyan}
                strokeWidth={2.5}
                strokeDasharray="10 7"
              />
            </g>
            <circle
              cx={46}
              cy={46}
              r={28}
              fill={`${C.violet}33`}
              stroke={C.violet}
              strokeWidth={2}
            />
            <text
              x={46}
              y={52}
              textAnchor="middle"
              fill={C.text}
              fontFamily={ZS28_MONO}
              fontWeight="700"
              fontSize="18"
            >
              L28
            </text>
          </svg>
        </div>
      </div>
    </SceneShell>
  );
};

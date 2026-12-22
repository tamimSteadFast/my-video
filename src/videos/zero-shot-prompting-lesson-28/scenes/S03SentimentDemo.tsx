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
  CodeWindow,
  FlowConnector,
  progressAt,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

export const S03SentimentDemo: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(3);

  // Beats aligned to WAV pauses (14.050s = 422 frames):
  // 0.00-4.58s (f 0-137): "ধরো, তুমি AI-কে বললে, Classify the sentiment of this sentence।"
  // 4.58-7.47s (f 137-224): "I love learning Artificial Intelligence।"
  // 7.47-9.94s (f 224-298): "এখানে কোনো Example দেওয়া হয়নি।"
  // 9.94-14.05s (f 298-422): "AI নিজেই বুঝতে পারছে Sentence-টি Positive Sentiment প্রকাশ করছে।"
  const instrChars = Math.floor(
    interpolate(frame, [28, 118], [0, 40], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const instrText = "Classify the sentiment of this sentence:".slice(
    0,
    instrChars
  );

  const sentenceSpring = springAt(frame, fps, 138, SNAPPY);
  const zeroExSpring = springAt(frame, fps, 224, BOUNCY);
  const resultSpring = springAt(frame, fps, 298, BOUNCY);
  const meterProg = progressAt(frame, 304, 352);
  const confidencePct = Math.round(meterProg * 99);

  const glowPulse = 0.55 + Math.sin(frame / 6) * 0.45;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={32} enabled={sfx} />
      <Sfx name="pop" at={138} enabled={sfx} />
      <Sfx name="click" at={224} enabled={sfx} />
      <Sfx name="chime" at={298} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Badge color={C.cyan} delay={2}>
          LIVE ZERO-SHOT DEMO
        </Badge>

        <Title size={48} delay={6}>
          Sentiment <span style={{ color: C.green }}>Classification</span>
        </Title>

        {/* Prompt Editor Window */}
        <CodeWindow
          filename="zero_shot_prompt.txt"
          statusLabel="0-SHOT"
          statusColor={C.cyan}
          accent={C.cyan}
          delay={16}
          style={{ padding: "18px 20px", gap: 14 }}
        >
          {/* Instruction Line */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 1.5,
              }}
            >
              INSTRUCTION
            </span>
            <div
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 21,
                fontWeight: 700,
                color: C.text,
                background: "rgba(34,211,238,0.09)",
                padding: "12px 14px",
                borderRadius: 12,
                border: `1px solid ${C.cyan}44`,
                minHeight: 50,
              }}
            >
              {instrText}
              {frame < 130 && frame % 12 < 6 ? (
                <span style={{ color: C.cyan }}>▍</span>
              ) : null}
            </div>
          </div>

          {/* Input Sentence */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 6,
              opacity: sentenceSpring,
              transform: `translateY(${(1 - sentenceSpring) * 18}px)`,
            }}
          >
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: C.amber,
                letterSpacing: 1.5,
              }}
            >
              INPUT SENTENCE
            </span>
            <div
              style={{
                fontFamily: ZS28_DISPLAY,
                fontSize: 26,
                fontWeight: 700,
                color: C.text,
                background: "rgba(251,191,36,0.09)",
                padding: "14px 16px",
                borderRadius: 14,
                border: `1.5px solid ${C.amber}66`,
                lineHeight: 1.35,
              }}
            >
              &quot;I{" "}
              <span
                style={{
                  color: C.green,
                  background: `${C.green}22`,
                  padding: "2px 8px",
                  borderRadius: 8,
                }}
              >
                love learning
              </span>{" "}
              Artificial Intelligence.&quot;
            </div>
          </div>

          {/* Zero Examples Callout */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 14px",
              borderRadius: 12,
              background: "rgba(167,139,250,0.12)",
              border: `1px dashed ${C.violet}88`,
              opacity: zeroExSpring,
              transform: `scale(${0.92 + zeroExSpring * 0.08})`,
            }}
          >
            <span
              style={{
                fontFamily: ZS28_BANGLA,
                fontSize: 21,
                fontWeight: 700,
                color: C.violet,
              }}
            >
              কোনো Example দেওয়া হয়নি
            </span>
            <span
              style={{
                fontFamily: ZS28_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: C.amber,
                padding: "3px 10px",
                borderRadius: 999,
                background: `${C.amber}22`,
              }}
            >
              EXAMPLES = 0
            </span>
          </div>
        </CodeWindow>

        <FlowConnector
          height={42}
          color={C.green}
          fromFrame={272}
          label="AI INFERENCE"
        />

        {/* Sentiment Result Card */}
        <div
          style={{
            padding: "22px 24px",
            borderRadius: 24,
            background: "rgba(52, 211, 153, 0.12)",
            border: `2px solid rgba(52, 211, 153, ${0.48 + glowPulse * 0.45})`,
            boxShadow: `0 0 40px rgba(52, 211, 153, 0.24)`,
            opacity: resultSpring,
            transform: `translateY(${(1 - resultSpring) * 24}px) scale(${
              0.94 + resultSpring * 0.06
            })`,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: C.green,
                  letterSpacing: 1.6,
                }}
              >
                AI PREDICTION
              </span>
              <span
                style={{
                  fontFamily: ZS28_DISPLAY,
                  fontWeight: 800,
                  fontSize: 38,
                  color: C.green,
                  lineHeight: 1.1,
                }}
              >
                Positive Sentiment ✓
              </span>
            </div>

            <div
              style={{
                padding: "10px 16px",
                borderRadius: 16,
                background: "rgba(6, 10, 24, 0.78)",
                border: `1.5px solid ${C.green}77`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 28,
                  fontWeight: 700,
                  color: C.green,
                  lineHeight: 1,
                }}
              >
                {confidencePct}%
              </div>
              <div
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 12,
                  color: C.muted,
                  marginTop: 3,
                }}
              >
                POSITIVE
              </div>
            </div>
          </div>

          {/* Animated Sentiment Polarity Bar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: ZS28_MONO,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              <span style={{ color: C.red }}>NEGATIVE</span>
              <span style={{ color: C.muted }}>NEUTRAL</span>
              <span style={{ color: C.green }}>POSITIVE</span>
            </div>
            <div
              style={{
                height: 12,
                borderRadius: 999,
                background: "rgba(255,255,255,0.10)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${meterProg * 96}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${C.cyan}, ${C.green})`,
                  boxShadow: `0 0 16px ${C.green}`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

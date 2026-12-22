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
  HEAVY,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

export const S01ZeroShotHook: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(1);

  // Beats aligned to WAV pauses (12.190s = 366 frames):
  // 0.00-4.84s (f 0-145): ChatGPT with NO example, given a task
  // 4.84-7.86s (f 145-236): Still AI gives the right answer!
  // 7.86-9.46s (f 236-284): "কিন্তু কীভাবে?" (But how?)
  // 9.46-12.19s (f 284-366): "আজ আমরা শিখব Zero-Shot Prompting।"
  const promptChars = Math.floor(
    interpolate(frame, [26, 98], [0, 44], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const promptText = 'Summarize this research abstract in 1 line.'.slice(
    0,
    promptChars
  );
  const noExSpring = springAt(frame, fps, 62, BOUNCY);
  const replySpring = springAt(frame, fps, 146, SNAPPY);
  const howSpring = springAt(frame, fps, 236, BOUNCY);
  const revealSpring = springAt(frame, fps, 286, HEAVY);

  const isReveal = frame >= 284;
  const isHow = frame >= 236 && frame < 284;
  const pulse = 0.55 + Math.sin(frame / 7) * 0.45;
  const chatDim = interpolate(revealSpring, [0, 1], [1, 0.42]);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={62} enabled={sfx} />
      <Sfx name="chime" at={146} enabled={sfx} />
      <Sfx name="pop" at={236} enabled={sfx} />
      <Sfx name="riser" at={280} enabled={sfx} />
      <Sfx name="chime" at={292} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Badge
          color={isReveal ? C.cyan : isHow ? C.amber : C.violet}
          delay={2}
        >
          {isReveal
            ? "LESSON 28 • PROMPT ENGINEERING"
            : isHow
              ? "CURIOSITY CHECK"
              : "CHATGPT SCENARIO"}
        </Badge>

        <Title size={52} delay={6}>
          Zero Examples.{" "}
          <span style={{ color: C.green }}>Still Accurate.</span>
        </Title>

        {/* ChatGPT Live Interaction Mockup */}
        <div style={{ opacity: chatDim }}>
          <CodeWindow
            filename="chatgpt.session • prompt"
            statusLabel="EXAMPLES: 0"
            statusColor={C.amber}
            accent={frame >= 146 ? C.green : C.cyan}
            delay={16}
            style={{ padding: "18px 20px", gap: 14 }}
          >
            {/* User Prompt Row */}
            <div
              style={{
                padding: "14px 16px",
                borderRadius: 16,
                background: "rgba(34, 211, 238, 0.08)",
                border: `1px solid ${C.cyan}44`,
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
                    color: C.cyan,
                    letterSpacing: 1.4,
                  }}
                >
                  USER PROMPT
                </span>
                <span
                  style={{
                    fontFamily: ZS28_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: 999,
                    background: `${C.amber}24`,
                    border: `1px solid ${C.amber}77`,
                    color: C.amber,
                    opacity: noExSpring,
                    transform: `scale(${0.85 + noExSpring * 0.15})`,
                  }}
                >
                  NO EXAMPLES GIVEN ✕
                </span>
              </div>
              <div
                style={{
                  fontFamily: ZS28_MONO,
                  fontSize: 21,
                  fontWeight: 600,
                  color: C.text,
                  minHeight: 30,
                }}
              >
                &quot;{promptText}
                {frame < 120 && frame % 14 < 7 ? (
                  <span style={{ color: C.cyan }}>▍</span>
                ) : null}
                &quot;
              </div>
            </div>

            <FlowConnector
              height={34}
              color={frame >= 146 ? C.green : C.cyan}
              fromFrame={115}
              label="DIRECT TASK"
            />

            {/* AI Accurate Response */}
            <div
              style={{
                padding: "14px 16px",
                borderRadius: 16,
                background: "rgba(52, 211, 153, 0.12)",
                border: `1.5px solid ${C.green}88`,
                boxShadow: `0 0 28px rgba(52, 211, 153, 0.18)`,
                opacity: replySpring,
                transform: `translateY(${(1 - replySpring) * 18}px) scale(${
                  0.96 + replySpring * 0.04
                })`,
                display: "flex",
                flexDirection: "column",
                gap: 6,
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
                    letterSpacing: 1.4,
                  }}
                >
                  AI RESPONSE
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
                  ACCURATE OUTPUT ✓
                </span>
              </div>
              <div
                style={{
                  fontFamily: ZS28_DISPLAY,
                  fontSize: 21,
                  fontWeight: 600,
                  color: C.text,
                  lineHeight: 1.38,
                }}
              >
                &quot;Transformers scale language understanding by modeling
                global token context in parallel.&quot;
              </div>
            </div>
          </CodeWindow>
        </div>

        {/* Curiosity Beat + Hero Zero-Shot Reveal */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {/* Curiosity pill: কিন্তু কীভাবে? */}
          <div
            style={{
              alignSelf: "center",
              padding: "12px 26px",
              borderRadius: 999,
              background: `rgba(251, 191, 36, 0.14)`,
              border: `1.5px solid rgba(251, 191, 36, ${0.45 + pulse * 0.45})`,
              boxShadow: `0 0 28px rgba(251, 191, 36, 0.25)`,
              opacity: howSpring,
              transform: `scale(${0.86 + howSpring * 0.14})`,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: ZS28_DISPLAY,
                fontWeight: 800,
                fontSize: 28,
                color: C.amber,
              }}
            >
              ?
            </span>
            <span
              style={{
                fontFamily: ZS28_BANGLA,
                fontWeight: 700,
                fontSize: 30,
                color: C.amber,
              }}
            >
              কিন্তু কীভাবে?
            </span>
          </div>

          {/* Hero Topic Reveal Card */}
          <div
            style={{
              padding: "24px 26px",
              borderRadius: 24,
              background:
                "linear-gradient(135deg, rgba(34,211,238,0.18), rgba(167,139,250,0.16))",
              border: `2px solid ${C.cyan}99`,
              boxShadow: `0 0 46px rgba(34,211,238,0.28)`,
              opacity: revealSpring,
              transform: `translateY(${(1 - revealSpring) * 28}px) scale(${
                0.92 + revealSpring * 0.08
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
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: 2.2,
                  color: C.cyan,
                }}
              >
                TODAY&apos;S TOPIC
              </span>
              <span
                style={{
                  fontFamily: ZS28_DISPLAY,
                  fontWeight: 800,
                  fontSize: 44,
                  color: C.text,
                  letterSpacing: -1,
                  lineHeight: 1.1,
                }}
              >
                Zero-Shot Prompting
              </span>
            </div>
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 22,
                background: `${C.cyan}24`,
                border: `2px solid ${C.cyan}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: `0 0 26px ${C.cyan}44`,
              }}
            >
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontWeight: 700,
                  fontSize: 34,
                  color: C.cyan,
                  lineHeight: 1,
                }}
              >
                0×
              </span>
              <span
                style={{
                  fontFamily: ZS28_MONO,
                  fontWeight: 700,
                  fontSize: 13,
                  color: C.text,
                  marginTop: 2,
                }}
              >
                SHOT
              </span>
            </div>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

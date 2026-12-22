import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SO27_BANGLA, SO27_DISPLAY, SO27_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  FlowConnector,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

const CHAOTIC_RUNS = [
  {
    run: "RUN #1",
    format: "PROSE",
    text: '"Sure! The price is around $1200 for the phone."',
    color: C.amber,
    delay: 255,
  },
  {
    run: "RUN #2",
    format: "BULLETS",
    text: "• Item: iPhone  • Max: 1200 USD  • Category: Tech",
    color: C.violet,
    delay: 288,
  },
  {
    run: "RUN #3",
    format: "CASUAL",
    text: '"Hey there — iPhone fits your 1200 dollar budget!"',
    color: C.red,
    delay: 320,
  },
];

export const S01InconsistentAiProblem: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(1);

  // Beats aligned to WAV pauses:
  // 0.0-3.1s (f 0-93): AI Application + User question
  // 3.1-8.6s (f 93-258): Want specific format
  // 8.6-11.8s (f 258-355): AI responds differently every time
  // 11.8-14.9s (f 355-448): Backend fails to process data
  const querySpring = springAt(frame, fps, 68, SNAPPY);
  const formatTargetSpring = springAt(frame, fps, 155, SNAPPY);
  const crashSpring = springAt(frame, fps, 358, SNAPPY);

  const isChaos = frame >= 255;
  const isCrash = frame >= 358;
  const crashShake =
    isCrash && frame < 395 ? Math.sin((frame - 358) * 1.9) * 5 : 0;
  const errorPulse = 0.55 + Math.sin(frame / 6) * 0.45;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={68} enabled={sfx} />
      <Sfx name="click" at={155} enabled={sfx} />
      <Sfx name="click" at={255} enabled={sfx} />
      <Sfx name="click" at={288} enabled={sfx} />
      <Sfx name="click" at={320} enabled={sfx} />
      <Sfx name="riser" at={355} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Badge color={isCrash ? C.red : isChaos ? C.amber : C.cyan} delay={2}>
          {isCrash
            ? "BACKEND FAILURE"
            : isChaos
              ? "INCONSISTENT RESPONSES"
              : "AI APPLICATION CHALLENGE"}
        </Badge>

        <Title size={52} delay={6}>
          When AI Answers{" "}
          <span style={{ color: isCrash ? C.red : C.amber }}>
            Differently Every Time
          </span>
        </Title>

        {/* AI Application Mockup */}
        <Card
          accent={isChaos ? C.amber : C.cyan}
          delay={18}
          style={{
            padding: "20px 22px",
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
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 1.5,
              }}
            >
              AI APPLICATION • LIVE REQUEST
            </span>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 15,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background: isChaos ? `${C.red}22` : `${C.cyan}20`,
                color: isChaos ? C.red : C.cyan,
              }}
            >
              {isChaos ? "FORMAT DRIFT ⚠" : "EXPECTED FORMAT"}
            </span>
          </div>

          {/* User Query Bubble */}
          <div
            style={{
              padding: "14px 18px",
              borderRadius: 16,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.14)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              opacity: querySpring,
              transform: `translateY(${(1 - querySpring) * 16}px)`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <span
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 14,
                  color: C.muted,
                  fontWeight: 700,
                }}
              >
                USER QUESTION
              </span>
              <span
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 21,
                  color: C.text,
                  fontWeight: 700,
                }}
              >
                &quot;Find me an iPhone under $1200&quot;
              </span>
            </div>
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 12,
                background: `${C.cyan}22`,
                border: `1px solid ${C.cyan}66`,
                fontFamily: SO27_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: C.cyan,
                opacity: formatTargetSpring,
                transform: `scale(${0.9 + formatTargetSpring * 0.1})`,
                whiteSpace: "nowrap",
              }}
            >
              {"{ JSON? }"}
            </div>
          </div>

          {/* Chaotic Multi-Run Responses */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CHAOTIC_RUNS.map((item) => {
              const s = springAt(frame, fps, item.delay, SNAPPY);
              return (
                <div
                  key={item.run}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    background: `${item.color}14`,
                    border: `1.5px solid ${item.color}66`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    opacity: s,
                    transform: `translateX(${(1 - s) * 26}px)`,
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
                        fontFamily: SO27_MONO,
                        fontSize: 15,
                        fontWeight: 700,
                        color: item.color,
                      }}
                    >
                      {item.run}
                    </span>
                    <span
                      style={{
                        fontFamily: SO27_MONO,
                        fontSize: 14,
                        fontWeight: 700,
                        color: item.color,
                        padding: "2px 8px",
                        borderRadius: 999,
                        background: `${item.color}20`,
                      }}
                    >
                      {item.format}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: SO27_MONO,
                      fontSize: 19,
                      color: C.text,
                      lineHeight: 1.35,
                    }}
                  >
                    {item.text}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Conduit to Backend Parser */}
        <FlowConnector
          height={42}
          color={isCrash ? C.red : C.amber}
          fromFrame={340}
          label="SEND TO BACKEND"
        />

        {/* Backend Crash Card */}
        <div
          style={{
            padding: "20px 24px",
            borderRadius: 22,
            background: "rgba(251,113,133,0.13)",
            border: `2px solid rgba(251,113,133,${0.48 + errorPulse * 0.45})`,
            boxShadow: `0 0 36px rgba(251,113,133,0.28)`,
            opacity: crashSpring,
            transform: `translateX(${crashShake}px) translateY(${
              (1 - crashSpring) * 26
            }px) scale(${0.95 + crashSpring * 0.05})`,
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
                fontFamily: SO27_DISPLAY,
                fontWeight: 800,
                fontSize: 28,
                color: C.red,
              }}
            >
              ✕ Backend Parser Failed
            </span>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 16,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.red}28`,
                color: C.red,
              }}
            >
              ERR_PARSE
            </span>
          </div>
          <div
            style={{
              fontFamily: SO27_MONO,
              fontSize: 19,
              color: C.text,
              background: "rgba(6,10,24,0.75)",
              padding: "10px 14px",
              borderRadius: 12,
              border: `1px solid ${C.red}55`,
            }}
          >
            SyntaxError: Unexpected token &apos;S&apos; in JSON at position 0
          </div>
          <div
            style={{
              fontFamily: SO27_BANGLA,
              fontSize: 23,
              fontWeight: 600,
              color: C.muted,
              opacity: interpolate(frame, [372, 392], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            অনির্দিষ্ট Format → Backend-এ Data Process করা কঠিন!
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

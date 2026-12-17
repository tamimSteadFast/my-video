import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, INF24_BANGLA, INF24_DISPLAY, INF24_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Center,
  EngineFrame,
  Label,
  SceneShell,
  Title,
  springAt,
  useProgress,
  useSpring,
} from "../ui";

export const S07MetricsObservability: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(7);

  // Beat timings:
  // 0-156: Latency & Time To First Token (TTFT)
  // 156-308: Throughput, Tokens Per Second, GPU Utilization
  // 308-451: Not enough to just run a model -> Must run efficiently!

  const gpuPct = Math.round(
    interpolate(frame, [220, 295], [18, 94], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const tokPerSec = Math.round(
    interpolate(frame, [175, 250], [24, 118], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const reqPerSec = Math.round(
    interpolate(frame, [145, 225], [350, 4250], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const ringRadius = 48;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - gpuPct / 100);

  const sparkProg = useProgress(145, 240);
  const verdictSp = useSpring(312);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={32} enabled={sfx} />
      <Sfx name="pop" at={88} enabled={sfx} />
      <Sfx name="pop" at={156} enabled={sfx} />
      <Sfx name="pop" at={200} enabled={sfx} />
      <Sfx name="click" at={245} enabled={sfx} />
      <Sfx name="chime" at={318} enabled={sfx} />

      <Center gap={16}>
        <Label color={C.amber} delay={0}>
          OBSERVABILITY & MONITORING
        </Label>
        <Title size={58} delay={6}>
          Key <span style={{ color: C.amber }}>Inference Metrics</span>
        </Title>

        {/* Grafana-style Telemetry Command Center */}
        <EngineFrame
          color={C.cyan}
          label="INFERENCE TELEMETRY • LIVE"
          rightLabel="● HEALTHY"
          rightColor={C.green}
          delay={14}
        >
          {/* Row 1: Latency + TTFT */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                opacity: springAt(frame, fps, 28),
                padding: "16px 18px",
                borderRadius: 18,
                background: "rgba(34,211,238,0.10)",
                border: `1.5px solid ${C.cyan}`,
              }}
            >
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: C.cyan,
                }}
              >
                01 • LATENCY (P95)
              </div>
              <div
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 42,
                  color: C.text,
                  marginTop: 4,
                }}
              >
                142ms
              </div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 15,
                  color: C.green,
                }}
              >
                ▼ END-TO-END DELAY
              </div>
            </div>

            <div
              style={{
                opacity: springAt(frame, fps, 85),
                padding: "16px 18px",
                borderRadius: 18,
                background: "rgba(251,191,36,0.10)",
                border: `1.5px solid ${C.amber}`,
              }}
            >
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: C.amber,
                }}
              >
                02 • TTFT
              </div>
              <div
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 42,
                  color: C.text,
                  marginTop: 4,
                }}
              >
                88ms
              </div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 15,
                  color: C.amber,
                }}
              >
                TIME TO FIRST TOKEN
              </div>
            </div>
          </div>

          {/* Row 2: Throughput + Tokens/Sec */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                opacity: springAt(frame, fps, 152),
                padding: "16px 18px",
                borderRadius: 18,
                background: "rgba(167,139,250,0.12)",
                border: `1.5px solid ${C.violet}`,
              }}
            >
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: C.violet,
                }}
              >
                03 • THROUGHPUT
              </div>
              <div
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 38,
                  color: C.text,
                  marginTop: 4,
                }}
              >
                {reqPerSec.toLocaleString()}/s
              </div>
              <svg width={320} height={36} style={{ marginTop: 6 }}>
                <path
                  d="M 4 30 L 65 24 L 125 26 L 185 14 L 245 16 L 312 6"
                  fill="none"
                  stroke={C.violet}
                  strokeWidth={4}
                  strokeDasharray={340}
                  strokeDashoffset={interpolate(sparkProg, [0, 1], [340, 0])}
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div
              style={{
                opacity: springAt(frame, fps, 195),
                padding: "16px 18px",
                borderRadius: 18,
                background: "rgba(52,211,153,0.12)",
                border: `1.5px solid ${C.green}`,
              }}
            >
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: C.green,
                }}
              >
                04 • TOKENS / SEC
              </div>
              <div
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 42,
                  color: C.text,
                  marginTop: 4,
                }}
              >
                {tokPerSec} tok/s
              </div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 15,
                  color: C.green,
                }}
              >
                STREAMING VELOCITY
              </div>
            </div>
          </div>

          {/* Row 3: GPU Utilization Radial Gauge */}
          <div
            style={{
              opacity: springAt(frame, fps, 232),
              padding: "14px 20px",
              borderRadius: 18,
              background: "rgba(255,255,255,0.04)",
              border: `1.5px solid ${C.green}88`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.green,
                }}
              >
                05 • GPU UTILIZATION
              </div>
              <div
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 30,
                  color: C.text,
                  marginTop: 4,
                }}
              >
                Compute & HBM Efficiency
              </div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 16,
                  color: C.muted,
                  marginTop: 4,
                }}
              >
                No idle GPU cycles wasted
              </div>
            </div>

            <div style={{ position: "relative", width: 118, height: 118 }}>
              <svg width={118} height={118}>
                <circle
                  cx={59}
                  cy={59}
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth={11}
                />
                <circle
                  cx={59}
                  cy={59}
                  r={ringRadius}
                  fill="none"
                  stroke={C.green}
                  strokeWidth={11}
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                  transform="rotate(-90 59 59)"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: INF24_MONO,
                  fontWeight: 700,
                  fontSize: 28,
                  color: C.green,
                }}
              >
                {gpuPct}%
              </div>
            </div>
          </div>
        </EngineFrame>

        {/* Verdict Banner (308..451f) */}
        <div
          style={{
            opacity: verdictSp,
            transform: `scale(${0.82 + 0.18 * verdictSp})`,
            width: 860,
            padding: "16px 24px",
            borderRadius: 20,
            background: "rgba(52,211,153,0.14)",
            border: `2px solid ${C.green}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: INF24_MONO,
              fontSize: 21,
              color: C.red,
              textDecoration: "line-through",
            }}
          >
            Just Running Model
          </span>
          <span
            style={{
              fontFamily: INF24_BANGLA,
              fontWeight: 700,
              fontSize: 28,
              color: C.green,
            }}
          >
            ✓ EFFICIENT PRODUCTION RUN
          </span>
        </div>
      </Center>
    </SceneShell>
  );
};

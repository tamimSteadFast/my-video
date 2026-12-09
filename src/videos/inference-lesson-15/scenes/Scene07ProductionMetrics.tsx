import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useInfVoice,
} from "../components/InferencePrimitives3D";
import { INF_C, INF_DISPLAY, INF_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 2.8, type: "click", volume: 0.22 },
  { atSec: 4.4, type: "click", volume: 0.22 },
  { atSec: 6.0, type: "click", volume: 0.22 },
  { atSec: 7.8, type: "click", volume: 0.22 },
  { atSec: 11.4, type: "chime", volume: 0.36 },
];

const METRICS = [
  {
    num: "01",
    title: "Inference Latency",
    metric: "18 ms",
    sub: "Time per single prediction",
    accent: INF_C.cyanNeon,
    atSec: 2.4,
    fillPct: 88,
  },
  {
    num: "02",
    title: "Throughput",
    metric: "1,250 req/s",
    sub: "Requests served per second",
    accent: INF_C.emeraldBright,
    atSec: 4.1,
    fillPct: 92,
  },
  {
    num: "03",
    title: "Compute Cost",
    metric: "$0.0004",
    sub: "GPU / VRAM cost per call",
    accent: INF_C.amberBright,
    atSec: 5.8,
    fillPct: 74,
  },
  {
    num: "04",
    title: "Model Deployment",
    metric: "CLOUD + EDGE",
    sub: "ONNX · TensorRT · Docker",
    accent: INF_C.blueBright,
    atSec: 7.6,
    fillPct: 95,
  },
] as const;

export const Scene07ProductionMetrics: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useInfVoice("scene7");

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const slaEnter = spring({
    frame: Math.max(0, frame - Math.round(11.2 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isProdPhase = voiceSec >= 11.0;

  return (
    <SceneFrame
      sceneId="scene7"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.988, 1.022]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 0",
        }}
      >
        <SceneTitleBlock
          badge="AI ENGINEER PLAYBOOK"
          title="PRODUCTION INFERENCE METRICS"
          subtitle="WHY SPEED & RELIABILITY DEPEND ON INFERENCE"
          accent={isProdPhase ? INF_C.emeraldBright : INF_C.cyanNeon}
        />

        {/* Compact Processor Telemetry Core */}
        <div
          style={{
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(coreEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <AiProcessorCore
            size={215}
            mode={isProdPhase ? "live" : "metrics"}
            statusLabel={isProdPhase ? "99.99% SLA" : "PROD TELEMETRY"}
            particleSpeed={1.55}
          />
        </div>

        {/* 2x2 Production Telemetry Grid */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {METRICS.map((m) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(m.atSec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const barFill = interpolate(
              voiceSec,
              [m.atSec, m.atSec + 1.4],
              [10, m.fillPct],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const isHighlighted = voiceSec >= m.atSec;

            return (
              <HoloPanel3D
                key={m.num}
                accent={m.accent}
                glow={isHighlighted}
                style={{
                  padding: "20px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  opacity: interpolate(enter, [0, 1], [0.18, 1]),
                  transform: `translateY(${interpolate(enter, [0, 1], [20, 0])}px)`,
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
                      fontFamily: INF_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      color: m.accent,
                      letterSpacing: "0.12em",
                    }}
                  >
                    METRIC {m.num}
                  </span>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: m.accent,
                      boxShadow: `0 0 12px ${m.accent}`,
                    }}
                  />
                </div>

                <div
                  style={{
                    fontFamily: INF_DISPLAY,
                    fontSize: 25,
                    fontWeight: 700,
                    color: INF_C.text,
                  }}
                >
                  {m.title}
                </div>

                <div
                  style={{
                    fontFamily: INF_MONO,
                    fontSize: 30,
                    fontWeight: 700,
                    color: m.accent,
                  }}
                >
                  {m.metric}
                </div>

                {/* Live Telemetry Bar */}
                <div
                  style={{
                    width: "100%",
                    height: 8,
                    borderRadius: 99,
                    background: "rgba(15, 23, 42, 0.85)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barFill}%`,
                      height: "100%",
                      borderRadius: 99,
                      background: m.accent,
                      boxShadow: `0 0 12px ${m.accent}`,
                    }}
                  />
                </div>

                <div
                  style={{
                    fontFamily: INF_MONO,
                    fontSize: 13,
                    color: INF_C.textMuted,
                  }}
                >
                  {m.sub}
                </div>
              </HoloPanel3D>
            );
          })}
        </div>

        {/* Bottom Production Outcome Card */}
        <HoloPanel3D
          accent={INF_C.emeraldBright}
          glow={isProdPhase}
          style={{
            width: "100%",
            padding: "22px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(slaEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(slaEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: INF_C.emeraldBright,
              }}
            >
              PRODUCTION ENVIRONMENT
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: INF_C.text,
                marginTop: 2,
              }}
            >
              Fast & Reliable AI Applications
            </div>
          </div>
          <PillTag text="AI ENGINEER ✓" accent={INF_C.emerald} />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

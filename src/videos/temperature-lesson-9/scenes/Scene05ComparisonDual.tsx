import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore3D,
  HoloPanel3D,
  MinimalBadge,
  ProbabilityBar3D,
  SPRING_CINEMATIC,
  SceneFrame,
  useTempVoice,
} from "../components/TemperaturePrimitives3D";
import { TEMP_C, TEMP_DISPLAY, TEMP_MONO, softmaxWithTemp } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 1.4, type: "click", volume: 0.22 },
  { atSec: 6.1, type: "pop", volume: 0.24 },
];

const COMPARE_LOGITS = [2.35, 1.45, 1.0, 0.55] as const;
const COMPARE_LABELS = ["T1", "T2", "T3", "T4"] as const;

export const Scene05ComparisonDual: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTempVoice("scene5");
  const enter = spring({ frame, fps, config: SPRING_CINEMATIC });

  const lowProbs = softmaxWithTemp(0.2, COMPARE_LOGITS);
  const highProbs = softmaxWithTemp(1.3, COMPARE_LOGITS);

  // Smooth spotlight emphasis synced with narration:
  // 0..5.8s -> Low Temp (Technical Q&A), 5.8..11.53s -> High Temp (Creative Writing / Brainstorming)
  const focusLeft = voiceSec < 5.8;
  const focusRight = voiceSec >= 5.6;

  const leftScale = interpolate(voiceSec, [0.4, 1.2, 5.4, 6.2], [0.96, 1.02, 1.02, 0.97], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightScale = interpolate(voiceSec, [5.4, 6.2, 11.53], [0.97, 1.02, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulseOffset = -(frame * 3.2);

  return (
    <SceneFrame
      sceneId="scene5"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.98, 1.015]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "16px 0",
        }}
      >
        {/* Top Minimal Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <MinimalBadge text="SIDE-BY-SIDE COMPARISON" accent={TEMP_C.blue} size="sm" />
          <div
            style={{
              fontFamily: TEMP_DISPLAY,
              fontSize: 48,
              fontWeight: 700,
              color: TEMP_C.text,
              letterSpacing: "0.03em",
            }}
          >
            LOW vs. HIGH
          </div>
        </div>

        {/* Central LLM Processor Connecting Both Panels */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: interpolate(enter, [0, 1], [0, 1]),
          }}
        >
          <AiProcessorCore3D
            size={235}
            mode="dual"
            coreLabel="LLM"
            subLabel="PROCESSOR"
            pulseBoost={1.25}
          />

          {/* Glowing dual neural conduits linking central processor to Left Blue & Right Orange panels */}
          <svg
            width="820"
            height="108"
            viewBox="0 0 820 108"
            style={{ marginTop: -8, overflow: "visible" }}
          >
            {/* Left Blue Conduit */}
            <path
              d="M 410 0 C 410 56, 200 44, 200 106"
              fill="none"
              stroke={TEMP_C.blue}
              strokeWidth={focusLeft ? 5 : 3}
              opacity={focusLeft ? 0.9 : 0.45}
            />
            <path
              d="M 410 0 C 410 56, 200 44, 200 106"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeDasharray="24 72"
              strokeDashoffset={pulseOffset}
              strokeLinecap="round"
              opacity={focusLeft ? 0.95 : 0.4}
            />

            {/* Right Orange Conduit */}
            <path
              d="M 410 0 C 410 56, 620 44, 620 106"
              fill="none"
              stroke={TEMP_C.orange}
              strokeWidth={focusRight ? 5 : 3}
              opacity={focusRight ? 0.9 : 0.45}
            />
            <path
              d="M 410 0 C 410 56, 620 44, 620 106"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeDasharray="24 72"
              strokeDashoffset={pulseOffset}
              strokeLinecap="round"
              opacity={focusRight ? 0.95 : 0.4}
            />
          </svg>
        </div>

        {/* Both Panels Together — Left Blue & Right Orange */}
        <div
          style={{
            width: "100%",
            display: "flex",
            gap: 22,
            alignItems: "stretch",
          }}
        >
          {/* Left Blue Panel */}
          <HoloPanel3D
            accent={TEMP_C.blue}
            tiltY={4}
            glow={focusLeft}
            style={{
              flex: 1,
              padding: "24px 18px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
              transform: `perspective(1100px) rotateY(4deg) scale(${leftScale})`,
              opacity: focusLeft ? 1 : 0.72,
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: TEMP_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TEMP_C.blueBright,
                }}
              >
                LOW · T = 0.2
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TEMP_DISPLAY,
                  fontSize: 28,
                  fontWeight: 700,
                  color: TEMP_C.text,
                }}
              >
                TECHNICAL Q&A
              </div>
            </div>

            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-around",
              }}
            >
              {COMPARE_LABELS.map((lbl, i) => (
                <ProbabilityBar3D
                  key={lbl}
                  label={lbl}
                  percent={lowProbs[i]}
                  accent={TEMP_C.blue}
                  maxHeight={210}
                  barWidth={50}
                  dominant={i === 0}
                  showPercent={false}
                />
              ))}
            </div>

            <div
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TEMP_C.blueBright,
              }}
            >
              FOCUSED · ACCURATE
            </div>
          </HoloPanel3D>

          {/* Right Orange Panel */}
          <HoloPanel3D
            accent={TEMP_C.orange}
            tiltY={-4}
            glow={focusRight}
            style={{
              flex: 1,
              padding: "24px 18px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
              transform: `perspective(1100px) rotateY(-4deg) scale(${rightScale})`,
              opacity: focusRight ? 1 : 0.72,
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: TEMP_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TEMP_C.orangeBright,
                }}
              >
                HIGH · T = 1.3
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TEMP_DISPLAY,
                  fontSize: 28,
                  fontWeight: 700,
                  color: TEMP_C.text,
                }}
              >
                STORY · IDEAS
              </div>
            </div>

            <div
              style={{
                width: "100%",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-around",
              }}
            >
              {COMPARE_LABELS.map((lbl, i) => (
                <ProbabilityBar3D
                  key={lbl}
                  label={lbl}
                  percent={highProbs[i]}
                  accent={TEMP_C.orange}
                  maxHeight={210}
                  barWidth={50}
                  dominant={highProbs[i] >= 18}
                  showPercent={false}
                />
              ))}
            </div>

            <div
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TEMP_C.orangeBright,
              }}
            >
              DIVERSE · CREATIVE
            </div>
          </HoloPanel3D>
        </div>
      </div>
    </SceneFrame>
  );
};

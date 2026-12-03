import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  EnergyPillar3D,
  HoloCard3D,
  HoloLabel,
  SPRING_DOC,
  SceneFrame,
  useSpVoice,
} from "../components/HoloPrimitives3D";
import { BASE_TOKENS, SP_C, SP_DISPLAY, SP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.3, type: "whoosh", volume: 0.22 },
  { atSec: 4.5, type: "click", volume: 0.25 },
  { atSec: 9.0, type: "riser", volume: 0.22 },
  { atSec: 13.2, type: "pop", volume: 0.24 },
];

// Base logits that produce ~40%, 30%, 20%, 10% at T = 1.0
const LOGITS = [1.386, 1.099, 0.693, 0.0] as const;

const softmaxWithTemp = (temp: number): number[] => {
  const safeT = Math.max(0.15, temp);
  const exps = LOGITS.map((l) => Math.exp(l / safeT));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => (e / sum) * 100);
};

export const Scene04Temperature: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useSpVoice("scene4");
  const enter = spring({ frame, fps, config: SPRING_DOC });

  // Smoothly animate temperature across the 4 narration phases:
  // Balanced (1.0) -> Low (0.25) -> High (1.35) -> Excessive (2.2)
  const temp = interpolate(
    voiceSec,
    [0, 3.6, 5.2, 8.2, 9.8, 12.6, 13.8, 16.38],
    [1.0, 1.0, 0.25, 0.25, 1.35, 1.35, 2.2, 2.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const probs = softmaxWithTemp(temp);

  const isLow = voiceSec >= 4.4 && voiceSec < 8.8;
  const isHigh = voiceSec >= 8.8 && voiceSec < 13.0;
  const isOver = voiceSec >= 13.0;

  const modeLabel = isOver
    ? "EXCESSIVE · NOISY"
    : isHigh
      ? "HIGH · CREATIVE"
      : isLow
        ? "LOW · PREDICTABLE"
        : "RANDOMNESS CONTROL";

  const modeAccent = isOver
    ? SP_C.amber
    : isHigh
      ? SP_C.skyBlue
      : SP_C.cyan;

  // Dial arc geometry
  const dialR = 96;
  const dialCirc = 2 * Math.PI * dialR;
  const tempNorm = Math.min(1, Math.max(0, temp / 2.4));
  const arcLen = dialCirc * 0.75 * tempNorm;

  return (
    <SceneFrame sceneId="scene4" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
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
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <HoloLabel text="PARAMETER 01" accent={modeAccent} size="sm" />
          <div
            style={{
              fontFamily: SP_DISPLAY,
              fontSize: 54,
              fontWeight: 700,
              color: SP_C.text,
              textShadow: `0 0 30px ${modeAccent}55`,
            }}
          >
            TEMPERATURE
          </div>
        </div>

        {/* Hero 3D Rotary Temperature Dial */}
        <HoloCard3D
          accent={modeAccent}
          glow
          style={{
            width: 820,
            padding: "28px 36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(enter, [0, 1], [0, 1]),
          }}
        >
          {/* SVG Precision Rotary Gauge */}
          <div
            style={{
              position: "relative",
              width: 240,
              height: 240,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width={240} height={240} viewBox="0 0 240 240">
              <circle
                cx={120}
                cy={120}
                r={dialR}
                fill="rgba(3, 10, 31, 0.9)"
                stroke="rgba(148, 163, 184, 0.2)"
                strokeWidth={12}
                strokeDasharray={`${dialCirc * 0.75} ${dialCirc}`}
                strokeLinecap="round"
                transform="rotate(135 120 120)"
              />
              <circle
                cx={120}
                cy={120}
                r={dialR}
                fill="none"
                stroke={modeAccent}
                strokeWidth={12}
                strokeDasharray={`${arcLen} ${dialCirc}`}
                strokeLinecap="round"
                transform="rotate(135 120 120)"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontFamily: SP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: SP_C.textDim,
                }}
              >
                TEMP
              </div>
              <div
                style={{
                  fontFamily: SP_MONO,
                  fontSize: 52,
                  fontWeight: 700,
                  color: SP_C.text,
                  textShadow: `0 0 24px ${modeAccent}88`,
                }}
              >
                {temp.toFixed(1)}
              </div>
            </div>
          </div>

          {/* Right-side Telemetry Mode Readout */}
          <div
            style={{
              flex: 1,
              marginLeft: 32,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                padding: "8px 18px",
                borderRadius: 12,
                background: `${modeAccent}22`,
                border: `1.5px solid ${modeAccent}88`,
                fontFamily: SP_MONO,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: modeAccent,
              }}
            >
              {modeLabel}
            </div>

            {/* 3-segment visual temperature spectrum */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div
                style={{
                  height: 12,
                  borderRadius: 99,
                  background: "rgba(148, 163, 184, 0.16)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.round(tempNorm * 100)}%`,
                    height: "100%",
                    borderRadius: 99,
                    background: `linear-gradient(90deg, ${SP_C.cyan}, ${modeAccent})`,
                    boxShadow: `0 0 18px ${modeAccent}`,
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: SP_MONO,
                  fontSize: 16,
                  fontWeight: 600,
                  color: SP_C.textDim,
                }}
              >
                <span>0.2 LOW</span>
                <span>1.2 HIGH</span>
                <span>2.0+ MAX</span>
              </div>
            </div>
          </div>
        </HoloCard3D>

        {/* Live Softmax 3D Probability Pillars */}
        <HoloCard3D
          accent={modeAccent}
          style={{
            width: 820,
            padding: "36px 24px 28px",
          }}
        >
          <div
            style={{
              height: 410,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: "0 10px",
            }}
          >
            {BASE_TOKENS.map((tok, i) => {
              // Subtle deterministic jitter only during excessive temperature beat
              const jitter = isOver ? Math.sin(frame * 0.45 + i * 2.1) * 3.5 : 0;
              const val = Math.max(2, probs[i] + jitter);
              return (
                <EnergyPillar3D
                  key={tok.label}
                  label={tok.label}
                  percent={val}
                  maxHeight={300}
                  color={isOver ? SP_C.amber : tok.color}
                  highlighted={(isLow && i === 0) || isHigh}
                  width={178}
                />
              );
            })}
          </div>
        </HoloCard3D>
      </div>
    </SceneFrame>
  );
};

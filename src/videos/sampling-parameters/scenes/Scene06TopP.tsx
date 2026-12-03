import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  HoloLabel,
  SPRING_CRISP,
  SPRING_DOC,
  SceneFrame,
  useSpVoice,
} from "../components/HoloPrimitives3D";
import { BASE_TOKENS, SP_C, SP_DISPLAY, SP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.3, type: "whoosh", volume: 0.22 },
  { atSec: 5.5, type: "pop", volume: 0.24 },
  { atSec: 8.2, type: "pop", volume: 0.24 },
  { atSec: 11.0, type: "chime", volume: 0.28 },
];

export const Scene06TopP: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useSpVoice("scene6");
  const enter = spring({ frame, fps, config: SPRING_DOC });

  // Cumulative probability builds step-by-step: 0 -> 40% -> 70% -> 90%
  const step1 = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_CRISP,
  });
  const step2 = spring({
    frame: Math.max(0, frame - Math.round(8.1 * fps)),
    fps,
    config: SPRING_CRISP,
  });
  const step3 = spring({
    frame: Math.max(0, frame - Math.round(10.8 * fps)),
    fps,
    config: SPRING_CRISP,
  });

  const cumulative = 40 * step1 + 30 * step2 + 20 * step3;
  const locked = voiceSec >= 11.2;

  const ringR = 178;
  const circ = 2 * Math.PI * ringR;
  const fillLen = circ * (cumulative / 100);
  const thresholdAngle = 0.9 * 360 - 90;
  const threshX = 220 + Math.cos((thresholdAngle * Math.PI) / 180) * ringR;
  const threshY = 220 + Math.sin((thresholdAngle * Math.PI) / 180) * ringR;

  const stepActive = [voiceSec >= 5.4, voiceSec >= 8.1, voiceSec >= 10.8, false];

  return (
    <SceneFrame sceneId="scene6" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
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
          <HoloLabel text="PARAMETER 03 · NUCLEUS" accent={SP_C.cyan} size="sm" />
          <div
            style={{
              fontFamily: SP_DISPLAY,
              fontSize: 54,
              fontWeight: 700,
              color: SP_C.text,
              textShadow: `0 0 30px ${SP_C.cyan}55`,
            }}
          >
            TOP-P SAMPLING
          </div>
        </div>

        {/* Hero 3D Concentric Nucleus Probability Ring */}
        <div
          style={{
            position: "relative",
            width: 440,
            height: 440,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(enter, [0, 1], [0, 1]),
            scale: `${interpolate(enter, [0, 1], [0.88, 1])}`,
          }}
        >
          {/* Nucleus ambient halo */}
          <div
            style={{
              position: "absolute",
              inset: -24,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${locked ? SP_C.cyan : SP_C.neonBlue}36 0%, transparent 70%)`,
              filter: "blur(24px)",
            }}
          />

          <svg width={440} height={440} viewBox="0 0 440 440">
            {/* Outer decorative orbit */}
            <circle
              cx={220}
              cy={220}
              r={206}
              fill="none"
              stroke="rgba(56, 189, 248, 0.22)"
              strokeWidth={1.5}
              strokeDasharray="6 10"
            />
            {/* Base track */}
            <circle
              cx={220}
              cy={220}
              r={ringR}
              fill="rgba(4, 11, 30, 0.82)"
              stroke="rgba(148, 163, 184, 0.18)"
              strokeWidth={22}
            />
            {/* Cumulative cyan energy arc */}
            <circle
              cx={220}
              cy={220}
              r={ringR}
              fill="none"
              stroke={locked ? SP_C.cyanBright : SP_C.cyan}
              strokeWidth={22}
              strokeDasharray={`${fillLen} ${circ}`}
              strokeLinecap="round"
              transform="rotate(-90 220 220)"
            />
            {/* 0.90 Threshold Marker */}
            <circle
              cx={threshX}
              cy={threshY}
              r={10}
              fill={locked ? SP_C.cyanBright : SP_C.amber}
              stroke={SP_C.bg}
              strokeWidth={3}
            />
          </svg>

          {/* Center Telemetry */}
          <div
            style={{
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: SP_MONO,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: SP_C.cyan,
              }}
            >
              CUMULATIVE
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: SP_MONO,
                fontSize: 78,
                fontWeight: 700,
                color: SP_C.text,
                textShadow: `0 0 32px ${SP_C.cyan}88`,
                lineHeight: 1,
              }}
            >
              {Math.round(cumulative)}%
            </div>
            <div
              style={{
                marginTop: 12,
                padding: "6px 16px",
                borderRadius: 99,
                background: locked ? `${SP_C.cyan}2A` : "rgba(7, 19, 48, 0.9)",
                border: `1px solid ${locked ? SP_C.cyanBright : SP_C.borderBlue}`,
                fontFamily: SP_MONO,
                fontSize: 19,
                fontWeight: 700,
                color: locked ? SP_C.cyanBright : SP_C.textMuted,
              }}
            >
              TOP-P = 0.90
            </div>
          </div>
        </div>

        {/* Cumulative Token Breakdown Cards */}
        <HoloCard3D
          accent={SP_C.cyan}
          style={{
            width: 840,
            padding: "24px 28px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {BASE_TOKENS.map((tok, i) => {
            const included = stepActive[i];
            const excluded = locked && i === 3;
            return (
              <div
                key={tok.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 22px",
                  borderRadius: 16,
                  background: included
                    ? `linear-gradient(135deg, ${tok.color}28, rgba(7, 19, 48, 0.92))`
                    : "rgba(4, 11, 30, 0.72)",
                  border: `1.5px solid ${included ? tok.color : SP_C.borderSubtle}`,
                  boxShadow: included ? `0 0 22px ${tok.color}2A` : "none",
                  opacity: excluded ? 0.3 : 1,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      backgroundColor: included ? tok.color : SP_C.textDim,
                      boxShadow: included ? `0 0 12px ${tok.color}` : "none",
                    }}
                  />
                  <span
                    style={{
                      fontFamily: SP_DISPLAY,
                      fontSize: 26,
                      fontWeight: 700,
                      color: SP_C.text,
                    }}
                  >
                    {tok.label}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: SP_MONO,
                    fontSize: 24,
                    fontWeight: 700,
                    color: included ? SP_C.cyanBright : SP_C.textDim,
                  }}
                >
                  +{tok.prob}%
                </span>
              </div>
            );
          })}
        </HoloCard3D>
      </div>
    </SceneFrame>
  );
};

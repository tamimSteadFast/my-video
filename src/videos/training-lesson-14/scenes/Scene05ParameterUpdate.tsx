import React from "react";
import { Easing, interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  HoloPanel3D,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTrnVoice,
} from "../components/TrainingPrimitives3D";
import { TRN_C, TRN_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 3.4, type: "click", volume: 0.24 },
  { atSec: 7.2, type: "pop", volume: 0.24 },
  { atSec: 11.4, type: "chime", volume: 0.32 },
];

const WEIGHTS = [
  { name: "W₁", start: 0.82, end: 0.41 },
  { name: "W₂", start: -0.64, end: 0.28 },
  { name: "W₃", start: 0.95, end: 0.56 },
  { name: "b", start: 0.38, end: -0.14 },
] as const;

export const Scene05ParameterUpdate: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene5");

  const weightsEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const graphEnter = spring({
    frame: Math.max(0, frame - Math.round(3.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  // Smooth optimization progress from 1.2s -> 12.2s
  const optProgress = interpolate(voiceSec, [1.2, 12.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const currentLoss = interpolate(optProgress, [0, 1], [0.84, 0.11]);
  const currentAcc = Math.round(interpolate(optProgress, [0, 1], [44, 96]));

  // Gradient Descent parabola: y(x) = 32 + 168 * ((x - 0.5) * 2)^2 in 420x220 viewBox
  // Ball starts at left-high (u = -0.82) and descends smoothly toward minimum (u = 0.0)
  const ballU = interpolate(optProgress, [0, 1], [-0.84, -0.02]);
  const ballX = 210 + ballU * 175;
  const ballY = 192 - ballU * ballU * 145;

  // Build smooth loss curve path (top-left high -> bottom-right low)
  const curvePoints: string[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const p = i / steps;
    const px = 26 + p * 368;
    const py = 36 + (1 - Math.exp(-3.2 * p)) * 150;
    curvePoints.push(`${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`);
  }
  const lossCurvePath = curvePoints.join(" ");

  // Current dot on the descending loss curve
  const dotX = 26 + optProgress * 368;
  const dotY = 36 + (1 - Math.exp(-3.2 * optProgress)) * 150;

  return (
    <SceneFrame
      sceneId="scene5"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.988, 1.024]}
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
          badge="SCENE 05 · PARAMETER UPDATE"
          title="GRADIENT DESCENT"
          subtitle="UPDATING INTERNAL WEIGHTS TO MINIMIZE LOSS"
          accent={TRN_C.blueBright}
        />

        {/* Top Panel: AI Processor + Live Updating Internal Weights */}
        <HoloPanel3D
          accent={TRN_C.blueBright}
          glow
          style={{
            width: "100%",
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            opacity: interpolate(weightsEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(weightsEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <AiProcessorCore
            size={195}
            mode="update"
            statusLabel="WEIGHTS SYNC"
            particleSpeed={1.65}
          />

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                color: TRN_C.cyanBright,
                letterSpacing: "0.1em",
              }}
            >
              <span>INTERNAL PARAMETERS</span>
              <span>w ← w − η∇L</span>
            </div>

            {WEIGHTS.map((w) => {
              const val = interpolate(optProgress, [0, 1], [w.start, w.end]);
              const pct = Math.min(100, Math.max(8, ((val + 1) / 2) * 100));
              return (
                <div key={w.name} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TRN_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ color: TRN_C.textMuted }}>{w.name}</span>
                    <span style={{ color: TRN_C.text }}>
                      {val >= 0 ? "+" : ""}
                      {val.toFixed(2)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 99,
                      background: "rgba(15, 23, 42, 0.85)",
                      border: `1px solid ${TRN_C.blue}44`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        borderRadius: 99,
                        background: `linear-gradient(90deg, ${TRN_C.blue}, ${TRN_C.cyanNeon})`,
                        boxShadow: `0 0 12px ${TRN_C.cyanGlow}`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Middle Panel: Animated Gradient Descent Valley */}
        <HoloPanel3D
          accent={TRN_C.cyanNeon}
          glow={voiceSec >= 3.6}
          style={{
            width: "100%",
            padding: "16px 24px",
            opacity: interpolate(graphEnter, [0, 1], [0.2, 1]),
            transform: `translateY(${interpolate(graphEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 4,
            }}
          >
            <span
              style={{
                fontFamily: TRN_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.cyanBright,
              }}
            >
              GRADIENT DESCENT LANDSCAPE
            </span>
            <span
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                color: TRN_C.textMuted,
              }}
            >
              GLOBAL MINIMUM ↓
            </span>
          </div>

          <svg width="100%" height={212} viewBox="0 0 420 220" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id="valleyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={TRN_C.cyanNeon} stopOpacity={0.34} />
                <stop offset="100%" stopColor={TRN_C.blue} stopOpacity={0.0} />
              </linearGradient>
            </defs>

            {/* Subtle grid lines */}
            {[60, 110, 160].map((gy) => (
              <line
                key={gy}
                x1={20}
                y1={gy}
                x2={400}
                y2={gy}
                stroke="rgba(148, 163, 184, 0.14)"
                strokeDasharray="4 6"
              />
            ))}

            {/* Parabola Curve */}
            <path
              d="M 35 47 Q 210 337 385 47"
              fill="none"
              stroke={TRN_C.cyanNeon}
              strokeWidth={4}
              strokeLinecap="round"
            />

            {/* Minimum target marker */}
            <circle cx={210} cy={192} r={6} fill="none" stroke={TRN_C.emeraldBright} strokeWidth={2} />
            <text
              x={210}
              y={214}
              textAnchor="middle"
              fill={TRN_C.emeraldBright}
              fontFamily={TRN_MONO}
              fontSize={12}
              fontWeight={700}
            >
              OPTIMAL WEIGHTS (MIN LOSS)
            </text>

            {/* Descending Ball */}
            <circle cx={ballX} cy={ballY} r={18} fill={TRN_C.cyanNeon} opacity={0.28} />
            <circle
              cx={ballX}
              cy={ballY}
              r={9}
              fill={TRN_C.text}
              stroke={TRN_C.cyanNeon}
              strokeWidth={3.5}
            />
          </svg>
        </HoloPanel3D>

        {/* Bottom Panel: Descending Loss Curve & Accuracy Climb */}
        <HoloPanel3D
          accent={TRN_C.cyan}
          glow={voiceSec >= 8.0}
          style={{
            width: "100%",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.cyanBright,
                marginBottom: 6,
              }}
            >
              LOSS CURVE (DESCENDING)
            </div>
            <svg width="100%" height={128} viewBox="0 0 420 210" style={{ overflow: "visible" }}>
              <line x1={26} y1={194} x2={398} y2={194} stroke="rgba(148,163,184,0.35)" strokeWidth={2} />
              <line x1={26} y1={22} x2={26} y2={194} stroke="rgba(148,163,184,0.35)" strokeWidth={2} />
              <path
                d={lossCurvePath}
                fill="none"
                stroke={TRN_C.blueBright}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={0.35}
              />
              <path
                d={lossCurvePath}
                fill="none"
                stroke={TRN_C.cyanNeon}
                strokeWidth={5}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={`${optProgress} 1`}
              />
              <circle cx={dotX} cy={dotY} r={10} fill={TRN_C.cyanBright} />
            </svg>
          </div>

          <div
            style={{
              width: 196,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                padding: "10px 14px",
                borderRadius: 14,
                background: "rgba(2, 8, 23, 0.85)",
                border: `1.5px solid ${TRN_C.cyan}55`,
              }}
            >
              <div style={{ fontFamily: TRN_MONO, fontSize: 12, color: TRN_C.textMuted }}>
                CURRENT LOSS
              </div>
              <div
                style={{
                  fontFamily: TRN_MONO,
                  fontSize: 30,
                  fontWeight: 700,
                  color: currentLoss > 0.45 ? TRN_C.roseBright : TRN_C.cyanBright,
                }}
              >
                {currentLoss.toFixed(2)}
              </div>
            </div>
            <div
              style={{
                padding: "10px 14px",
                borderRadius: 14,
                background: "rgba(2, 8, 23, 0.85)",
                border: `1.5px solid ${TRN_C.emerald}55`,
              }}
            >
              <div style={{ fontFamily: TRN_MONO, fontSize: 12, color: TRN_C.textMuted }}>
                ACCURACY
              </div>
              <div
                style={{
                  fontFamily: TRN_MONO,
                  fontSize: 30,
                  fontWeight: 700,
                  color: TRN_C.emeraldBright,
                }}
              >
                {currentAcc}%
              </div>
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

import React from "react";
import { Easing, interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  CatDogGlyph,
  HoloPanel3D,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTrnVoice,
} from "../components/TrainingPrimitives3D";
import { TRN_C, TRN_DISPLAY, TRN_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 2.4, type: "click", volume: 0.24 },
  { atSec: 5.2, type: "pop", volume: 0.26 },
  { atSec: 9.0, type: "riser", volume: 0.28 },
];

export const Scene04PredictionAndLoss: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene4");

  const predictEnter = spring({
    frame: Math.max(0, frame - Math.round(1.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const compareEnter = spring({
    frame: Math.max(0, frame - Math.round(4.9 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const gaugeEnter = spring({
    frame: Math.max(0, frame - Math.round(8.6 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isLossPhase = voiceSec >= 8.6;
  const isComparePhase = voiceSec >= 4.9;

  // Animated Error Gauge needle sweep: 0.00 -> 0.84
  const lossValue = interpolate(voiceSec, [8.8, 12.2], [0.04, 0.84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Gauge arc geometry (semicircle from 180deg to 0deg)
  const needleAngleDeg = -90 + lossValue * 180;
  const arcLength = Math.PI * 116; // radius = 116
  const activeArc = arcLength * lossValue;
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.28);

  return (
    <SceneFrame
      sceneId="scene4"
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
          badge="SCENES 03 & 04 · PREDICTION & LOSS"
          title={isLossPhase ? "LOSS CALCULATION" : "MODEL PREDICTION"}
          subtitle="COMPARING PREDICTED CLASS VS. ACTUAL RESULT"
          accent={isLossPhase ? TRN_C.rose : TRN_C.cyanNeon}
        />

        {/* Top Row: Input Image -> AI Processor -> Prediction Result */}
        <HoloPanel3D
          accent={TRN_C.cyan}
          glow={!isComparePhase}
          style={{
            width: "100%",
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
              padding: "10px 14px",
              borderRadius: 16,
              background: "rgba(2, 8, 23, 0.82)",
              border: `1.5px solid ${TRN_C.blueBright}66`,
            }}
          >
            <CatDogGlyph kind="dog" size={82} accent={TRN_C.blueBright} />
            <span
              style={{
                fontFamily: TRN_MONO,
                fontSize: 12,
                fontWeight: 700,
                color: TRN_C.textMuted,
              }}
            >
              NEW INPUT
            </span>
          </div>

          <span style={{ fontFamily: TRN_MONO, fontSize: 24, color: TRN_C.cyanBright }}>
            →
          </span>

          <AiProcessorCore
            size={180}
            mode={isLossPhase ? "loss" : "predict"}
            statusLabel={isLossPhase ? "LOSS DETECTED" : "ANALYZING"}
            particleSpeed={1.4}
          />

          <span style={{ fontFamily: TRN_MONO, fontSize: 24, color: TRN_C.cyanBright }}>
            →
          </span>

          <div
            style={{
              flex: 1,
              padding: "14px 16px",
              borderRadius: 16,
              background: `${TRN_C.cyan}1A`,
              border: `1.5px solid ${TRN_C.cyanNeon}88`,
              opacity: interpolate(predictEnter, [0, 1], [0.2, 1]),
              transform: `scale(${interpolate(predictEnter, [0, 1], [0.92, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TRN_C.cyanBright,
                marginBottom: 6,
              }}
            >
              PREDICTION RESULT
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 22,
                fontWeight: 700,
                color: TRN_C.text,
                lineHeight: 1.2,
              }}
            >
              Predicted Class: Cat
            </div>
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                color: TRN_C.textMuted,
                marginTop: 4,
              }}
            >
              CONFIDENCE: 72%
            </div>
          </div>
        </HoloPanel3D>

        {/* Middle Row: Side-by-Side Comparison & Difference Highlight */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: 14,
            opacity: interpolate(compareEnter, [0, 1], [0.16, 1]),
            transform: `translateY(${interpolate(compareEnter, [0, 1], [22, 0])}px)`,
          }}
        >
          <HoloPanel3D
            accent={TRN_C.rose}
            glow={isComparePhase}
            style={{ padding: "18px 20px", textAlign: "center" }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TRN_C.roseBright,
              }}
            >
              PREDICTED RESULT
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 38,
                fontWeight: 700,
                color: TRN_C.text,
                marginTop: 6,
              }}
            >
              Cat
            </div>
          </HoloPanel3D>

          {/* Highlighted Difference Badge */}
          <div
            style={{
              padding: "12px 16px",
              borderRadius: 16,
              background: `${TRN_C.rose}2A`,
              border: `2px solid ${TRN_C.rose}`,
              boxShadow: `0 0 ${18 + pulse * 16}px ${TRN_C.roseGlow}`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 28,
                fontWeight: 700,
                color: TRN_C.roseBright,
                lineHeight: 1,
              }}
            >
              ≠
            </div>
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TRN_C.text,
                marginTop: 4,
              }}
            >
              ERROR Δ
            </div>
          </div>

          <HoloPanel3D
            accent={TRN_C.cyanNeon}
            glow={isComparePhase}
            style={{ padding: "18px 20px", textAlign: "center" }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TRN_C.cyanBright,
              }}
            >
              ACTUAL RESULT
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 38,
                fontWeight: 700,
                color: TRN_C.text,
                marginTop: 6,
              }}
            >
              Dog
            </div>
          </HoloPanel3D>
        </div>

        {/* Bottom Panel: Animated Error Gauge (Loss Function) */}
        <HoloPanel3D
          accent={TRN_C.rose}
          glow={isLossPhase}
          style={{
            width: "100%",
            padding: "20px 26px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: interpolate(gaugeEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(gaugeEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 4,
            }}
          >
            <span
              style={{
                fontFamily: TRN_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.textMuted,
              }}
            >
              ANIMATED ERROR GAUGE
            </span>
            <span
              style={{
                fontFamily: TRN_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: TRN_C.roseBright,
              }}
            >
              LOSS FUNCTION
            </span>
          </div>

          <svg width={320} height={178} viewBox="0 0 320 178" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id="lossArcGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={TRN_C.cyanNeon} />
                <stop offset="50%" stopColor={TRN_C.amber} />
                <stop offset="100%" stopColor={TRN_C.rose} />
              </linearGradient>
            </defs>

            {/* Track arc */}
            <path
              d="M 44 156 A 116 116 0 0 1 276 156"
              fill="none"
              stroke="rgba(148, 163, 184, 0.22)"
              strokeWidth={18}
              strokeLinecap="round"
            />

            {/* Animated filled error arc */}
            <path
              d="M 44 156 A 116 116 0 0 1 276 156"
              fill="none"
              stroke="url(#lossArcGrad)"
              strokeWidth={18}
              strokeLinecap="round"
              strokeDasharray={`${activeArc} ${arcLength}`}
            />

            {/* Animated Needle */}
            <g transform={`translate(160, 156) rotate(${needleAngleDeg})`}>
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={-96}
                stroke={TRN_C.text}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <circle cx={0} cy={0} r={10} fill={TRN_C.rose} stroke={TRN_C.text} strokeWidth={3} />
            </g>

            {/* Scale labels */}
            <text x={32} y={176} fill={TRN_C.cyanBright} fontFamily={TRN_MONO} fontSize={13} fontWeight={700}>
              0.00
            </text>
            <text x={256} y={176} fill={TRN_C.roseBright} fontFamily={TRN_MONO} fontSize={13} fontWeight={700}>
              1.00
            </text>
          </svg>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
              marginTop: -6,
            }}
          >
            <span
              style={{
                fontFamily: TRN_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: TRN_C.textMuted,
              }}
            >
              HIGH ERROR:
            </span>
            <span
              style={{
                fontFamily: TRN_MONO,
                fontSize: 40,
                fontWeight: 700,
                color: TRN_C.roseBright,
                textShadow: `0 0 24px ${TRN_C.roseGlow}`,
              }}
            >
              {lossValue.toFixed(2)}
            </span>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

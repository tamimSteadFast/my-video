import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SceneFrame,
  SceneTitleBlock,
  useTrnVoice,
} from "../components/TrainingPrimitives3D";
import { TRN_C, TRN_DISPLAY, TRN_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 3.6, type: "click", volume: 0.2 },
  { atSec: 7.2, type: "click", volume: 0.2 },
  { atSec: 10.6, type: "chime", volume: 0.34 },
];

const LOOP_STAGES = [
  { key: "DATASET", label: "01. DATASET", angleDeg: -90, accent: TRN_C.cyanNeon },
  { key: "PREDICT", label: "02. PREDICTION", angleDeg: 0, accent: TRN_C.blueBright },
  { key: "LOSS", label: "03. LOSS", angleDeg: 90, accent: TRN_C.rose },
  { key: "UPDATE", label: "04. UPDATE", angleDeg: 180, accent: TRN_C.skyBright },
] as const;

export const Scene06RepeatedTrainingEpoch: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene6");
  const t = frame / fps;

  const ringEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const epochCardEnter = spring({
    frame: Math.max(0, frame - Math.round(9.8 * fps)),
    fps,
    config: SPRING_LASER,
  });

  // Continuous circular pulse completing ~4 full revolutions across the scene
  const loopAngleDeg = (t * 105 - 90) % 360;
  const normalizedLoop = ((loopAngleDeg + 90 + 360) % 360) / 360;
  const activeStageIdx = Math.floor(normalizedLoop * 4) % 4;

  // Epoch counter advances from 1 -> 10 smoothly across the scene
  const epochNum = Math.min(
    10,
    Math.max(
      1,
      Math.floor(
        interpolate(voiceSec, [1.5, 13.5], [1, 10.9], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      ),
    ),
  );

  const epochLoss = interpolate(epochNum, [1, 10], [0.84, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const orbitR = 250;
  const cx = 340;
  const cy = 340;
  const pulseRad = (loopAngleDeg * Math.PI) / 180;
  const pulseX = cx + Math.cos(pulseRad) * orbitR;
  const pulseY = cy + Math.sin(pulseRad) * orbitR;

  const isEpochDefinition = voiceSec >= 9.8;

  return (
    <SceneFrame
      sceneId="scene6"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.022]}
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
          badge="SCENE 06 · REPEATED TRAINING"
          title="THE TRAINING LOOP"
          subtitle="ITERATIVE CIRCULAR FEEDBACK ACROSS EPOCHS"
          accent={TRN_C.cyanNeon}
        />

        {/* Centerpiece: Circular Feedback Animation around AI Processor */}
        <div
          style={{
            position: "relative",
            width: 680,
            height: 680,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(ringEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(ringEnter, [0, 1], [0.88, 1])})`,
          }}
        >
          <svg
            width={680}
            height={680}
            viewBox="0 0 680 680"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <defs>
              <linearGradient id="epochOrbitGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={TRN_C.cyanNeon} />
                <stop offset="50%" stopColor={TRN_C.blueBright} />
                <stop offset="100%" stopColor={TRN_C.cyanBright} />
              </linearGradient>
            </defs>

            {/* Outer dashed telemetry ring */}
            <circle
              cx={cx}
              cy={cy}
              r={orbitR + 28}
              fill="none"
              stroke={TRN_C.blue}
              strokeWidth={1.5}
              strokeDasharray="8 12"
              opacity={0.42}
            />

            {/* Main Circular Feedback Track */}
            <circle
              cx={cx}
              cy={cy}
              r={orbitR}
              fill="none"
              stroke="url(#epochOrbitGrad)"
              strokeWidth={5}
              opacity={0.72}
            />

            {/* Racing Light Particle + Trail */}
            <circle cx={pulseX} cy={pulseY} r={24} fill={TRN_C.cyanNeon} opacity={0.32} />
            <circle cx={pulseX} cy={pulseY} r={10} fill={TRN_C.text} stroke={TRN_C.cyanNeon} strokeWidth={3} />

            {/* Directional arrowheads along the circle */}
            {[45, 135, 225, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const ax = cx + Math.cos(rad) * orbitR;
              const ay = cy + Math.sin(rad) * orbitR;
              return (
                <g key={deg} transform={`translate(${ax}, ${ay}) rotate(${deg + 90})`}>
                  <polygon points="-7,-6 9,0 -7,6" fill={TRN_C.cyanBright} opacity={0.9} />
                </g>
              );
            })}
          </svg>

          {/* Central AI Processor */}
          <AiProcessorCore
            size={260}
            mode="loop"
            statusLabel={`EPOCH ${epochNum} / 10`}
            particleSpeed={1.85}
          />

          {/* 4 Orbiting Stage Pills */}
          {LOOP_STAGES.map((stage, idx) => {
            const rad = (stage.angleDeg * Math.PI) / 180;
            const nx = cx + Math.cos(rad) * orbitR;
            const ny = cy + Math.sin(rad) * orbitR;
            const isActive = idx === activeStageIdx;

            return (
              <div
                key={stage.key}
                style={{
                  position: "absolute",
                  left: nx,
                  top: ny,
                  transform: `translate(-50%, -50%) scale(${isActive ? 1.12 : 0.98})`,
                  padding: "12px 20px",
                  borderRadius: 16,
                  background: isActive ? "rgba(6, 22, 54, 0.96)" : "rgba(4, 14, 34, 0.90)",
                  border: `2px solid ${isActive ? stage.accent : `${stage.accent}55`}`,
                  boxShadow: isActive ? `0 0 28px ${stage.accent}66` : "0 8px 24px rgba(0,0,0,0.45)",
                  fontFamily: TRN_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TRN_C.text,
                  whiteSpace: "nowrap",
                }}
              >
                {stage.label}
              </div>
            );
          })}
        </div>

        {/* Bottom Epoch Definition & Live Counter */}
        <HoloPanel3D
          accent={TRN_C.cyanNeon}
          glow={isEpochDefinition}
          style={{
            width: "100%",
            padding: "20px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            opacity: interpolate(epochCardEnter, [0, 1], [0.35, 1]),
            transform: `translateY(${interpolate(epochCardEnter, [0, 1], [16, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: TRN_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TRN_C.cyanBright,
                }}
              >
                1 FULL DATASET PASS = 1 EPOCH
              </div>
              <div
                style={{
                  fontFamily: TRN_DISPLAY,
                  fontSize: 32,
                  fontWeight: 700,
                  color: TRN_C.text,
                  marginTop: 2,
                }}
              >
                EPOCH {epochNum} OF 10
              </div>
            </div>
            <PillTag text={`LOSS: ${epochLoss.toFixed(2)}`} accent={TRN_C.cyanNeon} />
          </div>

          {/* Epoch progress bar */}
          <div
            style={{
              width: "100%",
              height: 10,
              borderRadius: 99,
              background: "rgba(15, 23, 42, 0.85)",
              border: `1px solid ${TRN_C.cyan}44`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${(epochNum / 10) * 100}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${TRN_C.blue}, ${TRN_C.cyanNeon})`,
                boxShadow: `0 0 16px ${TRN_C.cyanGlow}`,
              }}
            />
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

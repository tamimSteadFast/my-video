import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTrnVoice,
} from "../components/TrainingPrimitives3D";
import { TRN_C, TRN_DISPLAY, TRN_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.5, type: "click", volume: 0.22 },
  { atSec: 9.8, type: "chime", volume: 0.3 },
];

export const Scene02ModelNeuralFlow: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene2");
  const t = frame / fps;

  const topEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const modelEnter = spring({
    frame: Math.max(0, frame - Math.round(1.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const outEnter = spring({
    frame: Math.max(0, frame - Math.round(8.8 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const isPatternActive = voiceSec >= 5.2;
  const isPredictionActive = voiceSec >= 9.4;

  return (
    <SceneFrame
      sceneId="scene2"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-10, 8]}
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
          padding: "12px 0",
        }}
      >
        <SceneTitleBlock
          badge="STAGE 01 · THE AI MODEL"
          title="DATA FLOWS INTO MODEL"
          subtitle="NEURAL LIGHT PARTICLES LEARN PATTERNS"
          accent={TRN_C.cyanNeon}
        />

        {/* Top Dataset Ingestion Node */}
        <HoloPanel3D
          accent={TRN_C.blueBright}
          glow={voiceSec < 6.5}
          style={{
            width: "100%",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(topEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(topEnter, [0, 1], [-18, 0])}px)`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.cyanBright,
              }}
            >
              INPUT STREAM
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: TRN_C.text,
              }}
            >
              Structured Dataset
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <PillTag text="IMAGES" accent={TRN_C.cyan} />
            <PillTag text="LABELS" accent={TRN_C.blueBright} />
          </div>
        </HoloPanel3D>

        {/* Animated Data Stream Connector (Dataset -> AI Processor) */}
        <svg width={240} height={62} viewBox="0 0 240 62" style={{ overflow: "visible" }}>
          {[60, 120, 180].map((x, idx) => {
            const p = (t * 1.35 + idx * 0.33) % 1;
            return (
              <g key={x}>
                <line
                  x1={x}
                  y1={0}
                  x2={120 + (x - 120) * 0.45}
                  y2={62}
                  stroke={TRN_C.blueBright}
                  strokeWidth={2}
                  strokeDasharray="6 6"
                  opacity={0.55}
                />
                <circle
                  cx={x + (120 + (x - 120) * 0.45 - x) * p}
                  cy={62 * p}
                  r={4.6}
                  fill={TRN_C.cyanBright}
                />
              </g>
            );
          })}
        </svg>

        {/* Center Hero Futuristic AI Processor with Active Neural Light Particles */}
        <div
          style={{
            opacity: interpolate(modelEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(modelEnter, [0, 1], [0.86, 1])})`,
          }}
        >
          <AiProcessorCore
            size={340}
            mode="ingest"
            statusLabel={isPatternActive ? "LEARNING PATTERNS" : "INGESTING DATA"}
            particleSpeed={isPatternActive ? 1.8 : 1.25}
          />
        </div>

        {/* Animated Output Stream Connector (AI Processor -> Future Prediction) */}
        <svg width={240} height={58} viewBox="0 0 240 58" style={{ overflow: "visible" }}>
          {[90, 120, 150].map((x, idx) => {
            const p = (t * 1.4 + idx * 0.3) % 1;
            const targetX = x === 120 ? 120 : x < 120 ? 64 : 176;
            return (
              <g key={x}>
                <line
                  x1={x}
                  y1={0}
                  x2={targetX}
                  y2={58}
                  stroke={isPredictionActive ? TRN_C.cyanNeon : TRN_C.blue}
                  strokeWidth={2}
                  strokeDasharray="6 6"
                  opacity={isPatternActive ? 0.72 : 0.28}
                />
                {isPatternActive ? (
                  <circle
                    cx={x + (targetX - x) * p}
                    cy={58 * p}
                    r={4.4}
                    fill={TRN_C.cyanBright}
                  />
                ) : null}
              </g>
            );
          })}
        </svg>

        {/* Bottom Output Capabilities: Pattern Recognition & Future Prediction */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            opacity: interpolate(outEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(outEnter, [0, 1], [22, 0])}px)`,
          }}
        >
          <HoloPanel3D
            accent={TRN_C.blueBright}
            glow={isPatternActive && !isPredictionActive}
            style={{ padding: "18px 20px" }}
          >
            <div
              style={{
                fontFamily: TRN_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TRN_C.blueBright,
                marginBottom: 6,
              }}
            >
              REPRESENTATION
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 25,
                fontWeight: 700,
                color: TRN_C.text,
              }}
            >
              Pattern Discovery
            </div>
          </HoloPanel3D>

          <HoloPanel3D
            accent={TRN_C.cyanNeon}
            glow={isPredictionActive}
            style={{ padding: "18px 20px" }}
          >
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
              CAPABILITY
            </div>
            <div
              style={{
                fontFamily: TRN_DISPLAY,
                fontSize: 25,
                fontWeight: 700,
                color: TRN_C.text,
              }}
            >
              Future Predictions
            </div>
          </HoloPanel3D>
        </div>
      </div>
    </SceneFrame>
  );
};

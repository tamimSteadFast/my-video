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
  StopSignVector,
  useInfVoice,
} from "../components/InferencePrimitives3D";
import { INF_C, INF_DISPLAY, INF_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.24 },
  { atSec: 3.4, type: "chime", volume: 0.34 },
  { atSec: 7.2, type: "click", volume: 0.24 },
  { atSec: 11.2, type: "pop", volume: 0.28 },
];

export const Scene02InferenceDefinition: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useInfVoice("scene2");
  const t = frame / fps;

  const revealEnter = spring({
    frame: Math.max(0, frame - Math.round(0.5 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const pipelineEnter = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const defCardEnter = spring({
    frame: Math.max(0, frame - Math.round(9.8 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const packetPhase = (t * 0.72) % 1;
  const isPipelinePhase = voiceSec >= 5.2;
  const isPredictionLock = voiceSec >= 9.6;

  return (
    <SceneFrame
      sceneId="scene2"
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
          badge="CORE AI PROCESS"
          title="WHAT IS INFERENCE?"
          subtitle="PUTTING A TRAINED MODEL TO WORK"
          accent={INF_C.cyanNeon}
        />

        {/* Hero INFERENCE Title Reveal */}
        <HoloPanel3D
          accent={INF_C.cyanNeon}
          glow={!isPipelinePhase}
          style={{
            width: "100%",
            padding: "20px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(revealEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(revealEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.18em",
                color: INF_C.cyanBright,
                marginBottom: 4,
              }}
            >
              AI PROCESS NAME
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 64,
                fontWeight: 700,
                letterSpacing: "0.06em",
                lineHeight: 1,
                color: INF_C.text,
                textShadow: `0 0 38px ${INF_C.cyanGlow}`,
              }}
            >
              INFERENCE
            </div>
          </div>
          <PillTag text="FORWARD PASS" accent={INF_C.cyanNeon} />
        </HoloPanel3D>

        {/* 3-Node Live Inference Pipeline: New Data -> Trained ML Model -> Prediction */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            opacity: interpolate(pipelineEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(pipelineEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          {/* Node 1: New Data */}
          <HoloPanel3D
            accent={INF_C.cyan}
            glow={voiceSec >= 5.2 && voiceSec < 8.5}
            style={{
              width: 215,
              padding: "18px 14px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: INF_C.cyanBright,
              }}
            >
              01 · NEW DATA
            </div>
            <StopSignVector size={94} showReticle scanBeam />
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 20,
                fontWeight: 700,
                color: INF_C.text,
              }}
            >
              Unseen Input
            </div>
          </HoloPanel3D>

          {/* Animated Arrow 1 */}
          <div style={{ position: "relative", width: 52, height: 24, flexShrink: 0 }}>
            <svg width={52} height={24} viewBox="0 0 52 24">
              <line
                x1={2}
                y1={12}
                x2={42}
                y2={12}
                stroke={INF_C.cyanNeon}
                strokeWidth={3}
                strokeDasharray="6 4"
              />
              <polygon points="38,5 50,12 38,19" fill={INF_C.cyanBright} />
              <circle
                cx={6 + packetPhase * 34}
                cy={12}
                r={4.5}
                fill={INF_C.text}
                opacity={0.95}
              />
            </svg>
          </div>

          {/* Node 2: Trained Model */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <AiProcessorCore
              size={265}
              mode={isPredictionLock ? "predict" : "idle"}
              statusLabel="TRAINED MODEL"
              particleSpeed={isPipelinePhase ? 1.5 : 1.0}
            />
          </div>

          {/* Animated Arrow 2 */}
          <div style={{ position: "relative", width: 52, height: 24, flexShrink: 0 }}>
            <svg width={52} height={24} viewBox="0 0 52 24">
              <line
                x1={2}
                y1={12}
                x2={42}
                y2={12}
                stroke={INF_C.emeraldBright}
                strokeWidth={3}
                strokeDasharray="6 4"
              />
              <polygon points="38,5 50,12 38,19" fill={INF_C.emeraldBright} />
              <circle
                cx={6 + ((packetPhase + 0.5) % 1) * 34}
                cy={12}
                r={4.5}
                fill={INF_C.emeraldBright}
                opacity={0.95}
              />
            </svg>
          </div>

          {/* Node 3: Prediction */}
          <HoloPanel3D
            accent={INF_C.emerald}
            glow={isPredictionLock}
            style={{
              width: 215,
              padding: "18px 14px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: INF_C.emeraldBright,
              }}
            >
              02 · OUTPUT
            </div>
            <div
              style={{
                width: 94,
                height: 94,
                borderRadius: "50%",
                background: `${INF_C.emerald}22`,
                border: `2.5px solid ${INF_C.emeraldBright}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 28px ${INF_C.emeraldGlow}`,
              }}
            >
              <span
                style={{
                  fontFamily: INF_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: INF_C.emeraldBright,
                }}
              >
                99.4%
              </span>
              <span
                style={{
                  fontFamily: INF_MONO,
                  fontSize: 10,
                  fontWeight: 700,
                  color: INF_C.text,
                }}
              >
                STOP
              </span>
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 20,
                fontWeight: 700,
                color: INF_C.text,
              }}
            >
              Prediction
            </div>
          </HoloPanel3D>
        </div>

        {/* Bottom Formula Summary */}
        <HoloPanel3D
          accent={INF_C.emerald}
          glow={isPredictionLock}
          style={{
            width: "100%",
            padding: "22px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(defCardEnter, [0, 1], [0.25, 1]),
            transform: `translateY(${interpolate(defCardEnter, [0, 1], [18, 0])}px)`,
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
                marginBottom: 4,
              }}
            >
              DEFINITION SUMMARY
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: INF_C.text,
              }}
            >
              Trained Model + New Data = Prediction
            </div>
          </div>
          <PillTag text="INFERENCE" accent={INF_C.emerald} />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

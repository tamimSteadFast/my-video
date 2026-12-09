import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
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
  { atSec: 2.4, type: "pop", volume: 0.26 },
  { atSec: 5.4, type: "chime", volume: 0.34 },
];

export const Scene05TrainingVsInference: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useInfVoice("scene5");
  const t = frame / fps;

  const trainEnter = spring({
    frame: Math.max(0, frame - Math.round(2.1 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const bridgeEnter = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const inferEnter = spring({
    frame: Math.max(0, frame - Math.round(5.2 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isTrainActive = voiceSec >= 2.1 && voiceSec < 5.2;
  const isInferActive = voiceSec >= 5.2;
  const transferPulse = (t * 0.9) % 1;

  return (
    <SceneFrame
      sceneId="scene5"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.986, 1.02]}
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
          badge="CORE DISTINCTION"
          title="TRAINING vs INFERENCE"
          subtitle="TEACHING THE MODEL VS USING LEARNED KNOWLEDGE"
          accent={isInferActive ? INF_C.emeraldBright : INF_C.blueBright}
        />

        {/* Card 1: TRAINING */}
        <HoloPanel3D
          accent={INF_C.blueBright}
          glow={isTrainActive}
          style={{
            width: "100%",
            padding: "28px 30px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: interpolate(trainEnter, [0, 1], [0.24, 1]),
            transform: `translateY(${interpolate(trainEnter, [0, 1], [22, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <PillTag text="01 · TRAINING" accent={INF_C.blueBright} />
            <span
              style={{
                fontFamily: INF_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: INF_C.blueBright,
              }}
            >
              GOAL: TEACH THE MODEL
            </span>
          </div>

          <div
            style={{
              fontFamily: INF_DISPLAY,
              fontSize: 40,
              fontWeight: 700,
              color: INF_C.text,
              lineHeight: 1.15,
            }}
          >
            Learn Patterns & Weights from Data
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr auto 1fr",
              alignItems: "center",
              gap: 10,
              padding: "14px 16px",
              borderRadius: 16,
              background: "rgba(2, 8, 23, 0.72)",
              border: `1px solid ${INF_C.blue}44`,
              fontFamily: INF_MONO,
              fontSize: 15,
              fontWeight: 700,
              color: INF_C.textMuted,
              textAlign: "center",
            }}
          >
            <span>LABELED DATA</span>
            <span style={{ color: INF_C.blueBright }}>→</span>
            <span>UPDATE WEIGHTS</span>
            <span style={{ color: INF_C.blueBright }}>→</span>
            <span style={{ color: INF_C.cyanBright }}>TRAINED MODEL</span>
          </div>
        </HoloPanel3D>

        {/* Animated Knowledge Conduit */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
            opacity: interpolate(bridgeEnter, [0, 1], [0.25, 1]),
          }}
        >
          <svg width={260} height={116} viewBox="0 0 260 116">
            <line
              x1={130}
              y1={4}
              x2={130}
              y2={102}
              stroke={INF_C.cyanNeon}
              strokeWidth={3.5}
              strokeDasharray="7 5"
            />
            <polygon points="120,96 140,96 130,114" fill={INF_C.emeraldBright} />
            <circle
              cx={130}
              cy={10 + transferPulse * 84}
              r={7}
              fill={INF_C.cyanBright}
              opacity={0.95}
            />
            <rect
              x={38}
              y={42}
              width={184}
              height={32}
              rx={16}
              fill="rgba(2, 8, 23, 0.94)"
              stroke={INF_C.cyanNeon}
              strokeWidth={1.5}
            />
            <text
              x={130}
              y={63}
              textAnchor="middle"
              fill={INF_C.cyanBright}
              fontFamily={INF_MONO}
              fontSize={13}
              fontWeight={700}
              letterSpacing={1.2}
            >
              LEARNED KNOWLEDGE
            </text>
          </svg>
        </div>

        {/* Card 2: INFERENCE */}
        <HoloPanel3D
          accent={INF_C.emeraldBright}
          glow={isInferActive}
          style={{
            width: "100%",
            padding: "28px 30px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: interpolate(inferEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(inferEnter, [0, 1], [22, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <PillTag text="02 · INFERENCE" accent={INF_C.emeraldBright} />
            <span
              style={{
                fontFamily: INF_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: INF_C.emeraldBright,
              }}
            >
              GOAL: PREDICT NEW INPUT
            </span>
          </div>

          <div
            style={{
              fontFamily: INF_DISPLAY,
              fontSize: 40,
              fontWeight: 700,
              color: INF_C.text,
              lineHeight: 1.15,
            }}
          >
            Apply Learned Knowledge to Predict
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr auto 1fr",
              alignItems: "center",
              gap: 10,
              padding: "14px 16px",
              borderRadius: 16,
              background: "rgba(2, 8, 23, 0.72)",
              border: `1px solid ${INF_C.emerald}44`,
              fontFamily: INF_MONO,
              fontSize: 15,
              fontWeight: 700,
              color: INF_C.textMuted,
              textAlign: "center",
            }}
          >
            <span>NEW INPUT</span>
            <span style={{ color: INF_C.emeraldBright }}>→</span>
            <span>FROZEN MODEL</span>
            <span style={{ color: INF_C.emeraldBright }}>→</span>
            <span style={{ color: INF_C.emeraldBright }}>PREDICTION</span>
          </div>
        </HoloPanel3D>

        {/* Bottom Takeaway Strip */}
        <HoloPanel3D
          accent={INF_C.cyanNeon}
          glow={isInferActive}
          style={{
            width: "100%",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: INF_MONO,
              fontSize: 16,
              fontWeight: 700,
              color: INF_C.text,
            }}
          >
            TRAINING = STUDY · INFERENCE = EXAM
          </span>
          <PillTag text="KEY RULE" accent={INF_C.cyanNeon} />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

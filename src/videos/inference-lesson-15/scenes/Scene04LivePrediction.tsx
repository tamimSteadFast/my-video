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
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.0, type: "click", volume: 0.24 },
  { atSec: 8.2, type: "chime", volume: 0.36 },
];

const PREDICTIONS = [
  { label: "STOP SIGN", prob: 99.4, accent: INF_C.emeraldBright },
  { label: "YIELD SIGN", prob: 0.4, accent: INF_C.amber },
  { label: "SPEED LIMIT", prob: 0.2, accent: INF_C.blueBright },
] as const;

export const Scene04LivePrediction: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useInfVoice("scene4");

  const cardEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const matchEnter = spring({
    frame: Math.max(0, frame - Math.round(4.0 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const lockEnter = spring({
    frame: Math.max(0, frame - Math.round(8.0 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const probProgress = interpolate(voiceSec, [4.2, 7.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isLocked = voiceSec >= 7.8;

  return (
    <SceneFrame
      sceneId="scene4"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.986, 1.022]}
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
          badge="STEP 02 · LIVE INFERENCE"
          title="IDENTIFYING A NEW STOP SIGN"
          subtitle="APPLYING LEARNED KNOWLEDGE TO UNSEEN DATA"
          accent={isLocked ? INF_C.emeraldBright : INF_C.cyanNeon}
        />

        {/* Top Row: Unseen Input -> Trained Model */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            opacity: interpolate(cardEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <HoloPanel3D
            accent={isLocked ? INF_C.emerald : INF_C.cyanNeon}
            glow
            style={{
              flex: 1,
              padding: "22px 20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
              <div
                style={{
                  fontFamily: INF_MONO,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: INF_C.cyanBright,
                  marginBottom: 8,
                }}
              >
                UNSEEN CAMERA INPUT
              </div>
            <StopSignVector
              size={175}
              showReticle
              locked={isLocked}
              scanBeam={!isLocked}
              tagText={isLocked ? "MATCH: STOP SIGN" : "SCANNING FEATURES"}
            />
            <PillTag
              text={isLocked ? "CONFIDENCE: 99.4%" : "EXTRACTING VECTORS"}
              accent={isLocked ? INF_C.emerald : INF_C.cyanNeon}
            />
          </HoloPanel3D>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <AiProcessorCore
              size={260}
              mode={isLocked ? "predict" : "scan"}
              statusLabel={isLocked ? "PREDICTION READY" : "MATCHING WEIGHTS"}
              particleSpeed={1.65}
            />
            <PillTag text="LEARNED KNOWLEDGE" accent={INF_C.blueBright} />
          </div>
        </div>

        {/* Softmax Class Probabilities Panel */}
        <HoloPanel3D
          accent={isLocked ? INF_C.emerald : INF_C.cyan}
          glow={voiceSec >= 4.0}
          style={{
            width: "100%",
            padding: "22px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: interpolate(matchEnter, [0, 1], [0.25, 1]),
            transform: `translateY(${interpolate(matchEnter, [0, 1], [18, 0])}px)`,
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
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: INF_C.textMuted,
              }}
            >
              MODEL PREDICTION PROBABILITIES
            </span>
            <PillTag
              text={isLocked ? "IDENTIFIED ✓" : "COMPUTING..."}
              accent={isLocked ? INF_C.emerald : INF_C.cyanNeon}
            />
          </div>

          {PREDICTIONS.map((item) => {
            const val = item.prob * probProgress;
            return (
              <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: INF_MONO,
                    fontSize: 16,
                    fontWeight: 700,
                    color: INF_C.text,
                  }}
                >
                  <span>{item.label}</span>
                  <span style={{ color: item.accent }}>{val.toFixed(1)}%</span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 12,
                    borderRadius: 99,
                    background: "rgba(15, 23, 42, 0.88)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.max(2, val)}%`,
                      height: "100%",
                      borderRadius: 99,
                      background: item.accent,
                      boxShadow: `0 0 14px ${item.accent}88`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </HoloPanel3D>

        {/* Bottom Inference Lock Callout */}
        <HoloPanel3D
          accent={INF_C.emeraldBright}
          glow={isLocked}
          style={{
            width: "100%",
            padding: "20px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(lockEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(lockEnter, [0, 1], [16, 0])}px)`,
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
              THIS IS INFERENCE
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
              New Data → Prediction: Stop Sign
            </div>
          </div>
          <PillTag text="18 ms" accent={INF_C.emeraldBright} />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

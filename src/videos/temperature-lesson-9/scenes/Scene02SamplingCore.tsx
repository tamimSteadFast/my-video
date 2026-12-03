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
import {
  TEMP_C,
  TEMP_DISPLAY,
  TEMP_MONO,
  TEMP_TOKENS,
  softmaxWithTemp,
} from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.3, type: "whoosh", volume: 0.2 },
  { atSec: 5.4, type: "click", volume: 0.24 },
  { atSec: 11.4, type: "riser", volume: 0.22 },
];

export const Scene02SamplingCore: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTempVoice("scene2");
  const enter = spring({ frame, fps, config: SPRING_CINEMATIC });

  // Live temperature sweep synchronized with narration:
  // Neutral (0.7) -> Low Blue (0.2) -> High Orange (1.35) -> Balanced (0.85)
  const temp = interpolate(
    voiceSec,
    [0, 3.8, 6.2, 9.8, 12.6, 15.2, 17.02],
    [0.7, 0.7, 0.2, 0.2, 1.35, 1.35, 0.75],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const probs = softmaxWithTemp(temp);
  const isOrange = temp >= 0.85;
  const activeAccent = isOrange ? TEMP_C.orange : TEMP_C.blue;
  const sliderPct = interpolate(temp, [0.15, 1.5], [6, 94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFrame
      sceneId="scene2"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 0",
        }}
      >
        {/* Minimal Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <MinimalBadge text="SAMPLING PARAMETER" accent={activeAccent} size="sm" />
          <div
            style={{
              fontFamily: TEMP_DISPLAY,
              fontSize: 50,
              fontWeight: 700,
              color: TEMP_C.text,
              letterSpacing: "0.03em",
              textAlign: "center",
              textShadow: `0 0 28px ${activeAccent}66`,
            }}
          >
            PROBABILITY CONTROL
          </div>
        </div>

        {/* Compact Central Processor + Live Readout */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
            opacity: interpolate(enter, [0, 1], [0, 1]),
          }}
        >
          <AiProcessorCore3D
            size={220}
            mode={isOrange ? "orange" : "blue"}
            coreLabel={`T=${temp.toFixed(1)}`}
            subLabel={isOrange ? "HIGH" : "LOW"}
          />
        </div>

        {/* Live Softmax Probability Distribution Panel */}
        <HoloPanel3D
          accent={activeAccent}
          style={{
            width: "100%",
            padding: "30px 26px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            opacity: interpolate(enter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TEMP_C.textMuted,
              }}
            >
              NEXT-TOKEN DISTRIBUTION
            </div>
            <div
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: activeAccent,
                textShadow: `0 0 18px ${activeAccent}`,
              }}
            >
              T = {temp.toFixed(2)}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              paddingTop: 10,
            }}
          >
            {TEMP_TOKENS.map((tok, i) => (
              <ProbabilityBar3D
                key={tok.label}
                label={tok.label}
                percent={probs[i]}
                accent={activeAccent}
                maxHeight={260}
                barWidth={82}
                dominant={probs[i] >= 55}
              />
            ))}
          </div>

          {/* Spectrum Slider Bar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                position: "relative",
                height: 12,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${TEMP_C.blue} 0%, #3B82F6 45%, ${TEMP_C.orange} 100%)`,
                boxShadow: `0 0 22px ${activeAccent}44`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: `${sliderPct}%`,
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  transform: "translate(-50%, -50%)",
                  background: "#FFFFFF",
                  border: `4px solid ${activeAccent}`,
                  boxShadow: `0 0 20px ${activeAccent}`,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: TEMP_MONO,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.1em",
              }}
            >
              <span style={{ color: TEMP_C.blueBright }}>PREDICTABLE</span>
              <span style={{ color: TEMP_C.orangeBright }}>CREATIVE</span>
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

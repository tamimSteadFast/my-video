import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore3D,
  HoloPanel3D,
  MinimalBadge,
  SPRING_CINEMATIC,
  SceneFrame,
  useTempVoice,
} from "../components/TemperaturePrimitives3D";
import { TEMP_C, TEMP_DISPLAY, TEMP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 4.1, type: "pop", volume: 0.22 },
  { atSec: 6.4, type: "pop", volume: 0.22 },
  { atSec: 10.6, type: "chime", volume: 0.26 },
];

export const Scene01ProcessorIntro: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTempVoice("scene1");

  const heroEnter = spring({ frame, fps, config: SPRING_CINEMATIC });
  const leftEnter = spring({
    frame: Math.max(0, frame - Math.round(3.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });
  const rightEnter = spring({
    frame: Math.max(0, frame - Math.round(5.8 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });
  const titleReveal = spring({
    frame: Math.max(0, frame - Math.round(10.2 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const isReveal = voiceSec >= 10.0;
  const beamProgress = interpolate(voiceSec, [3.2, 7.0], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFrame
      sceneId="scene1"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.97, 1.025]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "22px 0",
        }}
      >
        {/* Top Minimal Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <MinimalBadge text="LESSON 09 · AI CORE" accent={TEMP_C.blue} size="sm" />
          <div
            style={{
              fontFamily: TEMP_DISPLAY,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: TEMP_C.text,
              lineHeight: 1.05,
              textAlign: "center",
              opacity: interpolate(titleReveal, [0, 1], [0.22, 1]),
              transform: `scale(${interpolate(titleReveal, [0, 1], [0.94, 1])})`,
              textShadow: isReveal
                ? `0 0 36px ${TEMP_C.blue}88, 0 0 64px ${TEMP_C.orange}55`
                : "none",
            }}
          >
            TEMPERATURE
          </div>
        </div>

        {/* Center Hero 3D AI Processor */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: interpolate(heroEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(heroEnter, [0, 1], [0.82, 1])})`,
          }}
        >
          <AiProcessorCore3D
            size={360}
            mode="dual"
            coreLabel={isReveal ? "TEMP" : "LLM"}
            subLabel={isReveal ? "PARAMETER" : "AI ENGINE"}
            pulseBoost={isReveal ? 1.5 : 1}
          />

          {/* Connecting diverging energy conduits from processor to dual outputs */}
          <svg
            width="760"
            height="120"
            viewBox="0 0 760 120"
            style={{ marginTop: -12, overflow: "visible" }}
          >
            <path
              d="M 380 0 C 380 62, 190 48, 190 116"
              fill="none"
              stroke={TEMP_C.blue}
              strokeWidth="4"
              strokeDasharray="280"
              strokeDashoffset={280 * (1 - beamProgress)}
              strokeLinecap="round"
              opacity={0.85}
            />
            <path
              d="M 380 0 C 380 62, 570 48, 570 116"
              fill="none"
              stroke={TEMP_C.orange}
              strokeWidth="4"
              strokeDasharray="280"
              strokeDashoffset={280 * (1 - beamProgress)}
              strokeLinecap="round"
              opacity={0.85}
            />
          </svg>
        </div>

        {/* Bottom Dual Output Divergence Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <HoloPanel3D
            accent={TEMP_C.blue}
            tiltY={5}
            style={{
              flex: 1,
              padding: "26px 22px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              opacity: interpolate(leftEnter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(leftEnter, [0, 1], [28, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TEMP_C.blueBright,
              }}
            >
              SAME PROMPT
            </div>
            <div
              style={{
                fontFamily: TEMP_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: TEMP_C.text,
              }}
            >
              PREDICTABLE
            </div>
            <div
              style={{
                width: "82%",
                height: 8,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${TEMP_C.blue}, ${TEMP_C.blueBright})`,
                boxShadow: `0 0 18px ${TEMP_C.blue}`,
              }}
            />
          </HoloPanel3D>

          <HoloPanel3D
            accent={TEMP_C.orange}
            tiltY={-5}
            style={{
              flex: 1,
              padding: "26px 22px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              opacity: interpolate(rightEnter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(rightEnter, [0, 1], [28, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TEMP_C.orangeBright,
              }}
            >
              SAME PROMPT
            </div>
            <div
              style={{
                fontFamily: TEMP_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: TEMP_C.text,
              }}
            >
              CREATIVE
            </div>
            <div
              style={{
                width: "82%",
                height: 8,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${TEMP_C.orangeDeep}, ${TEMP_C.orangeBright})`,
                boxShadow: `0 0 18px ${TEMP_C.orange}`,
              }}
            />
          </HoloPanel3D>
        </div>
      </div>
    </SceneFrame>
  );
};

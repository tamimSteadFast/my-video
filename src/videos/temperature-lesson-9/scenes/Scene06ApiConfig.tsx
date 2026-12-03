import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  MinimalBadge,
  SPRING_CINEMATIC,
  SceneFrame,
  useTempVoice,
} from "../components/TemperaturePrimitives3D";
import { TEMP_C, TEMP_DISPLAY, TEMP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 3.4, type: "click", volume: 0.24 },
  { atSec: 7.0, type: "pop", volume: 0.24 },
];

export const Scene06ApiConfig: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTempVoice("scene6");
  const cardEnter = spring({ frame, fps, config: SPRING_CINEMATIC });
  const rangeEnter = spring({
    frame: Math.max(0, frame - Math.round(6.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  // Live API temperature parameter cycling cleanly
  const apiTemp = interpolate(
    voiceSec,
    [0, 2.5, 4.5, 6.2, 12.44],
    [0.2, 0.2, 1.2, 0.7, 0.7],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const isWarm = apiTemp >= 0.8;
  const activeAccent = isWarm ? TEMP_C.orange : TEMP_C.blue;

  const rangeBarA = interpolate(voiceSec, [6.8, 8.2], [0, 50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rangeBarB = interpolate(voiceSec, [7.4, 9.0], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFrame
      sceneId="scene6"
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
          padding: "24px 0",
        }}
      >
        {/* Top Minimal Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <MinimalBadge text="AI ENGINEERING · API" accent={activeAccent} size="sm" />
          <div
            style={{
              fontFamily: TEMP_DISPLAY,
              fontSize: 50,
              fontWeight: 700,
              color: TEMP_C.text,
              letterSpacing: "0.03em",
              textAlign: "center",
            }}
          >
            LLM API REQUEST
          </div>
        </div>

        {/* Holographic Code Payload Panel */}
        <HoloPanel3D
          accent={activeAccent}
          style={{
            width: "100%",
            padding: "32px 34px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: interpolate(cardEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(cardEnter, [0, 1], [28, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${TEMP_C.borderSubtle}`,
              paddingBottom: 14,
            }}
          >
            <div style={{ display: "flex", gap: 9 }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: TEMP_C.blue,
                }}
              />
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: TEMP_C.orange,
                }}
              />
            </div>
            <span
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: TEMP_C.textDim,
              }}
            >
              POST /v1/responses
            </span>
          </div>

          <div
            style={{
              fontFamily: TEMP_MONO,
              fontSize: 27,
              lineHeight: 1.75,
              color: TEMP_C.textMuted,
            }}
          >
            <div>{"{"}</div>
            <div style={{ paddingLeft: 28 }}>
              <span style={{ color: TEMP_C.blueBright }}>&quot;model&quot;</span>
              {": "}
              <span style={{ color: TEMP_C.text }}>&quot;llm-pro&quot;</span>,
            </div>

            {/* Highlighted temperature parameter row */}
            <div
              style={{
                margin: "8px -14px",
                padding: "10px 42px",
                borderRadius: 14,
                background: `linear-gradient(90deg, ${activeAccent}28 0%, ${activeAccent}10 100%)`,
                border: `1.5px solid ${activeAccent}99`,
                boxShadow: `0 0 26px ${activeAccent}33`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span style={{ color: activeAccent, fontWeight: 700 }}>
                  &quot;temperature&quot;
                </span>
                {": "}
                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                  {apiTemp.toFixed(1)}
                </span>
              </div>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: activeAccent,
                }}
              >
                {isWarm ? "CREATIVE" : "FOCUSED"}
              </span>
            </div>

            <div style={{ paddingLeft: 28 }}>
              <span style={{ color: TEMP_C.blueBright }}>&quot;input&quot;</span>
              {": "}
              <span style={{ color: TEMP_C.text }}>&quot;...&quot;</span>
            </div>
            <div>{"}"}</div>
          </div>
        </HoloPanel3D>

        {/* Model-Specific Temperature Range Comparison */}
        <HoloPanel3D
          accent={TEMP_C.orange}
          glow={voiceSec >= 6.8}
          style={{
            width: "100%",
            padding: "26px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: interpolate(rangeEnter, [0, 1], [0.28, 1]),
            transform: `translateY(${interpolate(rangeEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TEMP_MONO,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: TEMP_C.orangeBright,
            }}
          >
            SUPPORTED RANGES VARY BY MODEL
          </div>

          {/* Model A: 0.0 - 1.0 */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: TEMP_MONO,
                fontSize: 18,
                fontWeight: 600,
                color: TEMP_C.text,
              }}
            >
              <span>MODEL A</span>
              <span style={{ color: TEMP_C.blueBright }}>0.0 — 1.0</span>
            </div>
            <div
              style={{
                height: 16,
                borderRadius: 999,
                background: "rgba(4, 12, 32, 0.85)",
                border: `1px solid ${TEMP_C.borderSubtle}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${rangeBarA}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${TEMP_C.blue}, ${TEMP_C.blueBright})`,
                  boxShadow: `0 0 18px ${TEMP_C.blue}`,
                }}
              />
            </div>
          </div>

          {/* Model B: 0.0 - 2.0 */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: TEMP_MONO,
                fontSize: 18,
                fontWeight: 600,
                color: TEMP_C.text,
              }}
            >
              <span>MODEL B</span>
              <span style={{ color: TEMP_C.orangeBright }}>0.0 — 2.0</span>
            </div>
            <div
              style={{
                height: 16,
                borderRadius: 999,
                background: "rgba(4, 12, 32, 0.85)",
                border: `1px solid ${TEMP_C.borderSubtle}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${rangeBarB}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${TEMP_C.blue} 0%, ${TEMP_C.orange} 100%)`,
                  boxShadow: `0 0 18px ${TEMP_C.orange}`,
                }}
              />
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

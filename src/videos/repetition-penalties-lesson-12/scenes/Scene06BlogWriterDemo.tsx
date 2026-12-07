import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useRepVoice,
} from "../components/RepetitionPrimitives3D";
import { REP_C, REP_DISPLAY, REP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 5.8, type: "click", volume: 0.26 },
  { atSec: 10.6, type: "chime", volume: 0.28 },
];

const FRESH_TOPICS = ["workflow", "automation", "scalability", "insights"] as const;

export const Scene06BlogWriterDemo: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useRepVoice("scene6");

  const editorEnter = spring({
    frame: Math.max(0, frame - Math.round(0.45 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const controlsEnter = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  // Slider ramps synchronized with narration:
  // 0-5.6s: repetitive draft
  // 5.6-10.4s: frequency_penalty ramps 0.0 -> 0.6 (synonyms appear)
  // 10.4-15.5s: presence_penalty ramps 0.0 -> 0.5 (fresh topic diversity pills unlock)
  const freqVal = interpolate(voiceSec, [5.6, 8.2], [0, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const presVal = interpolate(voiceSec, [10.4, 13.0], [0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isFreqActive = freqVal > 0.25;
  const isPresActive = presVal > 0.25;

  const word2 = isFreqActive ? "modern" : "innovative";
  const word3 = isFreqActive ? "adaptive" : "innovative";

  return (
    <SceneFrame
      sceneId="scene6"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-12, 0]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 0",
        }}
      >
        <SceneTitleBlock
          badge="PRACTICAL USE CASE"
          title="AI BLOG WRITER"
          subtitle="LIVE PARAMETER TUNING IN ACTION"
          accent={REP_C.emerald}
        />

        {/* Live Blog Draft Editor */}
        <HoloPanel3D
          accent={isPresActive ? REP_C.emerald : isFreqActive ? REP_C.amber : REP_C.crimson}
          glow
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(editorEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(editorEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontFamily: REP_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: REP_C.textMuted,
              }}
            >
              BLOG_DRAFT.MD
            </span>
            <PillTag
              text={
                isPresActive
                  ? "DIVERSE & CLEAN"
                  : isFreqActive
                    ? "REPETITION REDUCED"
                    : "HIGH REPETITION"
              }
              accent={isPresActive ? REP_C.emerald : isFreqActive ? REP_C.amber : REP_C.crimson}
            />
          </div>

          <div
            style={{
              padding: "22px 22px",
              borderRadius: 18,
              background: "rgba(4, 7, 18, 0.85)",
              border: `1px solid ${REP_C.borderSubtle}`,
              fontFamily: REP_DISPLAY,
              fontSize: 28,
              fontWeight: 600,
              lineHeight: 1.55,
              color: REP_C.text,
            }}
          >
            <span>Our </span>
            <span
              style={{
                padding: "2px 10px",
                borderRadius: 8,
                background: `${REP_C.amber}24`,
                border: `1px solid ${REP_C.amber}`,
                color: REP_C.amberBright,
              }}
            >
              innovative
            </span>
            <span> AI builds </span>
            <span
              style={{
                padding: "2px 10px",
                borderRadius: 8,
                background: isFreqActive ? `${REP_C.emerald}24` : `${REP_C.crimson}28`,
                border: `1.5px solid ${isFreqActive ? REP_C.emerald : REP_C.crimson}`,
                color: isFreqActive ? REP_C.emeraldBright : REP_C.crimsonBright,
              }}
            >
              {word2}
            </span>
            <span> tools for </span>
            <span
              style={{
                padding: "2px 10px",
                borderRadius: 8,
                background: isFreqActive ? `${REP_C.emerald}24` : `${REP_C.crimson}28`,
                border: `1.5px solid ${isFreqActive ? REP_C.emerald : REP_C.crimson}`,
                color: isFreqActive ? REP_C.emeraldBright : REP_C.crimsonBright,
              }}
            >
              {word3}
            </span>
            <span> teams.</span>
          </div>

          {/* Fresh Vocabulary Unlocked by Presence Penalty */}
          <div style={{ marginTop: 18 }}>
            <div
              style={{
                fontFamily: REP_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: isPresActive ? REP_C.cyanBright : REP_C.textDim,
                marginBottom: 10,
              }}
            >
              NEW CONCEPTS ENCOURAGED (PRESENCE PENALTY)
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {FRESH_TOPICS.map((topic, idx) => {
                const unlock = spring({
                  frame: Math.max(0, frame - Math.round((10.8 + idx * 0.35) * fps)),
                  fps,
                  config: SPRING_SNAPPY,
                });
                return (
                  <span
                    key={topic}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 12,
                      background: isPresActive ? `${REP_C.cyan}24` : "rgba(15, 23, 42, 0.5)",
                      border: `1.5px solid ${isPresActive ? REP_C.cyanBright : REP_C.borderSubtle}`,
                      fontFamily: REP_MONO,
                      fontSize: 17,
                      fontWeight: 700,
                      color: isPresActive ? REP_C.text : REP_C.textDim,
                      opacity: isPresActive ? interpolate(unlock, [0, 1], [0.25, 1]) : 0.35,
                      transform: `scale(${isPresActive ? interpolate(unlock, [0, 1], [0.86, 1]) : 0.96})`,
                    }}
                  >
                    + {topic}
                  </span>
                );
              })}
            </div>
          </div>
        </HoloPanel3D>

        {/* Live Sliders Panel */}
        <HoloPanel3D
          accent={isPresActive ? REP_C.cyan : REP_C.amber}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(controlsEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(controlsEnter, [0, 1], [24, 0])}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Frequency Penalty Slider */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
                fontFamily: REP_MONO,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              <span style={{ color: REP_C.amberBright }}>frequency_penalty</span>
              <span style={{ color: REP_C.text }}>{freqVal.toFixed(2)}</span>
            </div>
            <div
              style={{
                width: "100%",
                height: 18,
                borderRadius: 999,
                background: "rgba(15, 23, 42, 0.9)",
                border: `1px solid ${REP_C.borderSubtle}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${(freqVal / 1.0) * 100}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${REP_C.amber}, ${REP_C.amberBright})`,
                  boxShadow: `0 0 18px ${REP_C.amberGlow}`,
                }}
              />
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: REP_MONO,
                fontSize: 14,
                color: REP_C.textMuted,
              }}
            >
              Cuts redundant word loops → cleaner phrasing
            </div>
          </div>

          {/* Presence Penalty Slider */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 8,
                fontFamily: REP_MONO,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              <span style={{ color: REP_C.cyanBright }}>presence_penalty</span>
              <span style={{ color: REP_C.text }}>{presVal.toFixed(2)}</span>
            </div>
            <div
              style={{
                width: "100%",
                height: 18,
                borderRadius: 999,
                background: "rgba(15, 23, 42, 0.9)",
                border: `1px solid ${REP_C.borderSubtle}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${(presVal / 1.0) * 100}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${REP_C.cyan}, ${REP_C.cyanBright})`,
                  boxShadow: `0 0 18px ${REP_C.cyanGlow}`,
                }}
              />
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: REP_MONO,
                fontSize: 14,
                color: REP_C.textMuted,
              }}
            >
              Prevents reusing earlier words → richer vocabulary
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

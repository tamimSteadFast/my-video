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
  { atSec: 4.0, type: "click", volume: 0.24 },
  { atSec: 9.2, type: "pop", volume: 0.28 },
  { atSec: 11.4, type: "chime", volume: 0.28 },
];

export const Scene02PenaltiesConcept: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useRepVoice("scene2");

  const pipeEnter = spring({
    frame: Math.max(0, frame - Math.round(0.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const freqEnter = spring({
    frame: Math.max(0, frame - Math.round(9.1 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const presEnter = spring({
    frame: Math.max(0, frame - Math.round(11.3 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const isFreqHighlight = voiceSec >= 9.1 && voiceSec < 11.3;
  const isPresHighlight = voiceSec >= 11.3;
  const pulsePos = ((frame * 2.6) % 100) / 100;

  return (
    <SceneFrame
      sceneId="scene2"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-14, 0]}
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
          badge="GENERATION PARAMETERS"
          title="REPETITION CONTROL"
          subtitle="DAMPENING REPEATED TOKEN PROBABILITIES"
          accent={REP_C.cyan}
        />

        {/* LLM Pipeline Penalty Dampener Diagram */}
        <HoloPanel3D
          accent={REP_C.indigo}
          glow={voiceSec < 9.0}
          style={{
            width: "100%",
            padding: "24px 24px",
            opacity: interpolate(pipeEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(pipeEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 18,
            }}
          >
            <span
              style={{
                fontFamily: REP_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: REP_C.indigoBright,
              }}
            >
              LLM DECODING PIPELINE
            </span>
            <PillTag text="TOKEN FILTER" accent={REP_C.emerald} />
          </div>

          {/* 3-Node Horizontal Pipeline */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1.25fr auto 1fr",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                padding: "18px 12px",
                borderRadius: 16,
                background: "rgba(15, 23, 42, 0.85)",
                border: `1.5px solid ${REP_C.crimson}77`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 13,
                  color: REP_C.crimsonBright,
                  fontWeight: 700,
                }}
              >
                RAW LOGITS
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 22,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 6,
                }}
              >
                Repeat Loop
              </div>
            </div>

            <div
              style={{
                fontFamily: REP_MONO,
                fontSize: 24,
                fontWeight: 700,
                color: REP_C.amber,
                opacity: 0.55 + 0.45 * Math.sin(pulsePos * Math.PI * 2),
              }}
            >
              →
            </div>

            <div
              style={{
                padding: "20px 14px",
                borderRadius: 18,
                background: `linear-gradient(135deg, ${REP_C.amber}26, ${REP_C.cyan}26)`,
                border: `2px solid ${REP_C.amberBright}`,
                boxShadow: `0 0 28px ${REP_C.amberGlow}`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 13,
                  color: REP_C.amberBright,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                }}
              >
                PENALTY GATE
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 24,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 4,
                }}
              >
                Dampen Score
              </div>
            </div>

            <div
              style={{
                fontFamily: REP_MONO,
                fontSize: 24,
                fontWeight: 700,
                color: REP_C.emerald,
                opacity: 0.55 + 0.45 * Math.cos(pulsePos * Math.PI * 2),
              }}
            >
              →
            </div>

            <div
              style={{
                padding: "18px 12px",
                borderRadius: 16,
                background: "rgba(15, 23, 42, 0.85)",
                border: `1.5px solid ${REP_C.emerald}88`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 13,
                  color: REP_C.emeraldBright,
                  fontWeight: 700,
                }}
              >
                OUTPUT
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 22,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 6,
                }}
              >
                Fresh Words
              </div>
            </div>
          </div>
        </HoloPanel3D>

        {/* Two Core Parameters Header */}
        <div
          style={{
            fontFamily: REP_MONO,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: REP_C.textMuted,
            opacity: interpolate(freqEnter, [0, 1], [0, 1]),
          }}
        >
          TWO CORE PARAMETERS
        </div>

        {/* Pillar 1: Frequency Penalty */}
        <HoloPanel3D
          accent={REP_C.amber}
          glow={isFreqHighlight}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(freqEnter, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(freqEnter, [0, 1], [-36, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: REP_C.amberBright,
                }}
              >
                PARAMETER 01 · COUNT-BASED
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 40,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 4,
                }}
              >
                Frequency Penalty
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 16,
                  color: REP_C.textMuted,
                  marginTop: 6,
                }}
              >
                Scales penalty by how many times a token appeared
              </div>
            </div>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 20,
                background: `${REP_C.amber}24`,
                border: `2px solid ${REP_C.amber}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: REP_MONO,
                fontSize: 26,
                fontWeight: 700,
                color: REP_C.amberBright,
                flexShrink: 0,
              }}
            >
              1×2×
            </div>
          </div>
        </HoloPanel3D>

        {/* Pillar 2: Presence Penalty */}
        <HoloPanel3D
          accent={REP_C.cyan}
          glow={isPresHighlight}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(presEnter, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(presEnter, [0, 1], [36, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: REP_C.cyanBright,
                }}
              >
                PARAMETER 02 · BINARY GATE
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 40,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 4,
                }}
              >
                Presence Penalty
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 16,
                  color: REP_C.textMuted,
                  marginTop: 6,
                }}
              >
                Applies flat penalty if token appeared at least once
              </div>
            </div>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 20,
                background: `${REP_C.cyan}24`,
                border: `2px solid ${REP_C.cyan}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: REP_MONO,
                fontSize: 26,
                fontWeight: 700,
                color: REP_C.cyanBright,
                flexShrink: 0,
              }}
            >
              0 / 1
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

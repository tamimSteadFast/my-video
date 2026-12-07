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
  { atSec: 3.4, type: "click", volume: 0.26 },
  { atSec: 8.6, type: "chime", volume: 0.28 },
];

export const Scene05FreqVsPresence: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useRepVoice("scene5");

  const freqEnter = spring({
    frame: Math.max(0, frame - Math.round(2.8 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const presEnter = spring({
    frame: Math.max(0, frame - Math.round(8.2 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const isFreqFocus = voiceSec >= 2.8 && voiceSec < 8.2;
  const isPresFocus = voiceSec >= 8.2;

  return (
    <SceneFrame
      sceneId="scene5"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[12, 0]}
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
          badge="KEY DIFFERENCE"
          title="FREQUENCY vs PRESENCE"
          subtitle="USAGE COUNT  vs  BINARY PRESENCE"
          accent={REP_C.amber}
        />

        {/* Top Card: Frequency Penalty */}
        <HoloPanel3D
          accent={REP_C.amber}
          glow={isFreqFocus}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(freqEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(freqEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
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
                DEPENDS ON USAGE COUNT
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 38,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 2,
                }}
              >
                Frequency Penalty
              </div>
            </div>
            <PillTag text="1× → 2× → 3×" accent={REP_C.amber} />
          </div>

          {/* Mini Staircase Curve */}
          <div
            style={{
              padding: "14px 16px",
              borderRadius: 16,
              background: "rgba(4, 7, 18, 0.78)",
              border: `1px solid ${REP_C.amber}44`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <svg width="240" height="84" viewBox="0 0 240 84">
              <path
                d="M 14 14 L 68 14 L 68 34 L 124 34 L 124 54 L 180 54 L 180 72 L 226 72"
                fill="none"
                stroke={REP_C.amberBright}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={68} cy={34} r={5} fill={REP_C.amber} />
              <circle cx={124} cy={54} r={5} fill={REP_C.amber} />
              <circle cx={180} cy={72} r={5} fill={REP_C.crimson} />
            </svg>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: REP_C.amberBright,
                }}
              >
                PROPORTIONAL DECAY
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 15,
                  color: REP_C.textMuted,
                  marginTop: 6,
                  lineHeight: 1.4,
                }}
              >
                More repeats = Stronger penalty every time
              </div>
            </div>
          </div>
        </HoloPanel3D>

        {/* Central VS Medallion */}
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `linear-gradient(135deg, ${REP_C.amber}, ${REP_C.cyan})`,
            boxShadow: `0 0 34px ${REP_C.amberGlow}`,
            fontFamily: REP_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: "#040712",
          }}
        >
          VS
        </div>

        {/* Bottom Card: Presence Penalty */}
        <HoloPanel3D
          accent={REP_C.cyan}
          glow={isPresFocus}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(presEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(presEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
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
                DEPENDS ON PRIOR PRESENCE
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 38,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 2,
                }}
              >
                Presence Penalty
              </div>
            </div>
            <PillTag text="SEEN? 0 / 1" accent={REP_C.cyan} />
          </div>

          {/* Mini Flat Step Curve */}
          <div
            style={{
              padding: "14px 16px",
              borderRadius: 16,
              background: "rgba(4, 7, 18, 0.78)",
              border: `1px solid ${REP_C.cyan}44`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <svg width="240" height="84" viewBox="0 0 240 84">
              <path
                d="M 14 16 L 68 16 L 68 64 L 226 64"
                fill="none"
                stroke={REP_C.cyanBright}
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx={68} cy={64} r={5} fill={REP_C.cyan} />
              <circle cx={148} cy={64} r={5} fill={REP_C.cyan} />
              <circle cx={214} cy={64} r={5} fill={REP_C.cyan} />
            </svg>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: REP_C.cyanBright,
                }}
              >
                FLAT ONE-TIME STEP
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 15,
                  color: REP_C.textMuted,
                  marginTop: 6,
                  lineHeight: 1.4,
                }}
              >
                Seen 1× or 10× = Exact same penalty
              </div>
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

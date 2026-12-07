import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTopPVoice,
} from "../components/TopPPrimitives3D";
import { TOPP_C, TOPP_DISPLAY, TOPP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 2.6, type: "pop", volume: 0.26 },
  { atSec: 7.4, type: "chime", volume: 0.3 },
];

export const Scene09OutroQuestion: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene9");

  const pollEnter = spring({
    frame: Math.max(0, frame - Math.round(1.8 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - Math.round(6.6 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const outroEnter = spring({
    frame: Math.max(0, frame - Math.round(8.8 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const pulse = 1 + Math.sin(frame * 0.14) * 0.03;

  return (
    <SceneFrame
      sceneId="scene9"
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
          padding: "16px 0",
        }}
      >
        <SceneTitleBlock
          badge="QUICK QUIZ · YOUR TURN"
          title="QUESTION FOR YOU"
          subtitle="DROP YOUR ANSWER IN THE COMMENTS"
          accent={TOPP_C.magenta}
        />

        {/* Interactive Poll Card */}
        <HoloPanel3D
          accent={TOPP_C.violet}
          glow
          style={{
            width: "100%",
            padding: "30px 28px",
            opacity: interpolate(pollEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(pollEnter, [0, 1], [26, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TOPP_DISPLAY,
              fontSize: 38,
              fontWeight: 700,
              lineHeight: 1.2,
              color: TOPP_C.text,
              textAlign: "center",
              marginBottom: 26,
            }}
          >
            Which Sampling Strategy is More{" "}
            <span style={{ color: TOPP_C.magentaBright }}>Flexible</span>?
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginBottom: 24,
            }}
          >
            <div
              style={{
                padding: "22px 18px",
                borderRadius: 20,
                background: `${TOPP_C.cyan}1A`,
                border: `2px solid ${TOPP_C.cyan}88`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOPP_C.cyanBright,
                  marginBottom: 6,
                }}
              >
                OPTION A
              </div>
              <div
                style={{
                  fontFamily: TOPP_DISPLAY,
                  fontSize: 36,
                  fontWeight: 700,
                  color: TOPP_C.text,
                }}
              >
                TOP-K
              </div>
              <div
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 14,
                  color: TOPP_C.textMuted,
                  marginTop: 4,
                }}
              >
                Fixed K Tokens
              </div>
            </div>

            <div
              style={{
                padding: "22px 18px",
                borderRadius: 20,
                background: `${TOPP_C.magenta}1A`,
                border: `2px solid ${TOPP_C.magenta}88`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOPP_C.magentaBright,
                  marginBottom: 6,
                }}
              >
                OPTION B
              </div>
              <div
                style={{
                  fontFamily: TOPP_DISPLAY,
                  fontSize: 36,
                  fontWeight: 700,
                  color: TOPP_C.text,
                }}
              >
                TOP-P
              </div>
              <div
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 14,
                  color: TOPP_C.textMuted,
                  marginTop: 4,
                }}
              >
                Nucleus Probability
              </div>
            </div>
          </div>

          {/* Pulsing Comment CTA */}
          <div
            style={{
              width: "100%",
              padding: "16px 22px",
              borderRadius: 16,
              background: `linear-gradient(90deg, ${TOPP_C.violet}, ${TOPP_C.magenta})`,
              boxShadow: `0 0 32px ${TOPP_C.magentaGlow}`,
              textAlign: "center",
              fontFamily: TOPP_MONO,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: TOPP_C.text,
              opacity: interpolate(ctaEnter, [0, 1], [0, 1]),
              transform: `scale(${(interpolate(ctaEnter, [0, 1], [0.9, 1]) * pulse).toFixed(4)})`,
            }}
          >
            COMMENT YOUR ANSWER BELOW ↓
          </div>
        </HoloPanel3D>

        {/* Series Outro Banner */}
        <HoloPanel3D
          accent={TOPP_C.emerald}
          glow={voiceSec >= 8.8}
          style={{
            width: "100%",
            padding: "22px 26px",
            opacity: interpolate(outroEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(outroEnter, [0, 1], [22, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TOPP_C.emeraldBright,
              }}
            >
              AI ENGINEERING SERIES
            </div>
            <div
              style={{
                fontFamily: TOPP_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: TOPP_C.text,
                marginTop: 4,
              }}
            >
              Lesson 11 Complete · See You Next!
            </div>
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 14,
              background: `${TOPP_C.emerald}24`,
              border: `1.5px solid ${TOPP_C.emerald}`,
              fontFamily: TOPP_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: TOPP_C.emeraldBright,
            }}
          >
            NEXT →
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

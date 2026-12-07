import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  SPRING_LASER,
  SceneFrame,
  SceneTitleBlock,
  TokenProbBar,
  useTopPVoice,
} from "../components/TopPPrimitives3D";
import { TOPP_C, TOPP_CANDIDATES, TOPP_DISPLAY, TOPP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 3.1, type: "pop", volume: 0.24 },
  { atSec: 5.5, type: "pop", volume: 0.24 },
  { atSec: 7.4, type: "pop", volume: 0.24 },
  { atSec: 9.4, type: "pop", volume: 0.24 },
  { atSec: 12.6, type: "chime", volume: 0.3 },
];

export const Scene03TokenProbabilities: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene3");

  const dialEnter = spring({
    frame: Math.max(0, frame - Math.round(12.2 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const sliderValue = interpolate(
    voiceSec,
    [12.2, 14.0],
    [0.15, 0.7],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const isLocked = voiceSec >= 13.8;

  const tokenDelays = [2.8, 5.2, 7.2, 9.2, 10.6];

  return (
    <SceneFrame
      sceneId="scene3"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[14, 0]}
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
          badge="LIVE EXAMPLE · PROBABILITY DISTRIBUTION"
          title="NEXT TOKEN SCORES"
          subtitle="MODEL OUTPUT BEFORE FILTERING"
          accent={TOPP_C.cyan}
        />

        {/* Ranked Probability Bars */}
        <HoloPanel3D
          accent={TOPP_C.cyan}
          glow={!isLocked}
          style={{
            width: "100%",
            padding: "22px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <span
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOPP_C.cyanBright,
              }}
            >
              SORTED BY PROBABILITY (DESC)
            </span>
            <span
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: TOPP_C.textMuted,
              }}
            >
              TOTAL = 100%
            </span>
          </div>

          {TOPP_CANDIDATES.map((tok, i) => (
            <TokenProbBar
              key={tok.label}
              rank={tok.rank}
              label={tok.label}
              percent={tok.rawProb}
              maxPercent={46}
              color={tok.color}
              status={tok.rank === 5 ? "excluded" : "active"}
              delayFrames={Math.round(tokenDelays[i] * fps)}
            />
          ))}
        </HoloPanel3D>

        {/* Interactive Top-P = 0.70 Parameter Lock */}
        <HoloPanel3D
          accent={TOPP_C.amber}
          glow={isLocked}
          style={{
            width: "100%",
            padding: "22px 26px",
            opacity: interpolate(dialEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(dialEnter, [0, 1], [28, 0])}px)`,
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
                  fontFamily: TOPP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TOPP_C.amberBright,
                }}
              >
                SET SAMPLING THRESHOLD
              </div>
              <div
                style={{
                  fontFamily: TOPP_DISPLAY,
                  fontSize: 30,
                  fontWeight: 700,
                  color: TOPP_C.text,
                }}
              >
                top_p = {sliderValue.toFixed(2)}
              </div>
            </div>
            <div
              style={{
                padding: "10px 20px",
                borderRadius: 16,
                background: `${TOPP_C.amber}24`,
                border: `2px solid ${TOPP_C.amber}`,
                boxShadow: isLocked ? `0 0 28px ${TOPP_C.amberGlow}` : "none",
                fontFamily: TOPP_MONO,
                fontSize: 28,
                fontWeight: 700,
                color: TOPP_C.amberBright,
              }}
            >
              {Math.round(sliderValue * 100)}%
            </div>
          </div>

          {/* Animated Slider Bar */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 16,
              borderRadius: 999,
              background: "rgba(148, 163, 184, 0.16)",
              overflow: "visible",
            }}
          >
            <div
              style={{
                width: `${(sliderValue * 100).toFixed(1)}%`,
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${TOPP_C.violet}, ${TOPP_C.amber})`,
                boxShadow: `0 0 20px ${TOPP_C.amberGlow}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: `${(sliderValue * 100).toFixed(1)}%`,
                transform: "translate(-50%, -50%)",
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: TOPP_C.text,
                border: `4px solid ${TOPP_C.amber}`,
                boxShadow: `0 0 22px ${TOPP_C.amber}`,
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 10,
              fontFamily: TOPP_MONO,
              fontSize: 14,
              fontWeight: 600,
              color: TOPP_C.textDim,
            }}
          >
            <span>0.00</span>
            <span>0.50</span>
            <span style={{ color: TOPP_C.amberBright, fontWeight: 700 }}>0.70 TARGET</span>
            <span>1.00</span>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

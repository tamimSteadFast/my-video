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
  useRepVoice,
} from "../components/RepetitionPrimitives3D";
import { REP_C, REP_DISPLAY, REP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.5, type: "click", volume: 0.26 },
  { atSec: 10.6, type: "pop", volume: 0.28 },
  { atSec: 13.8, type: "chime", volume: 0.3 },
];

export const Scene04PresencePenalty: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useRepVoice("scene4");

  const gateEnter = spring({
    frame: Math.max(0, frame - Math.round(0.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const proofEnter = spring({
    frame: Math.max(0, frame - Math.round(10.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const lockEnter = spring({
    frame: Math.max(0, frame - Math.round(13.4 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isSeenActive = voiceSec >= 4.4;
  const isProofActive = voiceSec >= 10.4;

  // Animated tracker gliding along the flat step plateau (from 1x to 10x)
  const flatGlide = interpolate(voiceSec, [4.6, 8.0, 12.0, 16.0], [60, 230, 480, 670], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flatY = flatGlide < 180 ? 52 : 148;

  return (
    <SceneFrame
      sceneId="scene4"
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
          badge="PARAMETER 02 · DEEP DIVE"
          title="PRESENCE PENALTY"
          subtitle="IGNORES COUNT · CHECKS ONLY PRESENCE"
          accent={REP_C.cyan}
        />

        {/* Binary Gate Card */}
        <HoloPanel3D
          accent={REP_C.cyan}
          glow={!isProofActive}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(gateEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(gateEnter, [0, 1], [24, 0])}px)`,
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
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: REP_C.cyanBright,
              }}
            >
              BINARY PRESENCE CHECK
            </span>
            <PillTag text="SEEN BEFORE?" accent={REP_C.cyan} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            <div
              style={{
                padding: "18px 16px",
                borderRadius: 18,
                background: !isSeenActive
                  ? `${REP_C.emerald}20`
                  : "rgba(15, 23, 42, 0.55)",
                border: `1.5px solid ${!isSeenActive ? REP_C.emerald : REP_C.borderSubtle}`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: !isSeenActive ? REP_C.emeraldBright : REP_C.textDim,
                }}
              >
                NO (0 TIMES)
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 34,
                  fontWeight: 700,
                  color: !isSeenActive ? REP_C.text : REP_C.textDim,
                  marginTop: 6,
                }}
              >
                0.00
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 13,
                  color: REP_C.textMuted,
                  marginTop: 4,
                }}
              >
                NO PENALTY
              </div>
            </div>

            <div
              style={{
                padding: "18px 16px",
                borderRadius: 18,
                background: isSeenActive
                  ? `${REP_C.cyan}26`
                  : "rgba(15, 23, 42, 0.55)",
                border: `2px solid ${isSeenActive ? REP_C.cyanBright : REP_C.borderSubtle}`,
                boxShadow: isSeenActive ? `0 0 28px ${REP_C.cyanGlow}` : "none",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: isSeenActive ? REP_C.cyanBright : REP_C.textDim,
                }}
              >
                YES (≥ 1 TIME)
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 34,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 6,
                }}
              >
                -0.60
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 13,
                  color: REP_C.cyanBright,
                  marginTop: 4,
                }}
              >
                FLAT ONE-TIME PENALTY
              </div>
            </div>
          </div>

          {/* Flat Step-Function SVG */}
          <svg
            width="100%"
            viewBox="0 0 760 190"
            style={{ display: "block", marginTop: 18 }}
          >
            {[52, 100, 148].map((y) => (
              <line
                key={y}
                x1={30}
                y1={y}
                x2={730}
                y2={y}
                stroke="rgba(148, 163, 184, 0.14)"
                strokeDasharray="6 6"
              />
            ))}

            {/* Flat Step Function Path */}
            <path
              d="M 50 52 L 180 52 L 180 148 L 700 148"
              fill="none"
              stroke={REP_C.cyanBright}
              strokeWidth={5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Axis Labels */}
            <text x={80} y={180} fill={REP_C.textMuted} fontFamily={REP_MONO} fontSize={16} fontWeight={700}>
              0×
            </text>
            <text x={230} y={180} fill={REP_C.cyanBright} fontFamily={REP_MONO} fontSize={16} fontWeight={700}>
              1×
            </text>
            <text x={450} y={180} fill={REP_C.cyanBright} fontFamily={REP_MONO} fontSize={16} fontWeight={700}>
              5×
            </text>
            <text x={665} y={180} fill={REP_C.cyanBright} fontFamily={REP_MONO} fontSize={16} fontWeight={700}>
              10×
            </text>

            {/* Flat label */}
            <text
              x={445}
              y={130}
              textAnchor="middle"
              fill={REP_C.cyanBright}
              fontFamily={REP_MONO}
              fontSize={16}
              fontWeight={700}
            >
              FLAT PLATEAU (CONSTANT -0.60)
            </text>

            {/* Live Tracker */}
            <circle cx={flatGlide} cy={flatY} r={16} fill={REP_C.cyanGlow} />
            <circle cx={flatGlide} cy={flatY} r={7} fill="#FFFFFF" />
          </svg>
        </HoloPanel3D>

        {/* Dramatic Proof: 1x vs 10x = EXACT SAME PENALTY */}
        <HoloPanel3D
          accent={REP_C.cyan}
          glow={isProofActive}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(proofEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(proofEnter, [0, 1], [26, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                padding: "20px 14px",
                borderRadius: 18,
                background: "rgba(6, 182, 212, 0.12)",
                border: `1.5px solid ${REP_C.cyan}`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: REP_C.cyanBright,
                }}
              >
                USED ONCE
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 44,
                  fontWeight: 700,
                  color: REP_C.text,
                  lineHeight: 1.1,
                  marginTop: 4,
                }}
              >
                1×
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 24,
                  fontWeight: 700,
                  color: REP_C.cyanBright,
                  marginTop: 8,
                }}
              >
                −0.60
              </div>
            </div>

            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${REP_C.cyan}, ${REP_C.emerald})`,
                boxShadow: `0 0 28px ${REP_C.cyanGlow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: REP_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: "#040712",
                transform: `scale(${interpolate(lockEnter, [0, 1], [0.75, 1])})`,
              }}
            >
              =
            </div>

            <div
              style={{
                padding: "20px 14px",
                borderRadius: 18,
                background: "rgba(6, 182, 212, 0.12)",
                border: `1.5px solid ${REP_C.cyan}`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: REP_C.cyanBright,
                }}
              >
                USED TEN TIMES
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 44,
                  fontWeight: 700,
                  color: REP_C.text,
                  lineHeight: 1.1,
                  marginTop: 4,
                }}
              >
                10×
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 24,
                  fontWeight: 700,
                  color: REP_C.cyanBright,
                  marginTop: 8,
                }}
              >
                −0.60
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 16,
              padding: "10px 16px",
              borderRadius: 12,
              background: `${REP_C.cyan}1A`,
              border: `1px solid ${REP_C.cyan}55`,
              textAlign: "center",
              fontFamily: REP_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: REP_C.cyanBright,
              opacity: interpolate(lockEnter, [0, 1], [0, 1]),
            }}
          >
            EXACT SAME PRESENCE PENALTY APPLIED
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

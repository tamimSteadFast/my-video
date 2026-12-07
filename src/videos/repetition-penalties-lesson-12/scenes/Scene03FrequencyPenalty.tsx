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
  { atSec: 3.4, type: "click", volume: 0.24 },
  { atSec: 5.4, type: "click", volume: 0.25 },
  { atSec: 7.4, type: "click", volume: 0.26 },
  { atSec: 9.4, type: "pop", volume: 0.28 },
];

const STEPS = [
  { count: 0, prob: 42, penalty: "0.00", label: "FRESH" },
  { count: 1, prob: 30, penalty: "-0.30", label: "USED 1×" },
  { count: 2, prob: 18, penalty: "-0.60", label: "USED 2×" },
  { count: 3, prob: 7, penalty: "-0.90", label: "USED 3×" },
] as const;

export const Scene03FrequencyPenalty: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useRepVoice("scene3");

  const cardEnter = spring({
    frame: Math.max(0, frame - Math.round(0.5 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const chartEnter = spring({
    frame: Math.max(0, frame - Math.round(2.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  // Smooth step progression synced with voiceover: 0 -> 1 -> 2 -> 3
  const stepFloat = interpolate(
    voiceSec,
    [1.8, 3.6, 5.6, 7.6, 9.6],
    [0, 1, 2, 3, 3],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const activeIdx = Math.min(3, Math.floor(stepFloat + 0.15));
  const currentProb = interpolate(stepFloat, [0, 1, 2, 3], [42, 30, 18, 7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentPenalty = interpolate(stepFloat, [0, 1, 2, 3], [0, 0.3, 0.6, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const probBarColor =
    activeIdx === 0
      ? REP_C.emerald
      : activeIdx === 1
        ? REP_C.amberBright
        : activeIdx === 2
          ? REP_C.amber
          : REP_C.crimson;

  // SVG Staircase coordinates (width 760, height 210)
  const stairPoints = [
    { x: 60, y: 38, count: "0×", prob: "42%" },
    { x: 260, y: 84, count: "1×", prob: "30%" },
    { x: 460, y: 132, count: "2×", prob: "18%" },
    { x: 660, y: 176, count: "3×", prob: "7%" },
  ];

  const dotX = interpolate(stepFloat, [0, 1, 2, 3], [60, 260, 460, 660]);
  const dotY = interpolate(stepFloat, [0, 1, 2, 3], [38, 84, 132, 176]);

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
          badge="PARAMETER 01 · DEEP DIVE"
          title="FREQUENCY PENALTY"
          subtitle="PENALTY SCALES WITH USAGE COUNT"
          accent={REP_C.amber}
        />

        {/* Live Token Telemetry Card */}
        <HoloPanel3D
          accent={REP_C.amber}
          glow
          style={{
            width: "100%",
            padding: "26px 26px",
            opacity: interpolate(cardEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(cardEnter, [0, 1], [24, 0])}px)`,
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
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  padding: "8px 18px",
                  borderRadius: 14,
                  background: `${REP_C.amber}24`,
                  border: `2px solid ${REP_C.amber}`,
                  fontFamily: REP_MONO,
                  fontSize: 28,
                  fontWeight: 700,
                  color: REP_C.amberBright,
                }}
              >
                &quot;AI&quot;
              </span>
              <div>
                <div
                  style={{
                    fontFamily: REP_MONO,
                    fontSize: 13,
                    color: REP_C.textDim,
                    letterSpacing: "0.12em",
                  }}
                >
                  TRACKED TOKEN
                </div>
                <div
                  style={{
                    fontFamily: REP_DISPLAY,
                    fontSize: 24,
                    fontWeight: 700,
                    color: REP_C.text,
                  }}
                >
                  Usage Count: {activeIdx}×
                </div>
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 13,
                  color: REP_C.textDim,
                  letterSpacing: "0.12em",
                }}
              >
                APPLIED PENALTY
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 32,
                  fontWeight: 700,
                  color: activeIdx >= 2 ? REP_C.crimsonBright : REP_C.amberBright,
                }}
              >
                -{currentPenalty.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Probability Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 10,
              fontFamily: REP_MONO,
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            <span style={{ color: REP_C.textMuted }}>NEXT-TOKEN PROBABILITY</span>
            <span style={{ color: probBarColor }}>{Math.round(currentProb)}%</span>
          </div>

          <div
            style={{
              width: "100%",
              height: 28,
              borderRadius: 999,
              background: "rgba(15, 23, 42, 0.9)",
              border: `1px solid ${REP_C.borderSubtle}`,
              overflow: "hidden",
              padding: 4,
            }}
          >
            <div
              style={{
                width: `${(currentProb / 50) * 100}%`,
                height: "100%",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${probBarColor}, ${REP_C.amberBright})`,
                boxShadow: `0 0 22px ${probBarColor}88`,
              }}
            />
          </div>

          {/* Count Stepper Pills */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 10,
              marginTop: 18,
            }}
          >
            {STEPS.map((st, idx) => {
              const isCurrent = idx === activeIdx;
              const isPast = idx < activeIdx;
              return (
                <div
                  key={st.count}
                  style={{
                    padding: "12px 8px",
                    borderRadius: 14,
                    background: isCurrent
                      ? `${REP_C.amber}28`
                      : isPast
                        ? "rgba(15, 23, 42, 0.72)"
                        : "rgba(15, 23, 42, 0.4)",
                    border: `1.5px solid ${
                      isCurrent ? REP_C.amberBright : isPast ? `${REP_C.amber}55` : REP_C.borderSubtle
                    }`,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: REP_MONO,
                      fontSize: 14,
                      fontWeight: 700,
                      color: isCurrent ? REP_C.amberBright : REP_C.textMuted,
                    }}
                  >
                    {st.label}
                  </div>
                  <div
                    style={{
                      fontFamily: REP_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: isCurrent ? REP_C.text : REP_C.textDim,
                      marginTop: 4,
                    }}
                  >
                    {st.prob}%
                  </div>
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Proportional Staircase Curve SVG */}
        <HoloPanel3D
          accent={REP_C.amber}
          style={{
            width: "100%",
            padding: "22px 24px",
            opacity: interpolate(chartEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(chartEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontFamily: REP_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: REP_C.amberBright,
              }}
            >
              STAIRCASE PROBABILITY DECAY
            </span>
            <PillTag text="SCORE − (COUNT × α)" accent={REP_C.amber} />
          </div>

          <svg width="100%" viewBox="0 0 760 220" style={{ display: "block" }}>
            {/* Grid lines */}
            {[40, 90, 140, 185].map((y) => (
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

            {/* Stepped Staircase Path */}
            <path
              d="M 60 38 L 260 38 L 260 84 L 460 84 L 460 132 L 660 132 L 660 176 L 720 176"
              fill="none"
              stroke={REP_C.amber}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.4}
            />

            {/* Diagonal linear trend line */}
            <line
              x1={60}
              y1={38}
              x2={dotX}
              y2={dotY}
              stroke={REP_C.amberBright}
              strokeWidth={4.5}
              strokeLinecap="round"
            />

            {/* Step Nodes */}
            {stairPoints.map((pt, i) => (
              <g key={pt.count}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={i === activeIdx ? 11 : 7}
                  fill={i <= activeIdx ? REP_C.amberBright : REP_C.slate}
                  stroke={REP_C.amber}
                  strokeWidth={3}
                />
                <text
                  x={pt.x}
                  y={212}
                  textAnchor="middle"
                  fill={i === activeIdx ? REP_C.amberBright : REP_C.textMuted}
                  fontFamily={REP_MONO}
                  fontSize={18}
                  fontWeight={700}
                >
                  {pt.count}
                </text>
              </g>
            ))}

            {/* Live Moving Tracker Halo */}
            <circle cx={dotX} cy={dotY} r={18} fill={REP_C.amberGlow} />
            <circle cx={dotX} cy={dotY} r={8} fill="#FFFFFF" />
          </svg>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

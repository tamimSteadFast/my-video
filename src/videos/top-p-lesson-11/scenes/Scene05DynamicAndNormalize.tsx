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
import { TOPP_C, TOPP_CANDIDATES, TOPP_DISPLAY, TOPP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 2.6, type: "pop", volume: 0.24 },
  { atSec: 5.0, type: "pop", volume: 0.24 },
  { atSec: 8.8, type: "riser", volume: 0.22 },
  { atSec: 12.2, type: "chime", volume: 0.3 },
];

const SHARP_DIST = [
  { label: "Paris", pct: 78, kept: true },
  { label: "Lyon", pct: 10, kept: false },
  { label: "Nice", pct: 7, kept: false },
  { label: "Rome", pct: 5, kept: false },
] as const;

const FLAT_DIST = [
  { label: "bright", pct: 24, kept: true },
  { label: "wild", pct: 20, kept: true },
  { label: "bold", pct: 16, kept: true },
  { label: "calm", pct: 14, kept: true },
] as const;

export const Scene05DynamicAndNormalize: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene5");

  const dynamicEnter = spring({
    frame: Math.max(0, frame - Math.round(1.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const normEnter = spring({
    frame: Math.max(0, frame - Math.round(8.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const normProgress = interpolate(
    voiceSec,
    [9.4, 11.4],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const sampleLock = spring({
    frame: Math.max(0, frame - Math.round(12.2 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isSampled = voiceSec >= 12.2;
  const keptThree = TOPP_CANDIDATES.slice(0, 3);
  const pickedIndex = 1; // "Technology" — reinforces weighted sampling isn't always #1

  return (
    <SceneFrame
      sceneId="scene5"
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
          padding: "12px 0",
        }}
      >
        <SceneTitleBlock
          badge="WHY TOP-P IS SPECIAL"
          title="DYNAMIC & NORMALIZED"
          subtitle="ADAPTIVE POOL SIZE → RE-SCALE → SAMPLE"
          accent={TOPP_C.violet}
        />

        {/* ACT A: Dynamic Candidate Count (Sharp vs Flat) */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            opacity: interpolate(dynamicEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(dynamicEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          {/* Confident / Sharp Distribution */}
          <HoloPanel3D
            accent={TOPP_C.emerald}
            glow={voiceSec >= 2.2 && voiceSec < 8.6}
            style={{ padding: "18px 18px" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOPP_C.emeraldBright,
                }}
              >
                CONFIDENT
              </span>
              <span
                style={{
                  padding: "3px 10px",
                  borderRadius: 999,
                  background: `${TOPP_C.emerald}26`,
                  border: `1px solid ${TOPP_C.emerald}`,
                  fontFamily: TOPP_MONO,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOPP_C.emeraldBright,
                }}
              >
                1 TOKEN
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {SHARP_DIST.map((item) => (
                <div
                  key={item.label}
                  style={{
                    opacity: item.kept ? 1 : 0.35,
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TOPP_MONO,
                      fontSize: 15,
                      color: item.kept ? TOPP_C.text : TOPP_C.textDim,
                    }}
                  >
                    <span>{item.label}</span>
                    <span>{item.pct}%</span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 999,
                      background: "rgba(148,163,184,0.14)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${item.pct}%`,
                        height: "100%",
                        background: item.kept ? TOPP_C.emerald : TOPP_C.textDim,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </HoloPanel3D>

          {/* Uncertain / Flat Distribution */}
          <HoloPanel3D
            accent={TOPP_C.violet}
            glow={voiceSec >= 4.6 && voiceSec < 8.6}
            style={{ padding: "18px 18px" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOPP_C.violetBright,
                }}
              >
                UNCERTAIN
              </span>
              <span
                style={{
                  padding: "3px 10px",
                  borderRadius: 999,
                  background: `${TOPP_C.violet}26`,
                  border: `1px solid ${TOPP_C.violet}`,
                  fontFamily: TOPP_MONO,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOPP_C.violetBright,
                }}
              >
                4 TOKENS
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {FLAT_DIST.map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TOPP_MONO,
                      fontSize: 15,
                      color: TOPP_C.text,
                    }}
                  >
                    <span>{item.label}</span>
                    <span>{item.pct}%</span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 999,
                      background: "rgba(148,163,184,0.14)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${item.pct * 3}%`,
                        height: "100%",
                        background: TOPP_C.violet,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </HoloPanel3D>
        </div>

        {/* ACT B: Probability Normalization & Weighted Sample */}
        <HoloPanel3D
          accent={isSampled ? TOPP_C.emerald : TOPP_C.cyan}
          glow={voiceSec >= 8.8}
          style={{
            width: "100%",
            padding: "22px 24px",
            opacity: interpolate(normEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(normEnter, [0, 1], [28, 0])}px)`,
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
                fontFamily: TOPP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOPP_C.cyanBright,
              }}
            >
              RE-NORMALIZE TO 100%
            </span>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                background: `${TOPP_C.emerald}22`,
                border: `1px solid ${TOPP_C.emerald}66`,
                fontFamily: TOPP_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: TOPP_C.emeraldBright,
              }}
            >
              SUM: {Math.round(interpolate(normProgress, [0, 1], [80, 100]))}%
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {keptThree.map((tok, idx) => {
              const curPct = interpolate(
                normProgress,
                [0, 1],
                [tok.rawProb, tok.normProb],
              );
              const isWinner = isSampled && idx === pickedIndex;

              return (
                <div
                  key={tok.label}
                  style={{
                    padding: "14px 18px",
                    borderRadius: 16,
                    background: isWinner ? `${tok.color}28` : "rgba(15, 23, 42, 0.72)",
                    border: `1.5px solid ${isWinner ? tok.color : `${tok.color}4A`}`,
                    boxShadow: isWinner ? `0 0 28px ${tok.color}44` : "none",
                    transform: isWinner
                      ? `scale(${interpolate(sampleLock, [0, 1], [1, 1.03])})`
                      : "none",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        style={{
                          fontFamily: TOPP_DISPLAY,
                          fontSize: 26,
                          fontWeight: 700,
                          color: TOPP_C.text,
                        }}
                      >
                        {tok.label}
                      </span>
                      {isWinner ? (
                        <span
                          style={{
                            padding: "3px 10px",
                            borderRadius: 8,
                            background: TOPP_C.emerald,
                            fontFamily: TOPP_MONO,
                            fontSize: 13,
                            fontWeight: 700,
                            color: "#030616",
                          }}
                        >
                          SAMPLED ✓
                        </span>
                      ) : null}
                    </div>
                    <span
                      style={{
                        fontFamily: TOPP_MONO,
                        fontSize: 24,
                        fontWeight: 700,
                        color: tok.color,
                      }}
                    >
                      {curPct.toFixed(curPct % 1 === 0 ? 0 : 2)}%
                    </span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 10,
                      borderRadius: 999,
                      background: "rgba(148, 163, 184, 0.14)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${(curPct / 55) * 100}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: tok.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

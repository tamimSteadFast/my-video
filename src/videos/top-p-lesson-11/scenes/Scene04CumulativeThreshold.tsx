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
  { atSec: 5.2, type: "pop", volume: 0.26 },
  { atSec: 8.6, type: "pop", volume: 0.26 },
  { atSec: 11.8, type: "riser", volume: 0.24 },
  { atSec: 12.6, type: "chime", volume: 0.32 },
  { atSec: 16.0, type: "click", volume: 0.26 },
];

export const Scene04CumulativeThreshold: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene4");

  const step1 = spring({
    frame: Math.max(0, frame - Math.round(5.2 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });
  const step2 = spring({
    frame: Math.max(0, frame - Math.round(8.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });
  const step3 = spring({
    frame: Math.max(0, frame - Math.round(11.8 * fps)),
    fps,
    config: SPRING_LASER,
  });
  const lockGroup = spring({
    frame: Math.max(0, frame - Math.round(15.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const w1 = 40 * step1;
  const w2 = 25 * step2;
  const w3 = 15 * step3;
  const cumulative = w1 + w2 + w3;
  const crossed = voiceSec >= 12.2;

  const statusText = crossed
    ? "80% ≥ 70% · THRESHOLD CROSSED!"
    : voiceSec >= 8.6
      ? "65% < 70% · ADD NEXT TOKEN"
      : voiceSec >= 5.2
        ? "40% < 70% · KEEP ADDING"
        : "SUMMING FROM HIGHEST PROBABILITY...";

  const activeRows = TOPP_CANDIDATES.slice(0, 4);

  return (
    <SceneFrame
      sceneId="scene4"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.99, 1.02]}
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
          badge="STEP-BY-STEP · CUMULATIVE SUM"
          title="70% THRESHOLD"
          subtitle="ACCUMULATE UNTIL Σ P ≥ 0.70"
          accent={TOPP_C.amber}
        />

        {/* Stacked Cumulative Probability Gauge */}
        <HoloPanel3D
          accent={crossed ? TOPP_C.emerald : TOPP_C.amber}
          glow={crossed}
          style={{
            width: "100%",
            padding: "24px 26px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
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
                  color: TOPP_C.textMuted,
                }}
              >
                CUMULATIVE PROBABILITY
              </div>
              <div
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: crossed ? TOPP_C.emeraldBright : TOPP_C.amberBright,
                  marginTop: 4,
                }}
              >
                {statusText}
              </div>
            </div>
            <div
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 52,
                fontWeight: 700,
                color: crossed ? TOPP_C.emeraldBright : TOPP_C.text,
                textShadow: crossed ? `0 0 28px ${TOPP_C.emeraldGlow}` : "none",
              }}
            >
              {Math.round(cumulative)}%
            </div>
          </div>

          {/* Gauge Bar with 70% Laser Threshold */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 46,
              borderRadius: 14,
              background: "rgba(15, 23, 42, 0.86)",
              border: `1.5px solid ${TOPP_C.borderSubtle}`,
              overflow: "visible",
              marginTop: 22,
              marginBottom: 18,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 12,
                overflow: "hidden",
                display: "flex",
              }}
            >
              <div
                style={{
                  width: `${w1.toFixed(2)}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${TOPP_C.emerald}CC, ${TOPP_C.emerald})`,
                  borderRight: w1 > 1 ? "2px solid #030616" : "none",
                }}
              />
              <div
                style={{
                  width: `${w2.toFixed(2)}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${TOPP_C.cyan}CC, ${TOPP_C.cyan})`,
                  borderRight: w2 > 1 ? "2px solid #030616" : "none",
                }}
              />
              <div
                style={{
                  width: `${w3.toFixed(2)}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${TOPP_C.violet}CC, ${TOPP_C.violet})`,
                }}
              />
            </div>

            {/* 70% Threshold Laser Line */}
            <div
              style={{
                position: "absolute",
                left: "70%",
                top: -18,
                bottom: -14,
                width: 4,
                background: TOPP_C.amber,
                boxShadow: `0 0 22px ${TOPP_C.amber}`,
                borderRadius: 4,
                zIndex: 5,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: "70%",
                top: -42,
                transform: "translateX(-50%)",
                padding: "3px 10px",
                borderRadius: 8,
                background: TOPP_C.amber,
                fontFamily: TOPP_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: "#030616",
                whiteSpace: "nowrap",
              }}
            >
              TOP-P = 70%
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: TOPP_MONO,
              fontSize: 14,
              color: TOPP_C.textDim,
            }}
          >
            <span>0%</span>
            <span>40%</span>
            <span>65%</span>
            <span style={{ color: TOPP_C.amberBright, fontWeight: 700 }}>70%</span>
            <span>100%</span>
          </div>
        </HoloPanel3D>

        {/* Token-by-Token Accumulation List */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {activeRows.map((tok, idx) => {
            const isAdded =
              (idx === 0 && voiceSec >= 5.2) ||
              (idx === 1 && voiceSec >= 8.6) ||
              (idx === 2 && voiceSec >= 11.8);
            const isExcluded = idx === 3 && crossed;

            const badgeLabel = isExcluded
              ? "EXCLUDED"
              : idx === 0 && isAdded
                ? "SUM = 40%"
                : idx === 1 && isAdded
                  ? "SUM = 65%"
                  : idx === 2 && isAdded
                    ? "SUM = 80% ✓"
                    : "WAITING";

            return (
              <div
                key={tok.label}
                style={{
                  width: "100%",
                  padding: "16px 22px",
                  borderRadius: 18,
                  background: isExcluded
                    ? "rgba(244, 63, 94, 0.08)"
                    : isAdded
                      ? `${tok.color}1E`
                      : "rgba(9, 15, 42, 0.78)",
                  border: `1.5px solid ${
                    isExcluded
                      ? `${TOPP_C.rose}55`
                      : isAdded
                        ? tok.color
                        : TOPP_C.borderSubtle
                  }`,
                  boxShadow: isAdded ? `0 0 24px ${tok.color}2A` : "none",
                  opacity: isExcluded ? 0.45 : 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: isExcluded ? `${TOPP_C.rose}22` : `${tok.color}26`,
                      fontFamily: TOPP_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: isExcluded ? TOPP_C.roseBright : tok.color,
                    }}
                  >
                    {isExcluded ? "✕" : `#${tok.rank}`}
                  </span>
                  <span
                    style={{
                      fontFamily: TOPP_DISPLAY,
                      fontSize: 28,
                      fontWeight: 700,
                      color: isExcluded ? TOPP_C.textDim : TOPP_C.text,
                      textDecoration: isExcluded ? "line-through" : "none",
                    }}
                  >
                    {tok.label}
                  </span>
                  <span
                    style={{
                      fontFamily: TOPP_MONO,
                      fontSize: 20,
                      fontWeight: 600,
                      color: isExcluded ? TOPP_C.textDim : tok.color,
                    }}
                  >
                    +{tok.rawProb}%
                  </span>
                </div>

                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 10,
                    background: isExcluded
                      ? `${TOPP_C.rose}24`
                      : isAdded
                        ? `${tok.color}2A`
                        : "rgba(148, 163, 184, 0.12)",
                    fontFamily: TOPP_MONO,
                    fontSize: 16,
                    fontWeight: 700,
                    color: isExcluded
                      ? TOPP_C.roseBright
                      : isAdded
                        ? TOPP_C.text
                        : TOPP_C.textDim,
                  }}
                >
                  {badgeLabel}
                </span>
              </div>
            );
          })}
        </div>

        {/* Final Candidate Group Lock */}
        <HoloPanel3D
          accent={TOPP_C.emerald}
          glow={voiceSec >= 15.6}
          style={{
            width: "100%",
            padding: "20px 24px",
            opacity: interpolate(lockGroup, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(lockGroup, [0, 1], [22, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TOPP_C.emeraldBright,
              }}
            >
              NUCLEUS CANDIDATE GROUP
            </div>
            <div
              style={{
                fontFamily: TOPP_DISPLAY,
                fontSize: 26,
                fontWeight: 700,
                color: TOPP_C.text,
                marginTop: 2,
              }}
            >
              AI · Technology · Machine
            </div>
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 14,
              background: `${TOPP_C.emerald}26`,
              border: `1.5px solid ${TOPP_C.emerald}`,
              fontFamily: TOPP_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: TOPP_C.emeraldBright,
            }}
          >
            3 TOKENS KEPT
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

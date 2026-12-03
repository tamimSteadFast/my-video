import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTopKVoice,
} from "../components/TopKPrimitives3D";
import { TOPK_C, TOPK_CANDIDATES, TOPK_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 4.2, type: "riser", volume: 0.24 },
  { atSec: 7.4, type: "chime", volume: 0.3 },
];

const KEPT = TOPK_CANDIDATES.slice(0, 3);

export const Scene04Normalization: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopKVoice("scene4");

  const formulaEnter = spring({
    frame: Math.max(0, frame - Math.round(3.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  // Smooth morph from raw (40, 25, 15 -> sum 80) to normalized (50, 31.25, 18.75 -> sum 100)
  const normMorph = interpolate(voiceSec, [4.8, 7.6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isNormalized = normMorph >= 0.96;
  const totalSum = interpolate(normMorph, [0, 1], [80, 100]);

  const cardEnter = spring({ frame, fps, config: SPRING_CINEMATIC });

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
          padding: "14px 0",
        }}
      >
        <SceneTitleBlock
          badge="STEP 03 · RE-NORMALIZE"
          title="PROBABILITY RESET"
          subtitle="RESCALE SURVIVING TOP-3 TO 100%"
          accent={isNormalized ? TOPK_C.emerald : TOPK_C.cyan}
        />

        {/* Formula Ribbon */}
        <HoloPanel3D
          accent={isNormalized ? TOPK_C.emerald : TOPK_C.amber}
          glow
          style={{
            width: "100%",
            padding: "18px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(formulaEnter, [0, 1], [0.2, 1]),
            transform: `scale(${interpolate(formulaEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 15,
                fontWeight: 700,
                color: TOPK_C.textDim,
                letterSpacing: "0.12em",
              }}
            >
              NORMALIZATION FORMULA
            </span>
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 27,
                fontWeight: 700,
                color: TOPK_C.text,
              }}
            >
              P<sub style={{ fontSize: 18 }}>new</sub> = P /{" "}
              <span style={{ color: TOPK_C.cyanBright }}>0.80</span>
            </span>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: 14,
              background: isNormalized ? `${TOPK_C.emerald}26` : `${TOPK_C.amber}22`,
              border: `1.5px solid ${isNormalized ? TOPK_C.emerald : TOPK_C.amber}`,
              fontFamily: TOPK_MONO,
              fontSize: 22,
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              color: isNormalized ? TOPK_C.emeraldBright : TOPK_C.amberBright,
            }}
          >
            ΣP = {totalSum.toFixed(2)}%
          </div>
        </HoloPanel3D>

        {/* Hero 3D Vertical Energy Pillars Morphing Upward */}
        <HoloPanel3D
          accent={isNormalized ? TOPK_C.emerald : TOPK_C.cyan}
          glow={isNormalized}
          style={{
            width: "100%",
            padding: "32px 26px 28px",
            opacity: interpolate(cardEnter, [0, 1], [0, 1]),
          }}
        >
          <div
            style={{
              height: 490,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              gap: 24,
              padding: "0 12px",
            }}
          >
            {KEPT.map((cand, idx) => {
              const currentPct = interpolate(
                normMorph,
                [0, 1],
                [cand.rawProb, cand.normProb],
              );
              const barHeight = (currentPct / 58) * 355;
              const isSpoken =
                (idx === 0 && voiceSec >= 7.2 && voiceSec < 9.2) ||
                (idx === 1 && voiceSec >= 9.2 && voiceSec < 11.4) ||
                (idx === 2 && voiceSec >= 11.4);

              return (
                <div
                  key={cand.label}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  {/* Rolling Value Badge */}
                  <div
                    style={{
                      padding: "8px 14px",
                      borderRadius: 12,
                      background: isSpoken ? `${cand.color}30` : "rgba(2, 6, 23, 0.85)",
                      border: `1.5px solid ${isSpoken ? cand.color : `${cand.color}66`}`,
                      boxShadow: isSpoken ? `0 0 26px ${cand.color}66` : "none",
                      fontFamily: TOPK_MONO,
                      fontSize: 28,
                      fontWeight: 700,
                      fontVariantNumeric: "tabular-nums",
                      color: TOPK_C.text,
                      transform: isSpoken ? "scale(1.08)" : "scale(1)",
                    }}
                  >
                    {currentPct.toFixed(currentPct % 1 === 0 ? 0 : 2)}%
                  </div>

                  {/* Old -> New Delta Pill */}
                  <div
                    style={{
                      fontFamily: TOPK_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TOPK_C.emeraldBright,
                      opacity: normMorph,
                    }}
                  >
                    {cand.rawProb}% → {cand.normProb}%
                  </div>

                  {/* 3D Glowing Bar Pillar */}
                  <div
                    style={{
                      width: "82%",
                      height: barHeight,
                      borderRadius: "18px 18px 8px 8px",
                      background: `linear-gradient(180deg, ${cand.color} 0%, ${cand.color}55 100%)`,
                      border: `2px solid ${cand.color}`,
                      boxShadow: `0 0 34px ${cand.color}${isSpoken ? "88" : "44"}, inset 0 2px 12px rgba(255,255,255,0.35)`,
                      position: "relative",
                    }}
                  />

                  {/* Token Label */}
                  <div
                    style={{
                      fontFamily: TOPK_MONO,
                      fontSize: 24,
                      fontWeight: 700,
                      color: TOPK_C.text,
                    }}
                  >
                    {cand.label}
                  </div>
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Bottom Confirmation Pill */}
        <div
          style={{
            width: "100%",
            padding: "16px 26px",
            borderRadius: 18,
            background: isNormalized ? `${TOPK_C.emerald}1E` : "rgba(15, 23, 42, 0.72)",
            border: `1.5px solid ${isNormalized ? TOPK_C.emerald : TOPK_C.borderSubtle}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            fontFamily: TOPK_MONO,
            fontSize: 22,
            fontWeight: 700,
            color: isNormalized ? TOPK_C.emeraldBright : TOPK_C.textMuted,
          }}
        >
          <span>{isNormalized ? "✓ VALID PROBABILITY DISTRIBUTION (100%)" : "RESCALING 80% → 100%..."}</span>
        </div>
      </div>
    </SceneFrame>
  );
};

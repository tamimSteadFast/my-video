import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  HorizontalTokenBar,
  PromptTerminalBar,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTopKVoice,
} from "../components/TopKPrimitives3D";
import { TOPK_C, TOPK_CANDIDATES, TOPK_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.3, type: "whoosh", volume: 0.2 },
  { atSec: 4.5, type: "pop", volume: 0.24 },
  { atSec: 7.2, type: "pop", volume: 0.24 },
  { atSec: 9.5, type: "pop", volume: 0.24 },
  { atSec: 11.8, type: "click", volume: 0.2 },
];

const REVEAL_TIMES_SEC = [4.4, 7.1, 9.4, 11.6, 12.1, 12.5] as const;

export const Scene02PromptPredictions: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopKVoice("scene2");

  const typingProgress = interpolate(voiceSec, [0.4, 3.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const panelEnter = spring({
    frame: Math.max(0, frame - Math.round(2.8 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const moreBadge = spring({
    frame: Math.max(0, frame - Math.round(12.2 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  return (
    <SceneFrame
      sceneId="scene2"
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
          badge="STEP 01 · MODEL PREDICTION"
          title="NEXT-TOKEN PROBS"
          accent={TOPK_C.cyan}
        />

        <PromptTerminalBar
          text="I love programming because"
          typingProgress={typingProgress}
        />

        {/* Ranked Candidate Distribution Card */}
        <HoloPanel3D
          accent={TOPK_C.cyan}
          glow
          style={{
            width: "100%",
            padding: "24px 22px",
            opacity: interpolate(panelEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(panelEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              padding: "0 6px",
            }}
          >
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: TOPK_C.cyanBright,
                letterSpacing: "0.08em",
              }}
            >
              RAW VOCABULARY DISTRIBUTION
            </span>
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: TOPK_C.textMuted,
              }}
            >
              ΣP = 100%
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            {TOPK_CANDIDATES.map((cand, idx) => {
              const barSpring = spring({
                frame: Math.max(
                  0,
                  frame - Math.round(REVEAL_TIMES_SEC[idx] * fps),
                ),
                fps,
                config: SPRING_SNAPPY,
              });
              const isActiveFocus =
                idx < 3 &&
                voiceSec >= REVEAL_TIMES_SEC[idx] &&
                voiceSec < (REVEAL_TIMES_SEC[idx + 1] ?? 15);

              return (
                <div
                  key={cand.label}
                  style={{
                    opacity: interpolate(barSpring, [0, 1], [0.15, 1]),
                    transform: `translateX(${interpolate(barSpring, [0, 1], [-14, 0])}px)`,
                  }}
                >
                  <HorizontalTokenBar
                    rank={cand.rank}
                    label={cand.label}
                    percent={cand.rawProb}
                    maxPercent={45}
                    color={cand.color}
                    progress={barSpring}
                    highlighted={isActiveFocus}
                  />
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Bottom Long Tail Callout */}
        <div
          style={{
            padding: "14px 30px",
            borderRadius: 16,
            background: "rgba(9, 21, 52, 0.84)",
            border: `1.5px solid ${TOPK_C.borderSubtle}`,
            fontFamily: TOPK_MONO,
            fontSize: 20,
            fontWeight: 700,
            color: TOPK_C.textMuted,
            opacity: interpolate(moreBadge, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(moreBadge, [0, 1], [16, 0])}px)`,
          }}
        >
          + THOUSANDS OF LOW-PROBABILITY CANDIDATES
        </div>
      </div>
    </SceneFrame>
  );
};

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
import { TOPK_C, TOPK_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 5.2, type: "riser", volume: 0.2 },
  { atSec: 8.6, type: "click", volume: 0.28 },
  { atSec: 10.6, type: "chime", volume: 0.26 },
];

const VOCAB_SAMPLE = [
  "the", "model", "code", "data", "it", "logic", "neural", "prompt",
  "token", "coding", "matrix", "vector", "scale", "query", "programming",
  "layer", "dream", "syntax", "graph", "focus", "future", "output",
] as const;

const TOP_SLOTS = [
  { rank: "#1", label: "HIGHEST P₁", width: "92%", color: TOPK_C.emerald },
  { rank: "#2", label: "NEXT HIGHEST P₂", width: "68%", color: TOPK_C.cyan },
  { rank: "#K", label: "K-TH CANDIDATE Pₖ", width: "48%", color: "#38BDF8" },
] as const;

export const Scene01TopKIntro: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopKVoice("scene1");

  const vocabEnter = spring({
    frame: Math.max(0, frame - Math.round(1.0 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const funnelActive = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const vaultEnter = spring({
    frame: Math.max(0, frame - Math.round(8.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const isFiltered = voiceSec >= 8.2;
  const beamDash = -(frame * 2.4);

  return (
    <SceneFrame
      sceneId="scene1"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.022]}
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
          badge="LESSON 10 · SAMPLING STRATEGY"
          title="TOP-K SAMPLING"
          subtitle="LLM TEXT GENERATION FILTER"
          accent={TOPK_C.cyan}
        />

        {/* Top: Full Vocabulary Cloud */}
        <HoloPanel3D
          accent={isFiltered ? TOPK_C.textDim : TOPK_C.cyan}
          glow={!isFiltered}
          style={{
            width: "100%",
            padding: "22px 24px",
            opacity: interpolate(vocabEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(vocabEnter, [0, 1], [24, 0])}px)`,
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
                fontFamily: TOPK_MONO,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOPK_C.cyanBright,
              }}
            >
              FULL VOCABULARY POOL
            </span>
            <span
              style={{
                padding: "4px 14px",
                borderRadius: 999,
                background: "rgba(148, 163, 184, 0.14)",
                border: `1px solid ${TOPK_C.borderSubtle}`,
                fontFamily: TOPK_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: TOPK_C.textMuted,
              }}
            >
              50,000+ TOKENS
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "center",
            }}
          >
            {VOCAB_SAMPLE.map((word, idx) => {
              const isHeroWord =
                word === "it" || word === "programming" || word === "coding";
              const pulse = 0.72 + Math.sin(frame * 0.08 + idx * 0.9) * 0.28;
              return (
                <div
                  key={word}
                  style={{
                    padding: "7px 14px",
                    borderRadius: 10,
                    fontFamily: TOPK_MONO,
                    fontSize: 18,
                    fontWeight: isHeroWord ? 700 : 500,
                    color:
                      isFiltered && !isHeroWord
                        ? TOPK_C.textDim
                        : isHeroWord && isFiltered
                          ? TOPK_C.emeraldBright
                          : TOPK_C.textMuted,
                    background:
                      isHeroWord && isFiltered
                        ? `${TOPK_C.emerald}26`
                        : "rgba(15, 23, 42, 0.72)",
                    border:
                      isHeroWord && isFiltered
                        ? `1.5px solid ${TOPK_C.emerald}`
                        : `1px solid rgba(148, 163, 184, 0.16)`,
                    opacity: isFiltered && !isHeroWord ? 0.32 : pulse,
                    boxShadow:
                      isHeroWord && isFiltered
                        ? `0 0 18px ${TOPK_C.emerald}55`
                        : "none",
                  }}
                >
                  {word}
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Middle: Neon Precision Top-K Aperture Funnel */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 154,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(funnelActive, [0, 1], [0.15, 1]),
            transform: `scale(${interpolate(funnelActive, [0, 1], [0.88, 1])})`,
          }}
        >
          <svg
            width="680"
            height="154"
            viewBox="0 0 680 154"
            style={{ overflow: "visible" }}
          >
            <defs>
              <linearGradient id="topKFunnelGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={TOPK_C.cyan} stopOpacity="0.22" />
                <stop offset="100%" stopColor={TOPK_C.emerald} stopOpacity="0.45" />
              </linearGradient>
            </defs>
            {/* Funnel Trapezoid */}
            <polygon
              points="70,8 610,8 445,144 235,144"
              fill="url(#topKFunnelGrad)"
              stroke={TOPK_C.cyan}
              strokeWidth="2"
              strokeOpacity="0.7"
            />
            {/* Animated Data Streams */}
            <line
              x1="190"
              y1="10"
              x2="290"
              y2="142"
              stroke={TOPK_C.cyanBright}
              strokeWidth="2.5"
              strokeDasharray="10 10"
              strokeDashoffset={beamDash}
            />
            <line
              x1="340"
              y1="10"
              x2="340"
              y2="142"
              stroke={TOPK_C.emeraldBright}
              strokeWidth="3"
              strokeDasharray="12 10"
              strokeDashoffset={beamDash * 1.15}
            />
            <line
              x1="490"
              y1="10"
              x2="390"
              y2="142"
              stroke={TOPK_C.cyanBright}
              strokeWidth="2.5"
              strokeDasharray="10 10"
              strokeDashoffset={beamDash}
            />
          </svg>

          <div
            style={{
              position: "absolute",
              padding: "10px 28px",
              borderRadius: 999,
              background: "#04112B",
              border: `2px solid ${TOPK_C.cyan}`,
              boxShadow: `0 0 30px ${TOPK_C.cyan}55`,
              fontFamily: TOPK_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: TOPK_C.cyanBright,
            }}
          >
            FILTER · TOP K ONLY
          </div>
        </div>

        {/* Bottom: Top-K Ranked Candidate Vault */}
        <HoloPanel3D
          accent={TOPK_C.emerald}
          glow={isFiltered}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(vaultEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(vaultEnter, [0, 1], [28, 0])}px)`,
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
                fontFamily: TOPK_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: TOPK_C.emeraldBright,
                letterSpacing: "0.08em",
              }}
            >
              SELECTED K CANDIDATES
            </span>
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: TOPK_C.textMuted,
              }}
            >
              SORTED BY PROBABILITY ↓
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {TOP_SLOTS.map((slot, i) => {
              const slotSpring = spring({
                frame: Math.max(0, frame - Math.round((9.0 + i * 0.45) * fps)),
                fps,
                config: SPRING_SNAPPY,
              });
              return (
                <div
                  key={slot.rank}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    opacity: interpolate(slotSpring, [0, 1], [0, 1]),
                    transform: `translateX(${interpolate(slotSpring, [0, 1], [-18, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 42,
                      borderRadius: 10,
                      background: `${slot.color}24`,
                      border: `1.5px solid ${slot.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOPK_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: TOPK_C.text,
                    }}
                  >
                    {slot.rank}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      height: 42,
                      borderRadius: 12,
                      background: "rgba(2, 6, 23, 0.72)",
                      border: `1px solid ${slot.color}44`,
                      position: "relative",
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 16,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: slot.width,
                        background: `linear-gradient(90deg, ${slot.color}44, ${slot.color}18)`,
                      }}
                    />
                    <span
                      style={{
                        position: "relative",
                        fontFamily: TOPK_MONO,
                        fontSize: 19,
                        fontWeight: 700,
                        color: TOPK_C.text,
                      }}
                    >
                      {slot.label}
                    </span>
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

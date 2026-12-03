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
import { TOPK_C, TOPK_DISPLAY, TOPK_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 4.0, type: "pop", volume: 0.22 },
  { atSec: 9.2, type: "chime", volume: 0.3 },
];

const PIPELINE_STEPS = [
  { num: "01", title: "PREDICT", desc: "Raw Vocab Probs", color: TOPK_C.cyan },
  { num: "02", title: "FILTER", desc: "Keep Top K Only", color: TOPK_C.cyanBright },
  { num: "03", title: "NORMALIZE", desc: "Rescale to 100%", color: TOPK_C.emerald },
  { num: "04", title: "SAMPLE", desc: "Weighted Random", color: TOPK_C.violet },
] as const;

export const Scene08OutroTopP: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopKVoice("scene8");

  const nextTeaser = spring({
    frame: Math.max(0, frame - Math.round(9.0 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const isNextFocus = voiceSec >= 9.0;
  const activeStepIdx = Math.floor((voiceSec * 0.9) % PIPELINE_STEPS.length);

  return (
    <SceneFrame
      sceneId="scene8"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.992, 1.025]}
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
          badge="AI ENGINEER ESSENTIALS"
          title="MASTER SAMPLING"
          subtitle="CONTROL LLM GENERATION BEHAVIOR"
          accent={TOPK_C.emerald}
        />

        {/* 4-Step Top-K Pipeline Recap */}
        <HoloPanel3D
          accent={TOPK_C.cyan}
          glow={!isNextFocus}
          style={{
            width: "100%",
            padding: "24px 24px",
          }}
        >
          <div
            style={{
              fontFamily: TOPK_MONO,
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: TOPK_C.cyanBright,
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            TOP-K GENERATION PIPELINE
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            {PIPELINE_STEPS.map((st, idx) => {
              const enter = spring({
                frame: Math.max(0, frame - Math.round((0.8 + idx * 0.5) * fps)),
                fps,
                config: SPRING_CINEMATIC,
              });
              const isLit = idx === activeStepIdx;
              return (
                <div
                  key={st.num}
                  style={{
                    padding: "16px 18px",
                    borderRadius: 16,
                    background: isLit ? `${st.color}20` : "rgba(2, 6, 23, 0.72)",
                    border: `1.5px solid ${isLit ? st.color : TOPK_C.borderSubtle}`,
                    boxShadow: isLit ? `0 0 24px ${st.color}33` : "none",
                    opacity: interpolate(enter, [0, 1], [0, 1]),
                    transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOPK_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: st.color,
                      marginBottom: 4,
                    }}
                  >
                    STEP {st.num}
                  </div>
                  <div
                    style={{
                      fontFamily: TOPK_DISPLAY,
                      fontSize: 25,
                      fontWeight: 700,
                      color: TOPK_C.text,
                    }}
                  >
                    {st.title}
                  </div>
                  <div
                    style={{
                      fontFamily: TOPK_MONO,
                      fontSize: 16,
                      color: TOPK_C.textMuted,
                      marginTop: 2,
                    }}
                  >
                    {st.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Series Roadmap & Next Lesson Teaser */}
        <HoloPanel3D
          accent={isNextFocus ? TOPK_C.violet : TOPK_C.emerald}
          glow={isNextFocus}
          style={{
            width: "100%",
            padding: "24px 26px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 16px",
                borderRadius: 12,
                background: "rgba(15, 23, 42, 0.55)",
                fontFamily: TOPK_MONO,
                fontSize: 19,
                color: TOPK_C.textDim,
              }}
            >
              <span>✓ LESSON 09 · TEMPERATURE</span>
              <span>DONE</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderRadius: 12,
                background: `${TOPK_C.emerald}1C`,
                border: `1.5px solid ${TOPK_C.emerald}88`,
                fontFamily: TOPK_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: TOPK_C.emeraldBright,
              }}
            >
              <span>✓ LESSON 10 · TOP-K SAMPLING</span>
              <span>COMPLETED</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "18px 20px",
                borderRadius: 16,
                background: isNextFocus
                  ? `linear-gradient(90deg, ${TOPK_C.violet}38, ${TOPK_C.cyan}26)`
                  : "rgba(15, 23, 42, 0.72)",
                border: `2px solid ${isNextFocus ? TOPK_C.violetBright : TOPK_C.violet}`,
                boxShadow: isNextFocus ? `0 0 34px ${TOPK_C.violet}55` : "none",
                transform: `scale(${interpolate(nextTeaser, [0, 1], [0.95, 1.02])})`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: TOPK_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: TOPK_C.violetBright,
                    marginBottom: 4,
                  }}
                >
                  UP NEXT · LESSON 11
                </div>
                <div
                  style={{
                    fontFamily: TOPK_DISPLAY,
                    fontSize: 32,
                    fontWeight: 700,
                    color: TOPK_C.text,
                  }}
                >
                  TOP-P SAMPLING
                </div>
              </div>
              <div
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  background: TOPK_C.violet,
                  fontFamily: TOPK_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: TOPK_C.text,
                }}
              >
                NEXT →
              </div>
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

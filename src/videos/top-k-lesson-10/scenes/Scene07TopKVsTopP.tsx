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
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 2.2, type: "click", volume: 0.24 },
  { atSec: 6.2, type: "pop", volume: 0.26 },
];

const DEMO_PROBS = [40, 25, 15, 10, 6, 4] as const;

export const Scene07TopKVsTopP: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopKVoice("scene7");

  const topKEnter = spring({
    frame: Math.max(0, frame - Math.round(0.7 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const topPEnter = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const cumulativeFill = spring({
    frame: Math.max(0, frame - Math.round(6.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const isTopKFocus = voiceSec < 6.0;
  const isTopPFocus = voiceSec >= 6.0;

  return (
    <SceneFrame
      sceneId="scene7"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.992, 1.02]}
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
          badge="KEY DISTINCTION"
          title="TOP-K vs TOP-P"
          subtitle="FIXED COUNT vs CUMULATIVE PROBABILITY"
          accent={isTopPFocus ? TOPK_C.violet : TOPK_C.cyan}
        />

        {/* TOP-K Blueprint Card */}
        <HoloPanel3D
          accent={TOPK_C.cyan}
          glow={isTopKFocus}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(topKEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(topKEnter, [0, 1], [22, 0])}px)`,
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
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 28,
                fontWeight: 700,
                color: TOPK_C.cyanBright,
              }}
            >
              TOP-K
            </span>
            <span
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                background: `${TOPK_C.cyan}22`,
                border: `1.5px solid ${TOPK_C.cyan}`,
                fontFamily: TOPK_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: TOPK_C.text,
              }}
            >
              FIXED COUNT · K = 3 SLOTS
            </span>
          </div>

          <div
            style={{
              position: "relative",
              display: "flex",
              gap: 10,
              padding: "16px 12px",
              borderRadius: 16,
              background: "rgba(2, 6, 23, 0.7)",
              border: `1px solid ${TOPK_C.borderSubtle}`,
            }}
          >
            {DEMO_PROBS.map((p, i) => {
              const inside = i < 3;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 92,
                    borderRadius: 12,
                    background: inside ? `${TOPK_C.cyan}28` : "rgba(30, 41, 59, 0.45)",
                    border: inside
                      ? `2px solid ${TOPK_C.cyan}`
                      : `1px solid ${TOPK_C.borderSubtle}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    opacity: inside ? 1 : 0.35,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOPK_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: inside ? TOPK_C.cyanBright : TOPK_C.textDim,
                    }}
                  >
                    #{i + 1}
                  </span>
                  <span
                    style={{
                      fontFamily: TOPK_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: TOPK_C.text,
                    }}
                  >
                    {p}%
                  </span>
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Center VS Pill */}
        <div
          style={{
            padding: "8px 28px",
            borderRadius: 999,
            background: "rgba(15, 23, 42, 0.92)",
            border: `1.5px solid ${TOPK_C.borderSubtle}`,
            fontFamily: TOPK_MONO,
            fontSize: 22,
            fontWeight: 700,
            color: TOPK_C.textMuted,
            letterSpacing: "0.14em",
          }}
        >
          VS
        </div>

        {/* TOP-P Blueprint Card */}
        <HoloPanel3D
          accent={TOPK_C.violet}
          glow={isTopPFocus}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(topPEnter, [0, 1], [0.22, 1]),
            transform: `translateY(${interpolate(topPEnter, [0, 1], [22, 0])}px)`,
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
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 28,
                fontWeight: 700,
                color: TOPK_C.violetBright,
              }}
            >
              TOP-P (NUCLEUS)
            </span>
            <span
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                background: `${TOPK_C.violet}26`,
                border: `1.5px solid ${TOPK_C.violet}`,
                fontFamily: TOPK_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: TOPK_C.text,
              }}
            >
              CUMULATIVE · ΣP ≤ 80%
            </span>
          </div>

          {/* Cumulative Probability Fill Bar */}
          <div
            style={{
              padding: "18px 16px",
              borderRadius: 16,
              background: "rgba(2, 6, 23, 0.7)",
              border: `1px solid ${TOPK_C.borderSubtle}`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div
              style={{
                width: "100%",
                height: 48,
                borderRadius: 12,
                background: "rgba(15, 23, 42, 0.9)",
                overflow: "hidden",
                display: "flex",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${40 * cumulativeFill}%`,
                  height: "100%",
                  background: TOPK_C.emerald,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOPK_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#020617",
                }}
              >
                40%
              </div>
              <div
                style={{
                  width: `${25 * cumulativeFill}%`,
                  height: "100%",
                  background: TOPK_C.cyan,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOPK_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#020617",
                }}
              >
                25%
              </div>
              <div
                style={{
                  width: `${15 * cumulativeFill}%`,
                  height: "100%",
                  background: TOPK_C.violet,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOPK_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TOPK_C.text,
                }}
              >
                15%
              </div>
              {/* 80% Threshold Marker */}
              <div
                style={{
                  position: "absolute",
                  left: "80%",
                  top: 0,
                  bottom: 0,
                  width: 3,
                  background: TOPK_C.amberBright,
                  boxShadow: `0 0 16px ${TOPK_C.amberBright}`,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: TOPK_MONO,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              <span style={{ color: TOPK_C.violetBright }}>
                DYNAMIC CANDIDATE COUNT
              </span>
              <span style={{ color: TOPK_C.amberBright }}>
                40 + 25 + 15 = 80% ✓
              </span>
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

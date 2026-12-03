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
  { atSec: 2.2, type: "pop", volume: 0.22 },
  { atSec: 6.2, type: "pop", volume: 0.22 },
  { atSec: 12.6, type: "click", volume: 0.3 },
];

const LOW_K_BARS = [92, 68, 22, 16, 12, 9, 6, 4] as const;
const HIGH_K_BARS = [86, 72, 60, 52, 44, 36, 28, 22] as const;

export const Scene06LowVsHighK: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopKVoice("scene6");

  const lowEnter = spring({
    frame: Math.max(0, frame - Math.round(0.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const highEnter = spring({
    frame: Math.max(0, frame - Math.round(3.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const cautionEnter = spring({
    frame: Math.max(0, frame - Math.round(12.5 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const focusLow = voiceSec < 4.5 || (voiceSec >= 7.5 && voiceSec < 10.2);
  const focusHigh = (voiceSec >= 4.5 && voiceSec < 7.5) || (voiceSec >= 10.2 && voiceSec < 12.5);
  const showCaution = voiceSec >= 12.5;

  return (
    <SceneFrame
      sceneId="scene6"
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
          badge="BEHAVIOR TRADEOFF"
          title="LOW K vs HIGH K"
          accent={focusHigh ? TOPK_C.violet : TOPK_C.cyan}
        />

        {/* LOW K Card */}
        <HoloPanel3D
          accent={TOPK_C.cyan}
          glow={focusLow}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(lowEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(lowEnter, [0, 1], [24, 0])}px)`,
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
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  padding: "6px 16px",
                  borderRadius: 10,
                  background: `${TOPK_C.cyan}26`,
                  border: `1.5px solid ${TOPK_C.cyan}`,
                  fontFamily: TOPK_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: TOPK_C.cyanBright,
                }}
              >
                LOW K · K = 2
              </span>
              <span
                style={{
                  fontFamily: TOPK_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TOPK_C.textMuted,
                }}
              >
                NARROW POOL
              </span>
            </div>
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: TOPK_C.cyanBright,
              }}
            >
              CONSERVATIVE
            </span>
          </div>

          <div
            style={{
              height: 150,
              display: "flex",
              alignItems: "flex-end",
              gap: 14,
              padding: "12px 10px 0",
              borderRadius: 16,
              background: "rgba(2, 6, 23, 0.65)",
              border: `1px solid ${TOPK_C.borderSubtle}`,
            }}
          >
            {LOW_K_BARS.map((h, i) => {
              const active = i < 2;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${h}%`,
                    borderRadius: "10px 10px 4px 4px",
                    background: active
                      ? `linear-gradient(180deg, ${TOPK_C.cyanBright}, ${TOPK_C.cyan})`
                      : "rgba(71, 85, 105, 0.35)",
                    boxShadow: active ? `0 0 22px ${TOPK_C.cyan}66` : "none",
                    opacity: active ? 1 : 0.35,
                  }}
                />
              );
            })}
          </div>
        </HoloPanel3D>

        {/* HIGH K Card */}
        <HoloPanel3D
          accent={TOPK_C.violet}
          glow={focusHigh}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(highEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(highEnter, [0, 1], [24, 0])}px)`,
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
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  padding: "6px 16px",
                  borderRadius: 10,
                  background: `${TOPK_C.violet}28`,
                  border: `1.5px solid ${TOPK_C.violet}`,
                  fontFamily: TOPK_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: TOPK_C.violetBright,
                }}
              >
                HIGH K · K = 40
              </span>
              <span
                style={{
                  fontFamily: TOPK_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TOPK_C.textMuted,
                }}
              >
                WIDE POOL
              </span>
            </div>
            <span
              style={{
                fontFamily: TOPK_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: TOPK_C.violetBright,
              }}
            >
              DIVERSE OUTPUT
            </span>
          </div>

          <div
            style={{
              height: 150,
              display: "flex",
              alignItems: "flex-end",
              gap: 14,
              padding: "12px 10px 0",
              borderRadius: 16,
              background: "rgba(2, 6, 23, 0.65)",
              border: `1px solid ${TOPK_C.borderSubtle}`,
            }}
          >
            {HIGH_K_BARS.map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${h}%`,
                  borderRadius: "10px 10px 4px 4px",
                  background: `linear-gradient(180deg, ${TOPK_C.violetBright}, ${TOPK_C.violet})`,
                  boxShadow: `0 0 18px ${TOPK_C.violet}55`,
                }}
              />
            ))}
          </div>
        </HoloPanel3D>

        {/* Critical Engineering Caution Banner */}
        <HoloPanel3D
          accent={TOPK_C.rose}
          glow={showCaution}
          style={{
            width: "100%",
            padding: "20px 26px",
            background: showCaution
              ? "linear-gradient(155deg, rgba(46, 12, 24, 0.94), rgba(20, 7, 15, 0.96))"
              : undefined,
            opacity: interpolate(cautionEnter, [0, 1], [0.18, 1]),
            transform: `scale(${interpolate(cautionEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: 14,
                background: `${TOPK_C.rose}28`,
                border: `2px solid ${TOPK_C.rose}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOPK_MONO,
                fontSize: 30,
                fontWeight: 700,
                color: TOPK_C.roseBright,
                flexShrink: 0,
              }}
            >
              !
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: TOPK_MONO,
                  fontSize: 23,
                  fontWeight: 700,
                  color: TOPK_C.roseBright,
                  marginBottom: 4,
                }}
              >
                LOW K ≠ FACTUALLY CORRECT
              </div>
              <div
                style={{
                  fontFamily: TOPK_MONO,
                  fontSize: 17,
                  fontWeight: 500,
                  color: TOPK_C.textMuted,
                }}
              >
                CONSERVATIVE SAMPLING CAN STILL BE WRONG
              </div>
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

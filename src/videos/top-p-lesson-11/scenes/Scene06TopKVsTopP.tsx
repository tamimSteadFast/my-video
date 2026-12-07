import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTopPVoice,
} from "../components/TopPPrimitives3D";
import { TOPP_C, TOPP_DISPLAY, TOPP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 3.2, type: "click", volume: 0.26 },
  { atSec: 9.2, type: "chime", volume: 0.28 },
];

export const Scene06TopKVsTopP: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene6");

  const topKEnter = spring({
    frame: Math.max(0, frame - Math.round(2.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const topPEnter = spring({
    frame: Math.max(0, frame - Math.round(8.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const isTopKFocus = voiceSec >= 2.4 && voiceSec < 8.6;
  const isTopPFocus = voiceSec >= 8.6;

  // Elastic Top-P envelope smoothly morphs between 1, 3, and 4 tokens
  const elasticCycle = (Math.sin(frame * 0.09) + 1) / 2;
  const elasticWidth = interpolate(elasticCycle, [0, 1], [36, 86]);
  const dynamicCount = elasticCycle < 0.35 ? 1 : elasticCycle < 0.7 ? 3 : 4;

  return (
    <SceneFrame
      sceneId="scene6"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[16, 0]}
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
          badge="HEAD-TO-HEAD COMPARISON"
          title="TOP-K  vs  TOP-P"
          subtitle="FIXED COUNT vs CUMULATIVE PROBABILITY"
          accent={TOPP_C.cyan}
        />

        {/* Top-K Rigid Card */}
        <HoloPanel3D
          accent={TOPP_C.cyan}
          glow={isTopKFocus}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(topKEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(topKEnter, [0, 1], [24, 0])}px)`,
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
            <div>
              <div
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TOPP_C.cyanBright,
                }}
              >
                FIXED CANDIDATE COUNT
              </div>
              <div
                style={{
                  fontFamily: TOPP_DISPLAY,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOPP_C.text,
                }}
              >
                TOP-K  (K = 3)
              </div>
            </div>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                background: `${TOPP_C.cyan}22`,
                border: `1.5px solid ${TOPP_C.cyan}`,
                fontFamily: TOPP_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: TOPP_C.cyanBright,
              }}
            >
              ALWAYS 3
            </span>
          </div>

          {/* Rigid 3-slot bracket */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 12,
              padding: 14,
              borderRadius: 18,
              background: "rgba(0, 212, 255, 0.08)",
              border: `2px solid ${TOPP_C.cyan}`,
            }}
          >
            {["SLOT #1", "SLOT #2", "SLOT #3"].map((slot, idx) => (
              <div
                key={slot}
                style={{
                  padding: "16px 10px",
                  borderRadius: 12,
                  background: "rgba(9, 15, 42, 0.9)",
                  border: `1px solid ${TOPP_C.cyan}66`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: TOPP_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOPP_C.cyanBright,
                  }}
                >
                  {slot}
                </div>
                <div
                  style={{
                    fontFamily: TOPP_DISPLAY,
                    fontSize: 22,
                    fontWeight: 700,
                    color: TOPP_C.text,
                    marginTop: 4,
                  }}
                >
                  Token {idx + 1}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 12,
              fontFamily: TOPP_MONO,
              fontSize: 15,
              color: TOPP_C.textMuted,
              textAlign: "center",
            }}
          >
            Rigid cutoff — ignores probability shape
          </div>
        </HoloPanel3D>

        {/* VS Badge */}
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `linear-gradient(135deg, ${TOPP_C.cyan}, ${TOPP_C.violet})`,
            boxShadow: `0 0 32px ${TOPP_C.violetGlow}`,
            fontFamily: TOPP_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            color: "#030616",
          }}
        >
          VS
        </div>

        {/* Top-P Adaptive Card */}
        <HoloPanel3D
          accent={TOPP_C.magenta}
          glow={isTopPFocus}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(topPEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(topPEnter, [0, 1], [24, 0])}px)`,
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
            <div>
              <div
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TOPP_C.magentaBright,
                }}
              >
                CUMULATIVE PROBABILITY
              </div>
              <div
                style={{
                  fontFamily: TOPP_DISPLAY,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOPP_C.text,
                }}
              >
                TOP-P  (P = 0.70)
              </div>
            </div>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                background: `${TOPP_C.magenta}22`,
                border: `1.5px solid ${TOPP_C.magenta}`,
                fontFamily: TOPP_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: TOPP_C.magentaBright,
              }}
            >
              ADAPTIVE ({dynamicCount})
            </span>
          </div>

          {/* Elastic Probability Mass Envelope */}
          <div
            style={{
              position: "relative",
              width: "100%",
              padding: 14,
              borderRadius: 18,
              background: "rgba(15, 23, 42, 0.75)",
              border: `1px solid ${TOPP_C.borderSubtle}`,
            }}
          >
            <div
              style={{
                width: `${elasticWidth.toFixed(1)}%`,
                padding: "18px 16px",
                borderRadius: 14,
                background: `linear-gradient(90deg, ${TOPP_C.violet}44, ${TOPP_C.magenta}44)`,
                border: `2px solid ${TOPP_C.magentaBright}`,
                boxShadow: `0 0 26px ${TOPP_C.magentaGlow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                whiteSpace: "nowrap",
              }}
            >
              <span
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  color: TOPP_C.text,
                }}
              >
                Σ P ≥ 70%
              </span>
              <span
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOPP_C.magentaBright,
                }}
              >
                {dynamicCount} {dynamicCount === 1 ? "TOKEN" : "TOKENS"}
              </span>
            </div>
          </div>

          <div
            style={{
              marginTop: 12,
              fontFamily: TOPP_MONO,
              fontSize: 15,
              color: TOPP_C.textMuted,
              textAlign: "center",
            }}
          >
            Elastic nucleus — expands &amp; contracts dynamically
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

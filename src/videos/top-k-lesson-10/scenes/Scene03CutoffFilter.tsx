import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  HorizontalTokenBar,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTopKVoice,
} from "../components/TopKPrimitives3D";
import { TOPK_C, TOPK_CANDIDATES, TOPK_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 2.4, type: "click", volume: 0.3 },
  { atSec: 4.2, type: "riser", volume: 0.22 },
  { atSec: 8.8, type: "pop", volume: 0.25 },
];

export const Scene03CutoffFilter: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopKVoice("scene3");

  const dialLock = spring({
    frame: Math.max(0, frame - Math.round(2.1 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const laserSweep = spring({
    frame: Math.max(0, frame - Math.round(4.0 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const dropProgress = spring({
    frame: Math.max(0, frame - Math.round(8.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const isLaserActive = voiceSec >= 4.0;
  const isEliminated = voiceSec >= 8.4;

  const keptTokens = TOPK_CANDIDATES.slice(0, 3);
  const droppedTokens = TOPK_CANDIDATES.slice(3);

  return (
    <SceneFrame
      sceneId="scene3"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.992, 1.022]}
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
          badge="STEP 02 · APPLY THRESHOLD"
          title="SET K = 3 CUTOFF"
          accent={TOPK_C.cyan}
        />

        {/* K=3 Parameter Selector Pill */}
        <HoloPanel3D
          accent={TOPK_C.cyan}
          glow
          style={{
            padding: "16px 36px",
            display: "flex",
            alignItems: "center",
            gap: 24,
            transform: `scale(${interpolate(dialLock, [0, 1], [0.88, 1])})`,
          }}
        >
          <span
            style={{
              fontFamily: TOPK_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: TOPK_C.textMuted,
              letterSpacing: "0.08em",
            }}
          >
            PARAMETER
          </span>
          <div
            style={{
              padding: "6px 22px",
              borderRadius: 12,
              background: `${TOPK_C.cyan}24`,
              border: `2px solid ${TOPK_C.cyan}`,
              boxShadow: `0 0 24px ${TOPK_C.cyan}55`,
              fontFamily: TOPK_MONO,
              fontSize: 30,
              fontWeight: 700,
              color: TOPK_C.cyanBright,
            }}
          >
            K = 3
          </div>
          <span
            style={{
              fontFamily: TOPK_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: TOPK_C.emeraldBright,
            }}
          >
            KEEP TOP 3
          </span>
        </HoloPanel3D>

        {/* Main Cutoff Stage */}
        <HoloPanel3D
          accent={isLaserActive ? TOPK_C.emerald : TOPK_C.cyan}
          glow={isLaserActive}
          style={{
            width: "100%",
            padding: "22px 22px",
          }}
        >
          {/* Kept Top-3 Containment Box */}
          <div
            style={{
              padding: "14px",
              borderRadius: 20,
              border: isLaserActive
                ? `2px solid ${TOPK_C.emerald}`
                : "2px solid transparent",
              background: isLaserActive
                ? `linear-gradient(180deg, ${TOPK_C.emerald}18 0%, transparent 100%)`
                : "transparent",
              boxShadow: isLaserActive ? `0 0 32px ${TOPK_C.emerald}28` : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
                padding: "0 6px",
              }}
            >
              <span
                style={{
                  fontFamily: TOPK_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOPK_C.emeraldBright,
                  letterSpacing: "0.1em",
                }}
              >
                ✓ KEPT · TOP-3 CANDIDATES
              </span>
              <span
                style={{
                  fontFamily: TOPK_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOPK_C.amberBright,
                }}
              >
                SUBTOTAL = 80%
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {keptTokens.map((cand) => (
                <HorizontalTokenBar
                  key={cand.label}
                  rank={cand.rank}
                  label={cand.label}
                  percent={cand.rawProb}
                  maxPercent={45}
                  color={cand.color}
                  highlighted={isLaserActive}
                />
              ))}
            </div>
          </div>

          {/* Horizontal Neon Laser Cutoff Gate */}
          <div
            style={{
              position: "relative",
              height: 46,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "6px 0",
            }}
          >
            <div
              style={{
                width: `${interpolate(laserSweep, [0, 1], [0, 100])}%`,
                height: 4,
                borderRadius: 99,
                background: `linear-gradient(90deg, ${TOPK_C.cyanBright}, ${TOPK_C.rose}, ${TOPK_C.cyanBright})`,
                boxShadow: `0 0 22px ${TOPK_C.rose}, 0 0 36px ${TOPK_C.rose}99`,
              }}
            />
            <div
              style={{
                position: "absolute",
                padding: "4px 18px",
                borderRadius: 999,
                background: "#1C0714",
                border: `1.5px solid ${TOPK_C.rose}`,
                fontFamily: TOPK_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOPK_C.roseBright,
                opacity: interpolate(laserSweep, [0.4, 1], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              ✂ K = 3 CUTOFF LINE
            </div>
          </div>

          {/* Dropped Candidates */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              padding: "0 14px",
              transform: `translateY(${interpolate(dropProgress, [0, 1], [0, 10])}px)`,
            }}
          >
            {droppedTokens.map((cand) => (
              <HorizontalTokenBar
                key={cand.label}
                rank={cand.rank}
                label={cand.label}
                percent={cand.rawProb}
                maxPercent={45}
                color={cand.color}
                eliminated={isEliminated}
                badgeText="DROP"
              />
            ))}
          </div>
        </HoloPanel3D>

        {/* Bottom Status Summary */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: interpolate(dropProgress, [0, 1], [0.2, 1]),
          }}
        >
          <div
            style={{
              padding: "12px 24px",
              borderRadius: 14,
              background: `${TOPK_C.emerald}1C`,
              border: `1.5px solid ${TOPK_C.emerald}88`,
              fontFamily: TOPK_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: TOPK_C.emeraldBright,
            }}
          >
            3 KEPT
          </div>
          <div
            style={{
              padding: "12px 24px",
              borderRadius: 14,
              background: `${TOPK_C.rose}1C`,
              border: `1.5px solid ${TOPK_C.rose}88`,
              fontFamily: TOPK_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: TOPK_C.roseBright,
            }}
          >
            ALL OTHERS ELIMINATED
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

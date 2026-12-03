import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  EnergyPillar3D,
  HoloCard3D,
  HoloLabel,
  SPRING_CRISP,
  SPRING_DOC,
  SceneFrame,
  useSpVoice,
} from "../components/HoloPrimitives3D";
import { BASE_TOKENS, SP_C, SP_DISPLAY, SP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.3, type: "whoosh", volume: 0.22 },
  { atSec: 6.2, type: "click", volume: 0.28 },
  { atSec: 9.2, type: "chime", volume: 0.24 },
];

export const Scene05TopK: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useSpVoice("scene5");
  const enter = spring({ frame, fps, config: SPRING_DOC });

  // Laser cutoff gate descends smoothly around 6.0s when K=3 is introduced
  const gateSlide = spring({
    frame: Math.max(0, frame - Math.round(6.0 * fps)),
    fps,
    config: SPRING_CRISP,
  });

  const isFiltered = voiceSec >= 6.4;
  const activePoolIndex = isFiltered
    ? Math.floor(((voiceSec - 6.4) * 1.4) % 3)
    : -1;

  return (
    <SceneFrame sceneId="scene5" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <HoloLabel text="PARAMETER 02" accent={SP_C.cyan} size="sm" />
          <div
            style={{
              fontFamily: SP_DISPLAY,
              fontSize: 54,
              fontWeight: 700,
              color: SP_C.text,
              textShadow: `0 0 30px ${SP_C.cyan}55`,
            }}
          >
            TOP-K SAMPLING
          </div>
        </div>

        {/* Hero 3D Candidate Cutoff Stage */}
        <HoloCard3D
          accent={SP_C.cyan}
          glow
          style={{
            width: 840,
            padding: "44px 26px 36px",
            opacity: interpolate(enter, [0, 1], [0, 1]),
          }}
        >
          {/* Top-K=3 Containment Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 24,
              padding: "0 12px",
            }}
          >
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 12,
                background: `${SP_C.cyan}22`,
                border: `1.5px solid ${SP_C.cyan}88`,
                fontFamily: SP_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: SP_C.cyanBright,
                opacity: interpolate(gateSlide, [0, 1], [0.35, 1]),
              }}
            >
              ACTIVE POOL · K = 3
            </div>
            <div
              style={{
                fontFamily: SP_MONO,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: isFiltered ? SP_C.rose : SP_C.textDim,
                opacity: interpolate(gateSlide, [0, 1], [0, 1]),
              }}
            >
              FILTERED OUT
            </div>
          </div>

          <div
            style={{
              position: "relative",
              height: 500,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: "0 10px",
            }}
          >
            {/* Cyan Containment Bracket around Top 3 */}
            <div
              style={{
                position: "absolute",
                left: 4,
                width: 586,
                top: 8,
                bottom: -6,
                borderRadius: 20,
                border: `2px solid ${SP_C.cyan}88`,
                background: `linear-gradient(180deg, ${SP_C.cyan}12 0%, transparent 100%)`,
                boxShadow: `0 0 34px ${SP_C.cyan}22`,
                opacity: interpolate(gateSlide, [0, 1], [0, 1]),
                pointerEvents: "none",
              }}
            />

            {/* Vertical 3D Neon Laser Cutoff Plane between pillar 3 and 4 */}
            <div
              style={{
                position: "absolute",
                left: 602,
                top: 0,
                width: 4,
                height: `${interpolate(gateSlide, [0, 1], [0, 100])}%`,
                background: `linear-gradient(180deg, ${SP_C.cyanBright}, ${SP_C.rose})`,
                boxShadow: `0 0 22px ${SP_C.cyanBright}, 0 0 38px ${SP_C.rose}88`,
                borderRadius: 99,
                zIndex: 10,
                pointerEvents: "none",
              }}
            />

            {BASE_TOKENS.map((tok, i) => {
              const isDropped = isFiltered && i >= 3;
              const isPicked = isFiltered && i === activePoolIndex;
              return (
                <div key={tok.label} style={{ position: "relative", zIndex: 2 }}>
                  <EnergyPillar3D
                    label={tok.label}
                    percent={tok.prob}
                    maxHeight={400}
                    color={tok.color}
                    highlighted={isPicked}
                    dimmed={isDropped}
                    width={182}
                  />
                </div>
              );
            })}
          </div>
        </HoloCard3D>

        {/* Bottom K=3 Parameter Badge */}
        <HoloCard3D
          accent={SP_C.cyan}
          glow={isFiltered}
          style={{
            padding: "20px 40px",
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: SP_MONO,
              fontSize: 28,
              fontWeight: 700,
              color: SP_C.cyanBright,
            }}
          >
            TOP-K = 3
          </div>
          <div
            style={{
              width: 2,
              height: 30,
              background: SP_C.borderCyan,
            }}
          />
          <div
            style={{
              fontFamily: SP_MONO,
              fontSize: 22,
              fontWeight: 600,
              color: SP_C.textMuted,
            }}
          >
            3 CANDIDATES ACTIVE
          </div>
        </HoloCard3D>
      </div>
    </SceneFrame>
  );
};

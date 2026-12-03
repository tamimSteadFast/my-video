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
  { atSec: 3.4, type: "pop", volume: 0.24 },
  { atSec: 6.2, type: "pop", volume: 0.24 },
  { atSec: 8.6, type: "pop", volume: 0.24 },
  { atSec: 10.8, type: "pop", volume: 0.24 },
  { atSec: 13.4, type: "chime", volume: 0.24 },
];

const REVEAL_TIMES = [3.3, 6.1, 8.5, 10.7] as const;

export const Scene03Probabilities: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useSpVoice("scene3");

  const stageEnter = spring({ frame, fps, config: SPRING_DOC });

  // Scanning selector reticle across the 4 pillars during final beat
  const scanActive = voiceSec >= 12.8;
  const scanIndex = scanActive
    ? Math.floor(((voiceSec - 12.8) * 1.6) % 4)
    : -1;

  return (
    <SceneFrame sceneId="scene3" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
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
            gap: 14,
          }}
        >
          <HoloLabel text="PROBABILITY DISTRIBUTION" accent={SP_C.cyan} size="md" />
          <div
            style={{
              fontFamily: SP_DISPLAY,
              fontSize: 44,
              fontWeight: 700,
              color: SP_C.text,
              letterSpacing: "-0.01em",
              textShadow: `0 0 28px ${SP_C.cyan}44`,
            }}
          >
            NEXT TOKEN CANDIDATES
          </div>
        </div>

        {/* 3D Holographic Probability Stage */}
        <HoloCard3D
          accent={SP_C.cyan}
          glow
          style={{
            width: 840,
            padding: "46px 28px 36px",
            opacity: interpolate(stageEnter, [0, 1], [0, 1]),
            scale: `${interpolate(stageEnter, [0, 1], [0.94, 1])}`,
          }}
        >
          {/* Background horizontal telemetry gridlines */}
          <div
            style={{
              position: "relative",
              height: 540,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              padding: "0 12px",
            }}
          >
            {[25, 50, 75, 100].map((pct) => (
              <div
                key={pct}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 66 + (pct / 100) * 420,
                  borderTop: "1px dashed rgba(56, 189, 248, 0.16)",
                  pointerEvents: "none",
                }}
              />
            ))}

            {BASE_TOKENS.map((tok, i) => {
              const rise = spring({
                frame: Math.max(0, frame - Math.round(REVEAL_TIMES[i] * fps)),
                fps,
                config: SPRING_CRISP,
              });
              const currentPct = tok.prob * rise;
              const isScanned = scanActive && scanIndex === i;

              return (
                <div
                  key={tok.label}
                  style={{
                    position: "relative",
                    zIndex: 2,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  {/* Floating selector reticle above active pillar */}
                  <div
                    style={{
                      marginBottom: 12,
                      height: 28,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: isScanned ? 1 : 0,
                    }}
                  >
                    <div
                      style={{
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        border: `2px solid ${SP_C.cyanBright}`,
                        boxShadow: `0 0 18px ${SP_C.cyan}`,
                        background: `${SP_C.cyan}44`,
                      }}
                    />
                  </div>

                  <EnergyPillar3D
                    label={tok.label}
                    percent={currentPct}
                    maxHeight={420}
                    color={tok.color}
                    active={rise > 0.05}
                    highlighted={isScanned}
                    width={182}
                  />
                </div>
              );
            })}
          </div>
        </HoloCard3D>

        {/* Bottom Strategy Indicator */}
        <HoloCard3D
          accent={scanActive ? SP_C.cyanBright : SP_C.neonBlue}
          glow={scanActive}
          style={{
            padding: "18px 36px",
            opacity: interpolate(voiceSec, [12.2, 13.4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              fontFamily: SP_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: SP_C.cyanBright,
            }}
          >
            SELECTION ← SAMPLING STRATEGY
          </div>
        </HoloCard3D>
      </div>
    </SceneFrame>
  );
};

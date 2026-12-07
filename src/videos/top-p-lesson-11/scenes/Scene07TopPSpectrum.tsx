import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTopPVoice,
} from "../components/TopPPrimitives3D";
import { TOPP_C, TOPP_DISPLAY, TOPP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 1.4, type: "click", volume: 0.24 },
  { atSec: 4.8, type: "click", volume: 0.24 },
  { atSec: 9.0, type: "chime", volume: 0.28 },
];

const BANDS = [
  {
    id: "low",
    range: "0.1 – 0.3",
    title: "LOW TOP-P",
    trait: "FOCUSED & DETERMINISTIC",
    desc: "Narrow nucleus · high-precision factual answers",
    accent: TOPP_C.cyan,
    startSec: 0.6,
    endSec: 4.6,
  },
  {
    id: "med",
    range: "0.5 – 0.8",
    title: "MEDIUM TOP-P",
    trait: "CREATIVITY + COHERENCE",
    desc: "Balanced nucleus · ideal for everyday AI apps",
    accent: TOPP_C.emerald,
    startSec: 4.6,
    endSec: 8.8,
  },
  {
    id: "high",
    range: "0.9 – 1.0",
    title: "HIGH TOP-P",
    trait: "MAXIMUM DIVERSITY",
    desc: "Wide nucleus · rich, varied creative exploration",
    accent: TOPP_C.magenta,
    startSec: 8.8,
    endSec: 13.5,
  },
] as const;

export const Scene07TopPSpectrum: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene7");

  const gaugeVal = interpolate(
    voiceSec,
    [0.5, 2.2, 4.6, 6.2, 8.8, 10.6],
    [0.15, 0.22, 0.25, 0.7, 0.72, 0.95],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const activeColor =
    voiceSec >= 8.8 ? TOPP_C.magenta : voiceSec >= 4.6 ? TOPP_C.emerald : TOPP_C.cyan;

  return (
    <SceneFrame
      sceneId="scene7"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.99, 1.018]}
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
          badge="TUNING GUIDE · OUTPUT BEHAVIOR"
          title="TOP-P SPECTRUM"
          subtitle="FROM FOCUSED PRECISION TO CREATIVE DIVERSITY"
          accent={activeColor}
        />

        {/* Sweeping Spectrum Meter */}
        <HoloPanel3D
          accent={activeColor}
          glow
          style={{
            width: "100%",
            padding: "24px 26px",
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
                fontFamily: TOPP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TOPP_C.textMuted,
              }}
            >
              ACTIVE PARAMETER
            </span>
            <span
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 36,
                fontWeight: 700,
                color: activeColor,
                textShadow: `0 0 24px ${activeColor}66`,
              }}
            >
              top_p = {gaugeVal.toFixed(2)}
            </span>
          </div>

          <div
            style={{
              position: "relative",
              width: "100%",
              height: 20,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${TOPP_C.cyan} 0%, ${TOPP_C.emerald} 52%, ${TOPP_C.magenta} 100%)`,
              boxShadow: `0 0 24px ${activeColor}44`,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: `${(gaugeVal * 100).toFixed(1)}%`,
                transform: "translate(-50%, -50%)",
                width: 34,
                height: 34,
                borderRadius: "50%",
                background: TOPP_C.text,
                border: `4px solid ${activeColor}`,
                boxShadow: `0 0 24px ${activeColor}`,
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 12,
              fontFamily: TOPP_MONO,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            <span style={{ color: TOPP_C.cyanBright }}>LOW (FOCUSED)</span>
            <span style={{ color: TOPP_C.emeraldBright }}>MEDIUM (BALANCED)</span>
            <span style={{ color: TOPP_C.magentaBright }}>HIGH (DIVERSE)</span>
          </div>
        </HoloPanel3D>

        {/* Three Stacked Spectrum Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {BANDS.map((band, idx) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round((0.5 + idx * 0.4) * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isActive = voiceSec >= band.startSec && voiceSec < band.endSec;

            return (
              <HoloPanel3D
                key={band.id}
                accent={band.accent}
                glow={isActive}
                style={{
                  width: "100%",
                  padding: "22px 24px",
                  opacity: interpolate(enter, [0, 1], [0, isActive ? 1 : 0.62]),
                  transform: `translateY(${interpolate(enter, [0, 1], [24, 0])}px) scale(${isActive ? 1.02 : 0.99})`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: TOPP_DISPLAY,
                        fontSize: 30,
                        fontWeight: 700,
                        color: TOPP_C.text,
                      }}
                    >
                      {band.title}
                    </span>
                  </div>
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 10,
                      background: `${band.accent}22`,
                      border: `1.5px solid ${band.accent}88`,
                      fontFamily: TOPP_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: band.accent,
                    }}
                  >
                    {band.range}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: TOPP_MONO,
                    fontSize: 17,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: band.accent,
                    marginBottom: 4,
                  }}
                >
                  {band.trait}
                </div>
                <div
                  style={{
                    fontFamily: TOPP_DISPLAY,
                    fontSize: 21,
                    color: TOPP_C.textMuted,
                  }}
                >
                  {band.desc}
                </div>
              </HoloPanel3D>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};

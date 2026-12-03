import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  HoloLabel,
  SPRING_CRISP,
  SPRING_DOC,
  SceneFrame,
  useSpVoice,
} from "../components/HoloPrimitives3D";
import { SP_C, SP_DISPLAY, SP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.5, type: "pop", volume: 0.22 },
  { atSec: 2.2, type: "pop", volume: 0.22 },
  { atSec: 4.0, type: "pop", volume: 0.22 },
  { atSec: 10.6, type: "click", volume: 0.24 },
];

export const Scene07ExtraParams: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useSpVoice("scene7");

  const card1 = spring({ frame: Math.max(0, frame - Math.round(0.5 * fps)), fps, config: SPRING_DOC });
  const card2 = spring({ frame: Math.max(0, frame - Math.round(2.2 * fps)), fps, config: SPRING_DOC });
  const card3 = spring({ frame: Math.max(0, frame - Math.round(3.9 * fps)), fps, config: SPRING_DOC });
  const matrixEnter = spring({
    frame: Math.max(0, frame - Math.round(10.5 * fps)),
    fps,
    config: SPRING_CRISP,
  });

  // Animated damping bars for Frequency Penalty
  const dampFactor = interpolate(voiceSec, [1.2, 6.0], [1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated token stream hitting ceiling for Max Output Tokens
  const tokenFill = interpolate(voiceSec, [4.2, 8.8], [18, 82], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const providers = [
    { name: "PROVIDER A", flags: [true, true, true, true] },
    { name: "PROVIDER B", flags: [true, false, true, true] },
    { name: "PROVIDER C", flags: [true, true, false, true] },
  ];

  return (
    <SceneFrame sceneId="scene7" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 0",
        }}
      >
        <HoloLabel text="ADDITIONAL CONTROLS" accent={SP_C.cyan} size="md" />

        {/* Module 1: Frequency Penalty */}
        <HoloCard3D
          accent={SP_C.cyan}
          glow={voiceSec >= 0.5 && voiceSec < 6.0}
          style={{
            width: 820,
            padding: "24px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(card1, [0, 1], [0, 1]),
            translate: `0px ${interpolate(card1, [0, 1], [22, 0])}px`,
          }}
        >
          <div>
            <div style={{ fontFamily: SP_MONO, fontSize: 15, fontWeight: 700, color: SP_C.cyan, letterSpacing: "0.14em" }}>
              REPEAT DAMPING
            </div>
            <div style={{ marginTop: 4, fontFamily: SP_DISPLAY, fontSize: 34, fontWeight: 700, color: SP_C.text }}>
              FREQUENCY PENALTY
            </div>
          </div>
          {/* Visual Damped Spike Bars */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 74 }}>
            {[1, 0.85, 0.72, 0.6, 0.45, 0.32].map((base, i) => {
              const h = Math.round(70 * (i === 0 ? base : base * dampFactor));
              return (
                <div
                  key={i}
                  style={{
                    width: 18,
                    height: Math.max(12, h),
                    borderRadius: 6,
                    background:
                      i === 0
                        ? `linear-gradient(180deg, ${SP_C.cyanBright}, ${SP_C.cyan})`
                        : `linear-gradient(180deg, ${SP_C.skyBlue}AA, ${SP_C.neonBlue}55)`,
                    boxShadow: i === 0 ? `0 0 16px ${SP_C.cyan}` : "none",
                  }}
                />
              );
            })}
          </div>
        </HoloCard3D>

        {/* Module 2: Presence Penalty */}
        <HoloCard3D
          accent={SP_C.skyBlue}
          glow={voiceSec >= 2.2 && voiceSec < 8.0}
          style={{
            width: 820,
            padding: "24px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(card2, [0, 1], [0, 1]),
            translate: `0px ${interpolate(card2, [0, 1], [22, 0])}px`,
          }}
        >
          <div>
            <div style={{ fontFamily: SP_MONO, fontSize: 15, fontWeight: 700, color: SP_C.skyBlue, letterSpacing: "0.14em" }}>
              NOVELTY BOOST
            </div>
            <div style={{ marginTop: 4, fontFamily: SP_DISPLAY, fontSize: 34, fontWeight: 700, color: SP_C.text }}>
              PRESENCE PENALTY
            </div>
          </div>
          {/* Visual Node Diversification Dots */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {[false, true, true, true].map((fresh, i) => {
              const pulse = 0.8 + 0.2 * Math.sin(voiceSec * 3.2 + i);
              return (
                <div
                  key={i}
                  style={{
                    width: fresh ? 28 : 22,
                    height: fresh ? 28 : 22,
                    borderRadius: "50%",
                    background: fresh
                      ? `radial-gradient(circle, ${SP_C.cyanBright}, ${SP_C.skyBlue})`
                      : "rgba(148, 163, 184, 0.22)",
                    border: `2px solid ${fresh ? SP_C.cyanBright : SP_C.textDim}`,
                    boxShadow: fresh ? `0 0 18px ${SP_C.cyan}` : "none",
                    scale: fresh ? `${pulse}` : "1",
                  }}
                />
              );
            })}
          </div>
        </HoloCard3D>

        {/* Module 3: Max Output Tokens */}
        <HoloCard3D
          accent={SP_C.neonBlue}
          glow={voiceSec >= 3.9 && voiceSec < 10.5}
          style={{
            width: 820,
            padding: "24px 30px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: interpolate(card3, [0, 1], [0, 1]),
            translate: `0px ${interpolate(card3, [0, 1], [22, 0])}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: SP_MONO, fontSize: 15, fontWeight: 700, color: SP_C.skyBlue, letterSpacing: "0.14em" }}>
                LENGTH CEILING
              </div>
              <div style={{ marginTop: 4, fontFamily: SP_DISPLAY, fontSize: 34, fontWeight: 700, color: SP_C.text }}>
                MAX OUTPUT TOKENS
              </div>
            </div>
            <div style={{ fontFamily: SP_MONO, fontSize: 28, fontWeight: 700, color: SP_C.cyanBright }}>
              {Math.round(tokenFill * 5)} / 512
            </div>
          </div>

          {/* Neon Token Limit Gauge */}
          <div
            style={{
              position: "relative",
              height: 18,
              borderRadius: 99,
              background: "rgba(148, 163, 184, 0.16)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${tokenFill}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${SP_C.neonBlue}, ${SP_C.cyanBright})`,
                boxShadow: `0 0 20px ${SP_C.cyan}`,
              }}
            />
            {/* Hard Limit Marker */}
            <div
              style={{
                position: "absolute",
                right: "16%",
                top: 0,
                bottom: 0,
                width: 4,
                background: SP_C.amber,
                boxShadow: `0 0 12px ${SP_C.amber}`,
              }}
            />
          </div>
        </HoloCard3D>

        {/* Provider Compatibility Matrix */}
        <HoloCard3D
          accent={SP_C.cyan}
          glow={voiceSec >= 10.5}
          style={{
            width: 820,
            padding: "22px 28px",
            opacity: interpolate(matrixEnter, [0, 1], [0, 1]),
            translate: `0px ${interpolate(matrixEnter, [0, 1], [18, 0])}px`,
          }}
        >
          <div
            style={{
              fontFamily: SP_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: SP_C.textMuted,
              marginBottom: 14,
              textAlign: "center",
            }}
          >
            PROVIDER SUPPORT MATRIX
          </div>
          <div style={{ display: "flex", justifyContent: "space-around" }}>
            {providers.map((p) => (
              <div
                key={p.name}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div style={{ fontFamily: SP_MONO, fontSize: 16, fontWeight: 700, color: SP_C.text }}>
                  {p.name}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {p.flags.map((on, j) => (
                    <span
                      key={j}
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background: on ? SP_C.cyan : "rgba(148, 163, 184, 0.2)",
                        boxShadow: on ? `0 0 10px ${SP_C.cyan}` : "none",
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </HoloCard3D>
      </div>
    </SceneFrame>
  );
};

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
  { atSec: 3.1, type: "riser", volume: 0.22 },
  { atSec: 6.4, type: "chime", volume: 0.26 },
];

const CORE_TOKENS = [
  { label: "AI", prob: "40%", angle: -0.55, r: 146, color: TOPP_C.emerald },
  { label: "Tech", prob: "25%", angle: 1.55, r: 146, color: TOPP_C.cyan },
  { label: "Machine", prob: "15%", angle: 3.65, r: 146, color: TOPP_C.violet },
] as const;

const TAIL_TOKENS = [
  { label: "banana", prob: "0.4%", angle: 0.35, r: 274 },
  { label: "cloud", prob: "1.2%", angle: 1.25, r: 278 },
  { label: "table", prob: "0.3%", angle: 2.35, r: 274 },
  { label: "pixel", prob: "1.8%", angle: 3.15, r: 280 },
  { label: "river", prob: "0.5%", angle: 4.35, r: 274 },
  { label: "orbit", prob: "1.1%", angle: 5.3, r: 278 },
] as const;

export const Scene02NucleusConcept: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene2");

  const atomEnter = spring({
    frame: Math.max(0, frame - Math.round(1.2 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const pullProgress = spring({
    frame: Math.max(0, frame - Math.round(5.0 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const footerEnter = spring({
    frame: Math.max(0, frame - Math.round(6.2 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const rot = frame * 0.012;
  const pulse = 1 + Math.sin(frame * 0.08) * 0.03;

  return (
    <SceneFrame
      sceneId="scene2"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-14, 0]}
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
          badge="ALSO CALLED · DECODING STRATEGY"
          title="NUCLEUS SAMPLING"
          subtitle="HIGH-PROBABILITY CANDIDATE CORE"
          accent={TOPP_C.magenta}
        />

        {/* Orbital Nucleus Diagram */}
        <HoloPanel3D
          accent={TOPP_C.violet}
          glow
          style={{
            width: "100%",
            height: 690,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(atomEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(atomEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <svg
            width="780"
            height="660"
            viewBox="-390 -330 780 660"
            style={{ overflow: "visible" }}
          >
            <defs>
              <radialGradient id="nucleusGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={TOPP_C.violet} stopOpacity="0.48" />
                <stop offset="65%" stopColor={TOPP_C.magenta} stopOpacity="0.16" />
                <stop offset="100%" stopColor={TOPP_C.violet} stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Outer vocabulary boundary */}
            <circle
              cx="0"
              cy="0"
              r="302"
              fill="none"
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="1.5"
              strokeDasharray="8 10"
            />
            <text
              x="0"
              y="-314"
              textAnchor="middle"
              fill={TOPP_C.textDim}
              fontFamily={TOPP_MONO}
              fontSize="15"
              fontWeight="700"
              letterSpacing="2"
            >
              LOW-PROBABILITY TAIL (EXCLUDED)
            </text>

            {/* Glowing Nucleus Membrane */}
            <circle cx="0" cy="0" r={216 * pulse} fill="url(#nucleusGlow)" />
            <circle
              cx="0"
              cy="0"
              r={204 * pulse}
              fill="rgba(168, 85, 247, 0.1)"
              stroke={TOPP_C.violetBright}
              strokeWidth="3"
              strokeDasharray="14 8"
              transform={`rotate(${(frame * 0.45).toFixed(2)})`}
            />

            {/* Center Label */}
            <text
              x="0"
              y="-8"
              textAnchor="middle"
              fill={TOPP_C.text}
              fontFamily={TOPP_DISPLAY}
              fontSize="24"
              fontWeight="700"
            >
              NUCLEUS
            </text>
            <text
              x="0"
              y="18"
              textAnchor="middle"
              fill={TOPP_C.violetBright}
              fontFamily={TOPP_MONO}
              fontSize="14"
              fontWeight="700"
              letterSpacing="1.6"
            >
              CANDIDATE GROUP
            </text>

            {/* Tail Tokens outside Nucleus */}
            {TAIL_TOKENS.map((t, i) => {
              const a = t.angle - rot * 0.45;
              const x = Math.cos(a) * t.r;
              const y = Math.sin(a) * t.r;
              const fadeOut = interpolate(pullProgress, [0, 1], [0.75, 0.32]);
              return (
                <g key={t.label} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`} opacity={fadeOut}>
                  <rect
                    x="-54"
                    y="-20"
                    width="108"
                    height="40"
                    rx="12"
                    fill="rgba(15, 23, 42, 0.82)"
                    stroke="rgba(148, 163, 184, 0.25)"
                    strokeWidth="1.2"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill={TOPP_C.textDim}
                    fontFamily={TOPP_MONO}
                    fontSize="15"
                    fontWeight="600"
                  >
                    {t.label} {t.prob}
                  </text>
                  {i % 2 === 0 ? null : null}
                </g>
              );
            })}

            {/* Core High-Probability Tokens gravitating inside Nucleus */}
            {CORE_TOKENS.map((c) => {
              const a = c.angle + rot;
              const curR = interpolate(pullProgress, [0, 1], [c.r + 75, c.r]);
              const x = Math.cos(a) * curR;
              const y = Math.sin(a) * curR;
              return (
                <g key={c.label} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
                  <line
                    x1="0"
                    y1="0"
                    x2={(-x * 0.55).toFixed(1)}
                    y2={(-y * 0.55).toFixed(1)}
                    stroke={c.color}
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                  <rect
                    x="-66"
                    y="-26"
                    width="132"
                    height="52"
                    rx="16"
                    fill="rgba(9, 15, 42, 0.94)"
                    stroke={c.color}
                    strokeWidth="2.2"
                  />
                  <text
                    x="0"
                    y="-2"
                    textAnchor="middle"
                    fill={TOPP_C.text}
                    fontFamily={TOPP_DISPLAY}
                    fontSize="19"
                    fontWeight="700"
                  >
                    {c.label}
                  </text>
                  <text
                    x="0"
                    y="17"
                    textAnchor="middle"
                    fill={c.color}
                    fontFamily={TOPP_MONO}
                    fontSize="15"
                    fontWeight="700"
                  >
                    {c.prob}
                  </text>
                </g>
              );
            })}
          </svg>
        </HoloPanel3D>

        {/* Bottom Strategy Takeaway */}
        <HoloPanel3D
          accent={TOPP_C.emerald}
          glow={voiceSec >= 6.4}
          style={{
            width: "100%",
            padding: "20px 26px",
            opacity: interpolate(footerEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(footerEnter, [0, 1], [20, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TOPP_C.emeraldBright,
                marginBottom: 4,
              }}
            >
              CORE PRINCIPLE
            </div>
            <div
              style={{
                fontFamily: TOPP_DISPLAY,
                fontSize: 27,
                fontWeight: 700,
                color: TOPP_C.text,
              }}
            >
              Keep Highest-Probability Mass
            </div>
          </div>
          <div
            style={{
              padding: "10px 18px",
              borderRadius: 14,
              background: `${TOPP_C.violet}24`,
              border: `1.5px solid ${TOPP_C.violet}88`,
              fontFamily: TOPP_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: TOPP_C.violetBright,
            }}
          >
            Σ P ≥ p
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

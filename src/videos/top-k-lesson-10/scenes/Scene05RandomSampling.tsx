import React from "react";
import { Easing, interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  PromptTerminalBar,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTopKVoice,
} from "../components/TopKPrimitives3D";
import { TOPK_C, TOPK_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 1.0, type: "riser", volume: 0.2 },
  { atSec: 5.5, type: "chime", volume: 0.3 },
  { atSec: 7.4, type: "pop", volume: 0.22 },
];

const describeArcSector = (
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
) => {
  const toRad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startDeg));
  const y1 = cy + r * Math.sin(toRad(startDeg));
  const x2 = cx + r * Math.cos(toRad(endDeg));
  const y2 = cy + r * Math.sin(toRad(endDeg));
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
};

const SECTORS = [
  { label: "it", pct: "50%", start: 0, end: 180, color: TOPK_C.emerald },
  {
    label: "programming",
    pct: "31.25%",
    start: 180,
    end: 292.5,
    color: TOPK_C.cyan,
  },
  { label: "coding", pct: "18.75%", start: 292.5, end: 360, color: "#38BDF8" },
] as const;

export const Scene05RandomSampling: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopKVoice("scene5");

  // 3 full rotations + 123.75 deg lands dead-center on "programming" (180..292.5, mid=236.25)
  const spinDeg = interpolate(voiceSec, [0.8, 5.5], [0, 1203.75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const isPicked = voiceSec >= 5.5;

  const pickedPop = spring({
    frame: Math.max(0, frame - Math.round(5.5 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const insightEnter = spring({
    frame: Math.max(0, frame - Math.round(6.8 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <SceneFrame
      sceneId="scene5"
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
          badge="STEP 04 · RANDOM SAMPLING"
          title="WEIGHTED DRAW"
          accent={isPicked ? TOPK_C.cyan : TOPK_C.emerald}
        />

        {/* Weighted Probability Wheel */}
        <HoloPanel3D
          accent={isPicked ? TOPK_C.cyan : TOPK_C.emerald}
          glow={isPicked}
          style={{
            width: "100%",
            padding: "26px 24px 28px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
          }}
        >
          {/* Fixed Top Pointer */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginBottom: -14,
              zIndex: 4,
            }}
          >
            <div
              style={{
                padding: "4px 16px",
                borderRadius: 999,
                background: isPicked ? `${TOPK_C.cyan}26` : "rgba(15, 23, 42, 0.9)",
                border: `1.5px solid ${isPicked ? TOPK_C.cyan : TOPK_C.textDim}`,
                fontFamily: TOPK_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: isPicked ? TOPK_C.cyanBright : TOPK_C.textMuted,
                marginBottom: 4,
              }}
            >
              {isPicked ? "PICKED: programming (31.25%)" : "SAMPLING..."}
            </div>
            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: "16px solid transparent",
                borderRight: "16px solid transparent",
                borderTop: `24px solid ${isPicked ? TOPK_C.cyanBright : TOPK_C.amberBright}`,
                filter: `drop-shadow(0 0 12px ${isPicked ? TOPK_C.cyan : TOPK_C.amber})`,
              }}
            />
          </div>

          {/* Rotating Wheel SVG */}
          <div style={{ position: "relative", width: 410, height: 410 }}>
            <svg
              width="410"
              height="410"
              viewBox="0 0 410 410"
              style={{
                filter: "drop-shadow(0 14px 34px rgba(0, 0, 0, 0.65))",
              }}
            >
              <g transform={`rotate(${spinDeg} 205 205)`}>
                {SECTORS.map((s) => {
                  const midDeg = (s.start + s.end) / 2;
                  const midRad = ((midDeg - 90) * Math.PI) / 180;
                  const tx = 205 + 118 * Math.cos(midRad);
                  const ty = 205 + 118 * Math.sin(midRad);
                  const isWinner = isPicked && s.label === "programming";

                  return (
                    <g key={s.label}>
                      <path
                        d={describeArcSector(205, 205, 192, s.start, s.end)}
                        fill={s.color}
                        fillOpacity={isWinner ? 0.92 : isPicked ? 0.38 : 0.72}
                        stroke="#020617"
                        strokeWidth="4"
                      />
                      <g transform={`rotate(${-spinDeg} ${tx} ${ty})`}>
                        <text
                          x={tx}
                          y={ty - 8}
                          textAnchor="middle"
                          fill="#020617"
                          fontFamily={TOPK_MONO}
                          fontSize={s.label === "programming" ? 18 : 22}
                          fontWeight="700"
                        >
                          {s.label}
                        </text>
                        <text
                          x={tx}
                          y={ty + 18}
                          textAnchor="middle"
                          fill="#020617"
                          fontFamily={TOPK_MONO}
                          fontSize="18"
                          fontWeight="700"
                        >
                          {s.pct}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>

              {/* Upright Center Hub */}
              <circle
                cx="205"
                cy="205"
                r="42"
                fill="#040B1F"
                stroke={TOPK_C.cyanBright}
                strokeWidth="3"
              />
              <text
                x="205"
                y="212"
                textAnchor="middle"
                fill={TOPK_C.text}
                fontFamily={TOPK_MONO}
                fontSize="18"
                fontWeight="700"
              >
                RNG
              </text>
            </svg>
          </div>

          {/* Legend Strip */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-around",
              gap: 12,
            }}
          >
            {SECTORS.map((s) => {
              const isWinner = isPicked && s.label === "programming";
              return (
                <div
                  key={s.label}
                  style={{
                    flex: 1,
                    padding: "10px 12px",
                    borderRadius: 12,
                    background: isWinner ? `${s.color}28` : "rgba(15, 23, 42, 0.7)",
                    border: `1.5px solid ${isWinner ? s.color : TOPK_C.borderSubtle}`,
                    textAlign: "center",
                    fontFamily: TOPK_MONO,
                  }}
                >
                  <div style={{ fontSize: 18, fontWeight: 700, color: TOPK_C.text }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: s.color }}>
                    {s.pct}
                  </div>
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Completed Prompt Output */}
        <div
          style={{
            width: "100%",
            transform: `scale(${interpolate(pickedPop, [0, 1], [0.96, 1])})`,
          }}
        >
          <PromptTerminalBar
            text="I love programming because"
            completionToken={isPicked ? "programming" : undefined}
            completionAccent={TOPK_C.cyan}
          />
        </div>

        {/* Non-Deterministic Insight Callout */}
        <div
          style={{
            width: "100%",
            padding: "14px 24px",
            borderRadius: 16,
            background: `${TOPK_C.amber}18`,
            border: `1.5px solid ${TOPK_C.amber}88`,
            fontFamily: TOPK_MONO,
            fontSize: 20,
            fontWeight: 700,
            color: TOPK_C.amberBright,
            textAlign: "center",
            opacity: interpolate(insightEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(insightEnter, [0, 1], [16, 0])}px)`,
          }}
        >
          HIGHEST PROBABILITY (#1) IS NOT ALWAYS PICKED
        </div>
      </div>
    </SceneFrame>
  );
};

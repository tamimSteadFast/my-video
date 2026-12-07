import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SceneFrame,
  SceneTitleBlock,
  useEmbVoice,
} from "../components/EmbeddingsPrimitives3D";
import { EMB_C, EMB_DISPLAY, EMB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 2.6, type: "chime", volume: 0.26 },
  { atSec: 6.4, type: "pop", volume: 0.24 },
];

export const Scene06CosineSimilarity: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene6");

  const cardEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const formulaEnter = spring({
    frame: Math.max(0, frame - Math.round(2.0 * fps)),
    fps,
    config: SPRING_LASER,
  });

  // Smoothly sweep angle between Vector A (fixed at -62 deg) and Vector B:
  // 0..5.8s: Close angle (12 deg -> cos = 0.98, King <-> Queen)
  // 5.8..8.0s: Sweeps open to 78 deg (cos = 0.21, King <-> Apple)
  // 8.0..11.13s: Sweeps back to 16 deg (cos = 0.96, Meaning Match)
  const angleDeg = interpolate(
    voiceSec,
    [0, 1.5, 5.6, 7.6, 9.2, 10.6],
    [34, 12, 12, 78, 78, 16],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cosVal = Math.cos((angleDeg * Math.PI) / 180);
  const isHighMatch = cosVal >= 0.7;
  const activeAccent = isHighMatch ? EMB_C.emerald : EMB_C.rose;

  // SVG vector geometry
  const ox = 150;
  const oy = 385;
  const len = 300;
  const baseRad = (-74 * Math.PI) / 180;
  const vecBRad = ((-74 + angleDeg) * Math.PI) / 180;

  const ax = ox + Math.cos(baseRad) * len;
  const ay = oy + Math.sin(baseRad) * len;
  const bx = ox + Math.cos(vecBRad) * len;
  const by = oy + Math.sin(vecBRad) * len;

  const arcR = 112;
  const arcStartX = ox + Math.cos(baseRad) * arcR;
  const arcStartY = oy + Math.sin(baseRad) * arcR;
  const arcEndX = ox + Math.cos(vecBRad) * arcR;
  const arcEndY = oy + Math.sin(vecBRad) * arcR;
  const midRad = (baseRad + vecBRad) / 2;
  const labelX = ox + Math.cos(vecBRad) * (arcR + 40) + 26;
  const labelY = oy + Math.sin(midRad) * (arcR + 40);

  return (
    <SceneFrame
      sceneId="scene6"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.988, 1.022]}
    >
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
        <SceneTitleBlock
          badge="SIMILARITY METRIC · GEOMETRY"
          title="COSINE SIMILARITY"
          subtitle="MEASURING THE ANGLE BETWEEN TWO VECTORS"
          accent={activeAccent}
        />

        {/* Live Geometric Protractor Panel */}
        <HoloPanel3D
          accent={activeAccent}
          glow
          style={{
            width: "100%",
            padding: "22px 24px",
            opacity: interpolate(cardEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.95, 1])})`,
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
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: EMB_C.cyanBright,
              }}
            >
              LIVE ANGLE METER
            </span>
            <PillTag
              text={isHighMatch ? "HIGH SEMANTIC MATCH" : "LOW SEMANTIC MATCH"}
              accent={activeAccent}
            />
          </div>

          <svg width="100%" height="440" viewBox="0 0 800 440">
            {/* Radar rings */}
            {[112, 205, 300].map((r) => (
              <path
                key={r}
                d={`M ${ox} ${oy - r} A ${r} ${r} 0 0 1 ${ox + r} ${oy}`}
                fill="none"
                stroke="rgba(148,163,184,0.16)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
            ))}

            {/* Axes */}
            <line
              x1={ox}
              y1={oy}
              x2={ox + 360}
              y2={oy}
              stroke="rgba(148,163,184,0.35)"
              strokeWidth="2"
            />
            <line
              x1={ox}
              y1={oy}
              x2={ox}
              y2={oy - 340}
              stroke="rgba(148,163,184,0.35)"
              strokeWidth="2"
            />

            {/* Angle wedge fill */}
            <path
              d={`M ${ox} ${oy} L ${arcStartX} ${arcStartY} A ${arcR} ${arcR} 0 0 1 ${arcEndX} ${arcEndY} Z`}
              fill={`${activeAccent}26`}
            />
            <path
              d={`M ${arcStartX} ${arcStartY} A ${arcR} ${arcR} 0 0 1 ${arcEndX} ${arcEndY}`}
              fill="none"
              stroke={activeAccent}
              strokeWidth="3.5"
            />

            {/* Angle theta label */}
            <text
              x={labelX}
              y={labelY}
              fill={EMB_C.text}
              fontFamily={EMB_MONO}
              fontSize="22"
              fontWeight="700"
            >
              θ = {Math.round(angleDeg)}°
            </text>

            {/* Vector A */}
            <line
              x1={ox}
              y1={oy}
              x2={ax}
              y2={ay}
              stroke={EMB_C.cyan}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx={ax} cy={ay} r="9" fill={EMB_C.cyanBright} />
            <text
              x={ax + 16}
              y={ay - 8}
              fill={EMB_C.cyanBright}
              fontFamily={EMB_DISPLAY}
              fontSize="24"
              fontWeight="700"
            >
              VECTOR A (KING)
            </text>

            {/* Vector B */}
            <line
              x1={ox}
              y1={oy}
              x2={bx}
              y2={by}
              stroke={activeAccent}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx={bx} cy={by} r="9" fill={activeAccent} />
            <text
              x={bx + 16}
              y={by + 6}
              fill={activeAccent}
              fontFamily={EMB_DISPLAY}
              fontSize="24"
              fontWeight="700"
            >
              {isHighMatch ? "VECTOR B (QUEEN)" : "VECTOR B (APPLE)"}
            </text>

            {/* Origin Dot */}
            <circle cx={ox} cy={oy} r="7" fill={EMB_C.text} />

            {/* Live Score Readout Box */}
            <rect
              x="545"
              y="40"
              width="225"
              height="136"
              rx="20"
              fill="rgba(3, 6, 20, 0.90)"
              stroke={activeAccent}
              strokeWidth="2"
            />
            <text
              x="657"
              y="76"
              textAnchor="middle"
              fill={EMB_C.textMuted}
              fontFamily={EMB_MONO}
              fontSize="15"
              fontWeight="700"
            >
              COSINE SCORE
            </text>
            <text
              x="657"
              y="138"
              textAnchor="middle"
              fill={activeAccent}
              fontFamily={EMB_MONO}
              fontSize="54"
              fontWeight="700"
            >
              {cosVal.toFixed(2)}
            </text>
          </svg>
        </HoloPanel3D>

        {/* Formula & Interpretation Footer */}
        <HoloPanel3D
          accent={EMB_C.cyan}
          glow={voiceSec >= 2.0}
          style={{
            width: "100%",
            padding: "24px 26px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            opacity: interpolate(formulaEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(formulaEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: EMB_MONO,
              fontSize: 28,
              fontWeight: 700,
              color: EMB_C.cyanBright,
              letterSpacing: "0.02em",
            }}
          >
            cos(θ) = (A · B) / (‖A‖ × ‖B‖)
          </div>
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                background: `${EMB_C.emerald}1A`,
                border: `1px solid ${EMB_C.emerald}66`,
                textAlign: "center",
                fontFamily: EMB_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: EMB_C.emeraldBright,
              }}
            >
              SCORE -&gt; 1.0 · SIMILAR MEANING
            </div>
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                background: `${EMB_C.rose}1A`,
                border: `1px solid ${EMB_C.rose}66`,
                textAlign: "center",
                fontFamily: EMB_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: EMB_C.roseBright,
              }}
            >
              SCORE -&gt; 0.0 · UNRELATED
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

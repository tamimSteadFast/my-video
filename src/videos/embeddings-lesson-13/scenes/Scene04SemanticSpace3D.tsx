import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useEmbVoice,
} from "../components/EmbeddingsPrimitives3D";
import { EMB_C, EMB_DISPLAY, EMB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 3.2, type: "pop", volume: 0.25 },
  { atSec: 5.8, type: "chime", volume: 0.28 },
  { atSec: 9.8, type: "click", volume: 0.26 },
];

export const Scene04SemanticSpace3D: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene4");

  const mapEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const kingProg = spring({
    frame: Math.max(0, frame - Math.round(2.0 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const queenProg = spring({
    frame: Math.max(0, frame - Math.round(3.0 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const clusterProg = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const appleProg = spring({
    frame: Math.max(0, frame - Math.round(9.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.22);

  // Origin of 3D projected plot inside 800x580 SVG
  const ox = 160;
  const oy = 470;

  const kingX = interpolate(kingProg, [0, 1], [ox, 280]);
  const kingY = interpolate(kingProg, [0, 1], [oy, 180]);

  const queenX = interpolate(queenProg, [0, 1], [ox, 370]);
  const queenY = interpolate(queenProg, [0, 1], [oy, 225]);

  const appleX = interpolate(appleProg, [0, 1], [ox, 665]);
  const appleY = interpolate(appleProg, [0, 1], [oy, 405]);

  const isApplePhase = voiceSec >= 9.4;

  return (
    <SceneFrame
      sceneId="scene4"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.025]}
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
          badge="LATENT GEOMETRY · PROXIMITY"
          title="SEMANTIC VECTOR SPACE"
          subtitle="SIMILAR MEANING = CLOSER COORDINATES"
          accent={isApplePhase ? EMB_C.rose : EMB_C.gold}
        />

        {/* Interactive 3D-Projected Coordinate Space Map */}
        <HoloPanel3D
          accent={EMB_C.violet}
          glow
          style={{
            width: "100%",
            padding: "20px 20px",
            opacity: interpolate(mapEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(mapEnter, [0, 1], [0.95, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
              padding: "0 8px",
            }}
          >
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: EMB_C.violetBright,
              }}
            >
              3D EMBEDDING PROJECTION
            </span>
            <PillTag
              text={isApplePhase ? "OUTLIER DETECTED" : "ROYALTY CLUSTER"}
              accent={isApplePhase ? EMB_C.rose : EMB_C.emerald}
            />
          </div>

          <svg width="100%" height="570" viewBox="0 0 800 570">
            {/* Subtle coordinate grid */}
            {[120, 220, 320, 420].map((y) => (
              <line
                key={`h-${y}`}
                x1="70"
                y1={y}
                x2="750"
                y2={y}
                stroke="rgba(148,163,184,0.12)"
                strokeWidth="1"
              />
            ))}
            {[240, 380, 520, 660].map((x) => (
              <line
                key={`v-${x}`}
                x1={x}
                y1="70"
                x2={x}
                y2="510"
                stroke="rgba(148,163,184,0.12)"
                strokeWidth="1"
              />
            ))}

            {/* 3D Axes from origin */}
            <line
              x1={ox}
              y1={oy}
              x2="740"
              y2={oy}
              stroke={EMB_C.cyan}
              strokeWidth="2.2"
              opacity={0.7}
            />
            <line
              x1={ox}
              y1={oy}
              x2={ox}
              y2="65"
              stroke={EMB_C.violet}
              strokeWidth="2.2"
              opacity={0.7}
            />
            <line
              x1={ox}
              y1={oy}
              x2="65"
              y2="545"
              stroke={EMB_C.gold}
              strokeWidth="2"
              strokeDasharray="6 6"
              opacity={0.6}
            />
            <text
              x="715"
              y={oy - 12}
              fill={EMB_C.cyanBright}
              fontFamily={EMB_MONO}
              fontSize="15"
              fontWeight="700"
            >
              DIM X
            </text>
            <text
              x={ox - 62}
              y="80"
              fill={EMB_C.violetBright}
              fontFamily={EMB_MONO}
              fontSize="15"
              fontWeight="700"
            >
              DIM Y
            </text>

            {/* Royalty Cluster Halo */}
            <ellipse
              cx="325"
              cy="202"
              rx={135 * clusterProg}
              ry={92 * clusterProg}
              fill="rgba(16, 185, 129, 0.12)"
              stroke={EMB_C.emerald}
              strokeWidth="2"
              strokeDasharray="8 6"
              opacity={clusterProg * 0.9}
            />
            {clusterProg > 0.3 ? (
              <text
                x="325"
                y="96"
                textAnchor="middle"
                fill={EMB_C.emeraldBright}
                fontFamily={EMB_MONO}
                fontSize="16"
                fontWeight="700"
                opacity={clusterProg}
              >
                ROYALTY CLUSTER · CLOSE
              </text>
            ) : null}

            {/* Vectors from origin */}
            <line
              x1={ox}
              y1={oy}
              x2={kingX}
              y2={kingY}
              stroke={EMB_C.gold}
              strokeWidth="3.5"
              opacity={kingProg}
            />
            <line
              x1={ox}
              y1={oy}
              x2={queenX}
              y2={queenY}
              stroke={EMB_C.violet}
              strokeWidth="3.5"
              opacity={queenProg}
            />

            {/* Short Bridge between King & Queen */}
            <line
              x1={kingX}
              y1={kingY}
              x2={queenX}
              y2={queenY}
              stroke={EMB_C.emerald}
              strokeWidth="4"
              opacity={clusterProg * pulse}
            />

            {/* Distant Apple Vector & Long Dashed Gap */}
            <line
              x1={ox}
              y1={oy}
              x2={appleX}
              y2={appleY}
              stroke={EMB_C.rose}
              strokeWidth="3.5"
              opacity={appleProg}
            />
            <line
              x1={queenX}
              y1={queenY}
              x2={appleX}
              y2={appleY}
              stroke={EMB_C.rose}
              strokeWidth="2.5"
              strokeDasharray="10 8"
              opacity={appleProg * 0.85}
            />
            {appleProg > 0.4 ? (
              <g opacity={appleProg}>
                <rect
                  x="468"
                  y="296"
                  width="136"
                  height="32"
                  rx="16"
                  fill="rgba(244, 63, 94, 0.22)"
                  stroke={EMB_C.rose}
                  strokeWidth="1.5"
                />
                <text
                  x="536"
                  y="317"
                  textAnchor="middle"
                  fill={EMB_C.roseBright}
                  fontFamily={EMB_MONO}
                  fontSize="14"
                  fontWeight="700"
                >
                  FAR APART
                </text>
              </g>
            ) : null}

            {/* King Node */}
            <g opacity={kingProg}>
              <circle
                cx={kingX}
                cy={kingY}
                r="22"
                fill={`${EMB_C.gold}30`}
                stroke={EMB_C.gold}
                strokeWidth="3"
              />
              <circle cx={kingX} cy={kingY} r="7" fill={EMB_C.goldBright} />
              <text
                x={kingX - 18}
                y={kingY - 30}
                textAnchor="middle"
                fill={EMB_C.goldBright}
                fontFamily={EMB_DISPLAY}
                fontSize="24"
                fontWeight="700"
              >
                KING
              </text>
            </g>

            {/* Queen Node */}
            <g opacity={queenProg}>
              <circle
                cx={queenX}
                cy={queenY}
                r="22"
                fill={`${EMB_C.violet}30`}
                stroke={EMB_C.violet}
                strokeWidth="3"
              />
              <circle cx={queenX} cy={queenY} r="7" fill={EMB_C.violetBright} />
              <text
                x={queenX + 34}
                y={queenY - 26}
                textAnchor="middle"
                fill={EMB_C.violetBright}
                fontFamily={EMB_DISPLAY}
                fontSize="24"
                fontWeight="700"
              >
                QUEEN
              </text>
            </g>

            {/* Apple Node */}
            <g opacity={appleProg}>
              <circle
                cx={appleX}
                cy={appleY}
                r="24"
                fill={`${EMB_C.rose}30`}
                stroke={EMB_C.rose}
                strokeWidth="3"
              />
              <circle cx={appleX} cy={appleY} r="7" fill={EMB_C.roseBright} />
              <text
                x={appleX}
                y={appleY + 46}
                textAnchor="middle"
                fill={EMB_C.roseBright}
                fontFamily={EMB_DISPLAY}
                fontSize="24"
                fontWeight="700"
              >
                APPLE
              </text>
            </g>
          </svg>
        </HoloPanel3D>

        {/* Bottom Distance Comparison Chips */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          <HoloPanel3D
            accent={EMB_C.emerald}
            glow={!isApplePhase && voiceSec >= 5.4}
            style={{
              padding: "20px 20px",
              textAlign: "center",
              opacity: interpolate(clusterProg, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                fontFamily: EMB_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: EMB_C.emeraldBright,
                letterSpacing: "0.12em",
                marginBottom: 6,
              }}
            >
              KING &lt;-&gt; QUEEN
            </div>
            <div
              style={{
                fontFamily: EMB_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: EMB_C.text,
              }}
            >
              NEARBY VECTORS
            </div>
          </HoloPanel3D>

          <HoloPanel3D
            accent={EMB_C.rose}
            glow={isApplePhase}
            style={{
              padding: "20px 20px",
              textAlign: "center",
              opacity: interpolate(appleProg, [0, 1], [0, 1]),
            }}
          >
            <div
              style={{
                fontFamily: EMB_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: EMB_C.roseBright,
                letterSpacing: "0.12em",
                marginBottom: 6,
              }}
            >
              KING &lt;-&gt; APPLE
            </div>
            <div
              style={{
                fontFamily: EMB_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: EMB_C.text,
              }}
            >
              DISTANT VECTOR
            </div>
          </HoloPanel3D>
        </div>
      </div>
    </SceneFrame>
  );
};

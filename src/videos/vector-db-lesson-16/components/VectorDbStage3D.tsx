import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { VDB_C, VDB_TOTAL_FRAMES } from "../config";

type VectorNode = {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly speed: number;
  readonly phase: number;
  readonly color: string;
};

const NODES: readonly VectorNode[] = [
  { id: 0, x: 14, y: 16, r: 4, speed: 0.025, phase: 0.2, color: VDB_C.violetBright },
  { id: 1, x: 82, y: 14, r: 5, speed: 0.02, phase: 1.1, color: VDB_C.cyanNeon },
  { id: 2, x: 26, y: 31, r: 3.5, speed: 0.03, phase: 2.3, color: VDB_C.cyanBright },
  { id: 3, x: 74, y: 29, r: 4.5, speed: 0.018, phase: 0.8, color: VDB_C.emeraldBright },
  { id: 4, x: 12, y: 52, r: 5, speed: 0.022, phase: 1.7, color: VDB_C.violet },
  { id: 5, x: 88, y: 48, r: 4, speed: 0.028, phase: 2.9, color: VDB_C.cyanNeon },
  { id: 6, x: 34, y: 66, r: 3.5, speed: 0.021, phase: 0.5, color: VDB_C.emerald },
  { id: 7, x: 68, y: 64, r: 5, speed: 0.026, phase: 1.4, color: VDB_C.violetBright },
  { id: 8, x: 19, y: 81, r: 4, speed: 0.024, phase: 2.1, color: VDB_C.amberBright },
  { id: 9, x: 81, y: 79, r: 4.5, speed: 0.019, phase: 0.9, color: VDB_C.cyanBright },
  { id: 10, x: 48, y: 22, r: 3.5, speed: 0.027, phase: 1.8, color: VDB_C.violetBright },
  { id: 11, x: 52, y: 76, r: 4, speed: 0.023, phase: 2.7, color: VDB_C.emeraldBright },
];

const EDGES: readonly [number, number][] = [
  [0, 2],
  [2, 10],
  [10, 1],
  [1, 3],
  [2, 4],
  [3, 5],
  [4, 6],
  [6, 7],
  [7, 5],
  [6, 8],
  [8, 11],
  [11, 9],
  [7, 9],
];

/**
 * Unbroken persistent 3D perspective vector-space stage behind all 10 scenes.
 */
export const VectorDbStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / Math.max(1, VDB_TOTAL_FRAMES);

  const gridShiftY = (frame * 0.45) % 96;
  const orb1X = interpolate(Math.sin(frame * 0.008), [-1, 1], [12, 34]);
  const orb1Y = interpolate(Math.cos(frame * 0.006), [-1, 1], [10, 28]);
  const orb2X = interpolate(Math.cos(frame * 0.007), [-1, 1], [62, 86]);
  const orb2Y = interpolate(Math.sin(frame * 0.009), [-1, 1], [54, 78]);
  const scanY = ((frame * 2.1) % 2100) - 90;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(175deg, ${VDB_C.bg} 0%, ${VDB_C.bgDeep} 52%, #050718 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Ambient volumetric violet & cyan nebulas */}
      <div
        style={{
          position: "absolute",
          left: `${orb1X}%`,
          top: `${orb1Y}%`,
          width: 720,
          height: 720,
          marginLeft: -360,
          marginTop: -360,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.20) 0%, rgba(139, 92, 246, 0.04) 48%, transparent 72%)",
          filter: "blur(24px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          width: 680,
          height: 680,
          marginLeft: -340,
          marginTop: -340,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.16) 0%, rgba(16, 185, 129, 0.04) 50%, transparent 74%)",
          filter: "blur(28px)",
        }}
      />

      {/* 3D Perspective Coordinate Floor & Ceiling Lattice */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 900,
          overflow: "hidden",
          opacity: 0.34,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "-30%",
            right: "-30%",
            bottom: -140,
            height: 820,
            transform: "rotateX(68deg)",
            transformOrigin: "bottom center",
            backgroundImage: `
              linear-gradient(to right, rgba(139, 92, 246, 0.22) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(34, 211, 238, 0.18) 1px, transparent 1px)
            `,
            backgroundSize: "96px 96px",
            backgroundPosition: `0px ${gridShiftY}px`,
            maskImage: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 92%)",
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 92%)",
          }}
        />
      </div>

      {/* Subtle Vector Lattice Constellation */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.42 }}
      >
        {EDGES.map(([aIdx, bIdx], idx) => {
          const a = NODES[aIdx];
          const b = NODES[bIdx];
          const ax = (a.x / 100) * 1080 + Math.sin(frame * a.speed + a.phase) * 14;
          const ay = (a.y / 100) * 1920 + Math.cos(frame * a.speed + a.phase) * 18;
          const bx = (b.x / 100) * 1080 + Math.sin(frame * b.speed + b.phase) * 14;
          const by = (b.y / 100) * 1920 + Math.cos(frame * b.speed + b.phase) * 18;
          const pulse = 0.14 + 0.12 * Math.sin(frame * 0.03 + idx);

          return (
            <line
              key={`${aIdx}-${bIdx}`}
              x1={ax}
              y1={ay}
              x2={bx}
              y2={by}
              stroke={idx % 2 === 0 ? VDB_C.violet : VDB_C.cyan}
              strokeWidth={1.3}
              strokeOpacity={pulse}
              strokeDasharray="6 8"
            />
          );
        })}

        {NODES.map((n) => {
          const nx = (n.x / 100) * 1080 + Math.sin(frame * n.speed + n.phase) * 14;
          const ny = (n.y / 100) * 1920 + Math.cos(frame * n.speed + n.phase) * 18;
          const glowOpacity = 0.35 + 0.35 * Math.sin(frame * 0.04 + n.phase);
          return (
            <g key={n.id}>
              <circle
                cx={nx}
                cy={ny}
                r={n.r * 3.2}
                fill={n.color}
                opacity={glowOpacity * 0.22}
              />
              <circle
                cx={nx}
                cy={ny}
                r={n.r}
                fill={n.color}
                opacity={0.75}
              />
            </g>
          );
        })}
      </svg>

      {/* Subtle horizontal semantic scanline */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: scanY,
          height: 3,
          background: `linear-gradient(90deg, transparent 0%, ${VDB_C.cyan}44 35%, ${VDB_C.violetBright}55 50%, ${VDB_C.cyan}44 65%, transparent 100%)`,
          opacity: 0.45 + 0.2 * Math.sin(progress * Math.PI * 8),
        }}
      />
    </AbsoluteFill>
  );
};

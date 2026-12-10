import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AGT_C, AGT_TOTAL_FRAMES } from "../config";

type OrbitalNode = {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly speed: number;
  readonly phase: number;
  readonly color: string;
};

const ORBITAL_NODES: readonly OrbitalNode[] = [
  { id: 0, x: 14, y: 15, r: 4.5, speed: 0.024, phase: 0.3, color: AGT_C.tealBright },
  { id: 1, x: 84, y: 13, r: 5, speed: 0.019, phase: 1.2, color: AGT_C.indigoBright },
  { id: 2, x: 28, y: 30, r: 3.5, speed: 0.028, phase: 2.1, color: AGT_C.amberBright },
  { id: 3, x: 76, y: 28, r: 4.5, speed: 0.021, phase: 0.7, color: AGT_C.tealSoft },
  { id: 4, x: 11, y: 50, r: 5, speed: 0.023, phase: 1.8, color: AGT_C.indigoBright },
  { id: 5, x: 89, y: 49, r: 4, speed: 0.026, phase: 2.7, color: AGT_C.emeraldBright },
  { id: 6, x: 32, y: 67, r: 4, speed: 0.02, phase: 0.5, color: AGT_C.tealBright },
  { id: 7, x: 70, y: 65, r: 5, speed: 0.025, phase: 1.5, color: AGT_C.amberBright },
  { id: 8, x: 18, y: 83, r: 4, speed: 0.022, phase: 2.4, color: AGT_C.emeraldBright },
  { id: 9, x: 82, y: 81, r: 4.5, speed: 0.018, phase: 0.9, color: AGT_C.indigoBright },
  { id: 10, x: 50, y: 20, r: 4, speed: 0.027, phase: 1.6, color: AGT_C.tealBright },
  { id: 11, x: 51, y: 78, r: 4.5, speed: 0.021, phase: 2.9, color: AGT_C.tealSoft },
];

const AGENT_LINKS: readonly [number, number][] = [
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
  [10, 3],
];

/**
 * Unbroken persistent 3D perspective "Autonomous Orbital Command" stage behind all 7 scenes.
 */
export const AiAgentStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / Math.max(1, AGT_TOTAL_FRAMES);

  const gridShiftY = (frame * 0.5) % 96;
  const orb1X = interpolate(Math.sin(frame * 0.007), [-1, 1], [14, 38]);
  const orb1Y = interpolate(Math.cos(frame * 0.0055), [-1, 1], [12, 30]);
  const orb2X = interpolate(Math.cos(frame * 0.0065), [-1, 1], [62, 86]);
  const orb2Y = interpolate(Math.sin(frame * 0.0085), [-1, 1], [54, 78]);
  const ringRot = (frame * 0.14) % 360;
  const scanY = ((frame * 2.2) % 2100) - 90;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(175deg, ${AGT_C.bg} 0%, ${AGT_C.bgDeep} 52%, #050919 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Volumetric ambient teal & indigo nebulas */}
      <div
        style={{
          position: "absolute",
          left: `${orb1X}%`,
          top: `${orb1Y}%`,
          width: 760,
          height: 760,
          marginLeft: -380,
          marginTop: -380,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(20, 184, 166, 0.22) 0%, rgba(20, 184, 166, 0.05) 48%, transparent 72%)",
          filter: "blur(26px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: `${orb2X}%`,
          top: `${orb2Y}%`,
          width: 720,
          height: 720,
          marginLeft: -360,
          marginTop: -360,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.20) 0%, rgba(245, 158, 11, 0.04) 50%, transparent 74%)",
          filter: "blur(28px)",
        }}
      />

      {/* Subtle rotating orbital radar rings */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.16 }}
      >
        <g transform={`translate(540 940) rotate(${ringRot})`}>
          <circle
            r={420}
            fill="none"
            stroke={AGT_C.tealBright}
            strokeWidth={1.5}
            strokeDasharray="16 24"
          />
          <circle
            r={580}
            fill="none"
            stroke={AGT_C.indigoBright}
            strokeWidth={1}
            strokeDasharray="6 18"
          />
        </g>
      </svg>

      {/* 3D Perspective Command Floor Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 920,
          overflow: "hidden",
          opacity: 0.34,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "-30%",
            right: "-30%",
            bottom: -150,
            height: 840,
            transform: "rotateX(68deg)",
            transformOrigin: "bottom center",
            backgroundImage: `
              linear-gradient(to right, rgba(45, 212, 191, 0.22) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(99, 102, 241, 0.20) 1px, transparent 1px)
            `,
            backgroundSize: "96px 96px",
            backgroundPosition: `0px ${gridShiftY}px`,
            maskImage: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 92%)",
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 92%)",
          }}
        />
      </div>

      {/* Floating autonomous node-graph constellation */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, opacity: 0.44 }}
      >
        {AGENT_LINKS.map(([aIdx, bIdx], idx) => {
          const a = ORBITAL_NODES[aIdx];
          const b = ORBITAL_NODES[bIdx];
          const ax = (a.x / 100) * 1080 + Math.sin(frame * a.speed + a.phase) * 16;
          const ay = (a.y / 100) * 1920 + Math.cos(frame * a.speed + a.phase) * 14;
          const bx = (b.x / 100) * 1080 + Math.sin(frame * b.speed + b.phase) * 16;
          const by = (b.y / 100) * 1920 + Math.cos(frame * b.speed + b.phase) * 14;
          const pulse = 0.16 + 0.14 * Math.sin(frame * 0.04 + idx);
          return (
            <line
              key={`${aIdx}-${bIdx}`}
              x1={ax}
              y1={ay}
              x2={bx}
              y2={by}
              stroke={idx % 2 === 0 ? AGT_C.tealBright : AGT_C.indigoBright}
              strokeWidth={1.3}
              strokeOpacity={pulse}
            />
          );
        })}

        {ORBITAL_NODES.map((n) => {
          const cx = (n.x / 100) * 1080 + Math.sin(frame * n.speed + n.phase) * 16;
          const cy = (n.y / 100) * 1920 + Math.cos(frame * n.speed + n.phase) * 14;
          const glow = 0.45 + 0.35 * Math.sin(frame * 0.05 + n.phase);
          return (
            <g key={n.id}>
              <circle cx={cx} cy={cy} r={n.r * 2.8} fill={n.color} opacity={glow * 0.18} />
              <circle cx={cx} cy={cy} r={n.r} fill={n.color} opacity={glow} />
            </g>
          );
        })}
      </svg>

      {/* Subtle telemetry scanline */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: scanY,
          height: 3,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(45, 212, 191, 0.28) 50%, transparent 100%)",
          boxShadow: "0 0 18px rgba(45, 212, 191, 0.35)",
          opacity: 0.45,
        }}
      />

      {/* Top continuous lesson progress filament */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: 5,
          width: `${Math.min(100, Math.max(0, progress * 100))}%`,
          background: `linear-gradient(90deg, ${AGT_C.tealBright}, ${AGT_C.indigoBright}, ${AGT_C.amberBright})`,
          boxShadow: `0 0 14px ${AGT_C.tealGlow}`,
        }}
      />
    </AbsoluteFill>
  );
};

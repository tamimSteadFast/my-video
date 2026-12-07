import React, { useEffect, useRef } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TOPP_C, TOPP_SCENE_STARTS, TOPP_TOTAL_FRAMES } from "../config";

type Vec3 = { x: number; y: number; z: number };

const seeded = (index: number, salt: number): number => {
  const v = Math.sin(index * 131.7 + salt * 293.3) * 43758.5453123;
  return v - Math.floor(v);
};

const ORBIT_NODE_COUNT = 52;
const PARTICLE_COUNT = 86;

const ORBIT_NODES: readonly (Vec3 & { ring: number; phase: number; speed: number })[] =
  Array.from({ length: ORBIT_NODE_COUNT }, (_, i) => {
    const ring = i % 3;
    const baseR = ring === 0 ? 270 : ring === 1 ? 410 : 570;
    const angle = (i / ORBIT_NODE_COUNT) * Math.PI * 2 * 3 + seeded(i, 1) * 0.6;
    const elev = (seeded(i, 2) - 0.5) * (ring === 0 ? 140 : 280);
    return {
      x: Math.cos(angle) * baseR,
      y: elev,
      z: Math.sin(angle) * baseR,
      ring,
      phase: seeded(i, 3) * Math.PI * 2,
      speed: (ring === 0 ? 0.55 : ring === 1 ? -0.35 : 0.22) * (0.85 + seeded(i, 4) * 0.3),
    };
  });

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  x: (seeded(i, 5) - 0.5) * 1440,
  y: (seeded(i, 6) - 0.5) * 2240,
  z: seeded(i, 7) * 900 + 180,
  size: 1.3 + seeded(i, 8) * 3.1,
  speed: 0.32 + seeded(i, 9) * 0.85,
  hue: i % 4 === 0 ? "violet" : i % 4 === 1 ? "magenta" : i % 4 === 2 ? "cyan" : "emerald",
}));

export const TopPStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stops = [
    TOPP_SCENE_STARTS.scene1,
    TOPP_SCENE_STARTS.scene2,
    TOPP_SCENE_STARTS.scene3,
    TOPP_SCENE_STARTS.scene4,
    TOPP_SCENE_STARTS.scene5,
    TOPP_SCENE_STARTS.scene6,
    TOPP_SCENE_STARTS.scene7,
    TOPP_SCENE_STARTS.scene8,
    TOPP_SCENE_STARTS.scene9,
    TOPP_TOTAL_FRAMES,
  ];

  const camPanX = interpolate(
    frame,
    stops,
    [0, -35, 32, 0, -28, 45, 0, -30, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Nucleus ring expansion factor changes dynamically across scenes
  const nucleusScale = interpolate(
    frame,
    stops,
    [1.0, 0.86, 1.05, 0.92, 1.18, 1.02, 1.12, 0.96, 1.04, 1.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const violetIntensity = interpolate(
    frame,
    stops,
    [0.85, 1.0, 0.8, 0.92, 1.0, 0.95, 0.88, 0.78, 0.95, 0.9],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cyanIntensity = interpolate(
    frame,
    stops,
    [0.75, 0.52, 0.88, 0.65, 0.6, 0.95, 0.72, 0.85, 0.68, 0.65],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const emeraldIntensity = interpolate(
    frame,
    stops,
    [0.35, 0.55, 0.52, 0.95, 0.92, 0.42, 0.78, 0.85, 0.62, 0.6],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const amberIntensity = interpolate(
    frame,
    stops,
    [0.15, 0.18, 0.45, 0.95, 0.4, 0.25, 0.55, 0.35, 0.45, 0.4],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const t = frame / fps;
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5 - camPanX * 0.6;
    const cy = height * 0.47;
    const fov = 940;

    const yaw = t * 0.08 + (camPanX / 120) * 0.16;
    const pitch = Math.sin(t * 0.14) * 0.08 - 0.12;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const project = (p: Vec3) => {
      const rx = p.x * cosY - p.z * sinY;
      const rz1 = p.x * sinY + p.z * cosY;
      const ry = p.y * cosP - rz1 * sinP;
      const rz = p.y * sinP + rz1 * cosP + 1160;
      const scale = fov / Math.max(120, rz);
      return {
        x: cx + rx * scale,
        y: cy + ry * scale,
        z: rz,
        scale,
      };
    };

    // 1. Perspective 3D digital floor grid
    ctx.save();
    ctx.lineWidth = 1;
    const gridY = 670;
    const gridSpan = 1120;
    const gridStep = 140;

    for (let gx = -gridSpan; gx <= gridSpan; gx += gridStep) {
      const p1 = project({ x: gx, y: gridY, z: -720 });
      const p2 = project({ x: gx, y: gridY, z: 760 });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(168, 85, 247, ${(0.055 + violetIntensity * 0.05).toFixed(3)})`;
      ctx.stroke();
    }

    for (let gz = -720; gz <= 760; gz += gridStep) {
      const p1 = project({ x: -gridSpan, y: gridY, z: gz });
      const p2 = project({ x: gridSpan, y: gridY, z: gz });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(0, 212, 255, ${(0.04 + cyanIntensity * 0.04).toFixed(3)})`;
      ctx.stroke();
    }
    ctx.restore();

    // 2. Concentric 3D Orbital Nucleus Rings
    const ringConfigs = [
      { r: 280 * nucleusScale, tiltX: 0.45, tiltZ: 0.22, color: `rgba(168, 85, 247, ${(0.18 + violetIntensity * 0.16).toFixed(3)})` },
      { r: 425 * nucleusScale, tiltX: -0.35, tiltZ: -0.3, color: `rgba(236, 72, 153, ${(0.11 + violetIntensity * 0.1).toFixed(3)})` },
      { r: 580 * nucleusScale, tiltX: 0.22, tiltZ: 0.48, color: `rgba(0, 212, 255, ${(0.08 + cyanIntensity * 0.08).toFixed(3)})` },
    ];

    ctx.save();
    for (const ring of ringConfigs) {
      ctx.beginPath();
      const segs = 72;
      for (let s = 0; s <= segs; s++) {
        const a = (s / segs) * Math.PI * 2 + t * 0.14;
        const x0 = Math.cos(a) * ring.r;
        const z0 = Math.sin(a) * ring.r;
        const y1 = z0 * Math.sin(ring.tiltX);
        const z1 = z0 * Math.cos(ring.tiltX);
        const x2 = x0 * Math.cos(ring.tiltZ) - y1 * Math.sin(ring.tiltZ);
        const y2 = x0 * Math.sin(ring.tiltZ) + y1 * Math.cos(ring.tiltZ);
        const pt = project({ x: x2, y: y2 - 40, z: z1 });
        if (s === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = ring.color;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
    ctx.restore();

    // 3. Orbiting Nucleus Probability Nodes & Neural Filaments
    const projectedNodes = ORBIT_NODES.map((n) => {
      const a = t * n.speed + n.phase;
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      const nx = (n.x * cosA - n.z * sinA) * nucleusScale;
      const nz = (n.x * sinA + n.z * cosA) * nucleusScale;
      const ny = n.y + Math.sin(t * 0.7 + n.phase) * 14 - 40;
      return { ...project({ x: nx, y: ny, z: nz }), ring: n.ring };
    });

    ctx.save();
    ctx.lineWidth = 0.85;
    for (let i = 0; i < projectedNodes.length; i++) {
      for (let j = i + 1; j < projectedNodes.length; j++) {
        if (projectedNodes[i].ring !== projectedNodes[j].ring && projectedNodes[i].ring > 0) continue;
        const dx = projectedNodes[i].x - projectedNodes[j].x;
        const dy = projectedNodes[i].y - projectedNodes[j].y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 24000) {
          const alpha = (1 - distSq / 24000) * 0.14;
          ctx.strokeStyle =
            projectedNodes[i].ring === 0
              ? `rgba(168, 85, 247, ${(alpha * (0.6 + violetIntensity)).toFixed(3)})`
              : `rgba(0, 212, 255, ${(alpha * (0.4 + cyanIntensity)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(projectedNodes[i].x, projectedNodes[i].y);
          ctx.lineTo(projectedNodes[j].x, projectedNodes[j].y);
          ctx.stroke();
        }
      }
    }

    for (const p of projectedNodes) {
      const r = Math.max(1.2, (p.ring === 0 ? 3.5 : 2.3) * p.scale);
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      if (p.ring === 0) {
        ctx.fillStyle = `rgba(216, 180, 254, ${(0.45 + violetIntensity * 0.35).toFixed(3)})`;
      } else if (p.ring === 1) {
        ctx.fillStyle = `rgba(110, 231, 183, ${(0.28 + emeraldIntensity * 0.3).toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(103, 232, 249, ${(0.18 + cyanIntensity * 0.22).toFixed(3)})`;
      }
      ctx.fill();
    }
    ctx.restore();

    // 4. Ambient Floating Micro-Particles
    ctx.save();
    for (const pt of PARTICLES) {
      const yOffset = ((pt.y - t * 36 * pt.speed + 2400) % 2400) - 1200;
      const p = project({ x: pt.x, y: yOffset, z: pt.z - 500 });
      const radius = Math.max(0.8, pt.size * p.scale);
      const alpha = Math.min(0.48, 0.17 * p.scale);
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      if (pt.hue === "violet") {
        ctx.fillStyle = `rgba(168, 85, 247, ${(alpha * (0.4 + violetIntensity)).toFixed(3)})`;
      } else if (pt.hue === "magenta") {
        ctx.fillStyle = `rgba(236, 72, 153, ${(alpha * (0.35 + violetIntensity * 0.6)).toFixed(3)})`;
      } else if (pt.hue === "emerald") {
        ctx.fillStyle = `rgba(16, 185, 129, ${(alpha * (0.35 + emeraldIntensity)).toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(0, 212, 255, ${(alpha * (0.35 + cyanIntensity)).toFixed(3)})`;
      }
      ctx.fill();
    }
    ctx.restore();
  }, [
    frame,
    fps,
    width,
    height,
    camPanX,
    nucleusScale,
    violetIntensity,
    cyanIntensity,
    emeraldIntensity,
  ]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 22%, ${TOPP_C.indigo} 0%, ${TOPP_C.bgDeep} 48%, ${TOPP_C.bg} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Dynamic Atmospheric Glow Orbs */}
      <div
        style={{
          position: "absolute",
          top: -170,
          left: -130,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(168, 85, 247, ${(0.24 * violetIntensity).toFixed(3)}) 0%, transparent 70%)`,
          filter: "blur(44px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -150,
          right: -130,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(16, 185, 129, ${(0.2 * emeraldIntensity).toFixed(3)}) 0%, transparent 70%)`,
          filter: "blur(46px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "36%",
          right: -180,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0, 212, 255, ${(0.18 * cyanIntensity).toFixed(3)}) 0%, transparent 72%)`,
          filter: "blur(48px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "52%",
          left: -190,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(245, 158, 11, ${(0.18 * amberIntensity).toFixed(3)}) 0%, transparent 72%)`,
          filter: "blur(52px)",
        }}
      />

      {/* Deterministic 3D Canvas Stage */}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

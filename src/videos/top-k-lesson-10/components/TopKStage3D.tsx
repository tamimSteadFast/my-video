import React, { useEffect, useRef } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TOPK_C, TOPK_SCENE_STARTS, TOPK_TOTAL_FRAMES } from "../config";

type Vec3 = { x: number; y: number; z: number };

const seeded = (index: number, salt: number): number => {
  const v = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return v - Math.floor(v);
};

const NODE_COUNT = 56;
const PARTICLE_COUNT = 82;

const NODES: readonly Vec3[] = Array.from({ length: NODE_COUNT }, (_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const r = 420 + seeded(i, 1) * 310;
  return {
    x: r * Math.sin(phi) * Math.cos(theta),
    y: r * Math.cos(phi) * 1.18,
    z: r * Math.sin(phi) * Math.sin(theta),
  };
});

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  x: (seeded(i, 2) - 0.5) * 1400,
  y: (seeded(i, 3) - 0.5) * 2200,
  z: seeded(i, 4) * 900 + 200,
  size: 1.4 + seeded(i, 5) * 3.0,
  speed: 0.35 + seeded(i, 6) * 0.85,
  hue: i % 3 === 0 ? "emerald" : i % 3 === 1 ? "cyan" : "violet",
}));

export const TopKStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const s1 = TOPK_SCENE_STARTS.scene1;
  const s2 = TOPK_SCENE_STARTS.scene2;
  const s3 = TOPK_SCENE_STARTS.scene3;
  const s4 = TOPK_SCENE_STARTS.scene4;
  const s5 = TOPK_SCENE_STARTS.scene5;
  const s6 = TOPK_SCENE_STARTS.scene6;
  const s7 = TOPK_SCENE_STARTS.scene7;
  const s8 = TOPK_SCENE_STARTS.scene8;

  const camPanX = interpolate(
    frame,
    [s1, s2, s3, s4, s5, s6, s7, s8, TOPK_TOTAL_FRAMES],
    [0, -40, 35, 0, 0, -55, 55, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Scene-reactive ambient lighting intensities
  const cyanIntensity = interpolate(
    frame,
    [s1, s2, s3, s4, s5, s6, s7, s8, TOPK_TOTAL_FRAMES],
    [0.95, 0.85, 1.0, 0.65, 0.55, 0.78, 0.82, 0.75, 0.72],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const emeraldIntensity = interpolate(
    frame,
    [s1, s2, s3, s4, s5, s6, s7, s8, TOPK_TOTAL_FRAMES],
    [0.35, 0.45, 0.42, 0.95, 0.95, 0.35, 0.45, 0.78, 0.72],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const violetIntensity = interpolate(
    frame,
    [s1, s2, s3, s4, s5, s6, s7, s8, TOPK_TOTAL_FRAMES],
    [0.2, 0.18, 0.25, 0.2, 0.28, 0.82, 0.88, 0.85, 0.82],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const t = frame / fps;
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5 - camPanX * 0.65;
    const cy = height * 0.48;
    const fov = 940;

    const yaw = t * 0.075 + (camPanX / 120) * 0.18;
    const pitch = Math.sin(t * 0.13) * 0.09 - 0.07;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const project = (p: Vec3) => {
      const rx = p.x * cosY - p.z * sinY;
      const rz1 = p.x * sinY + p.z * cosY;
      const ry = p.y * cosP - rz1 * sinP;
      const rz = p.y * sinP + rz1 * cosP + 1140;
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
    const gridY = 650;
    const gridSpan = 1120;
    const gridStep = 140;

    for (let gx = -gridSpan; gx <= gridSpan; gx += gridStep) {
      const p1 = project({ x: gx, y: gridY, z: -700 });
      const p2 = project({ x: gx, y: gridY, z: 760 });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(0, 212, 255, ${(0.06 + cyanIntensity * 0.05).toFixed(3)})`;
      ctx.stroke();
    }

    for (let gz = -700; gz <= 760; gz += gridStep) {
      const p1 = project({ x: -gridSpan, y: gridY, z: gz });
      const p2 = project({ x: gridSpan, y: gridY, z: gz });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(16, 185, 129, ${(0.04 + emeraldIntensity * 0.04).toFixed(3)})`;
      ctx.stroke();
    }
    ctx.restore();

    // 2. Orbital vocabulary lattice nodes & neural connections
    const projected = NODES.map((n, i) => {
      const drift = Math.sin(t * 0.6 + i * 0.4) * 12;
      return project({ x: n.x, y: n.y + drift, z: n.z });
    });

    ctx.save();
    ctx.lineWidth = 0.85;
    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const dx = projected[i].x - projected[j].x;
        const dy = projected[i].y - projected[j].y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 25000) {
          const alpha = (1 - distSq / 25000) * 0.14;
          ctx.strokeStyle =
            (i + j) % 3 === 0
              ? `rgba(16, 185, 129, ${(alpha * (0.5 + emeraldIntensity)).toFixed(3)})`
              : `rgba(0, 212, 255, ${(alpha * (0.5 + cyanIntensity)).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(projected[i].x, projected[i].y);
          ctx.lineTo(projected[j].x, projected[j].y);
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      const r = Math.max(1.2, 2.8 * p.scale);
      const isTopNode = i < 6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, isTopNode ? r * 1.45 : r, 0, Math.PI * 2);
      ctx.fillStyle = isTopNode
        ? `rgba(110, 231, 183, ${(0.45 + emeraldIntensity * 0.35).toFixed(3)})`
        : `rgba(103, 232, 249, ${(0.22 + cyanIntensity * 0.2).toFixed(3)})`;
      ctx.fill();
    }
    ctx.restore();

    // 3. Ambient floating micro-particles
    ctx.save();
    for (let i = 0; i < PARTICLES.length; i++) {
      const pt = PARTICLES[i];
      const yOffset = ((pt.y - t * 38 * pt.speed + 2400) % 2400) - 1200;
      const p = project({ x: pt.x, y: yOffset, z: pt.z - 500 });
      const radius = Math.max(0.8, pt.size * p.scale);
      const alpha = Math.min(0.5, 0.18 * p.scale);
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      if (pt.hue === "emerald") {
        ctx.fillStyle = `rgba(16, 185, 129, ${(alpha * (0.4 + emeraldIntensity)).toFixed(3)})`;
      } else if (pt.hue === "violet") {
        ctx.fillStyle = `rgba(168, 85, 247, ${(alpha * (0.3 + violetIntensity)).toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(0, 212, 255, ${(alpha * (0.4 + cyanIntensity)).toFixed(3)})`;
      }
      ctx.fill();
    }
    ctx.restore();
  }, [frame, fps, width, height, camPanX, cyanIntensity, emeraldIntensity, violetIntensity]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 24%, ${TOPK_C.navy} 0%, ${TOPK_C.bgDeep} 48%, ${TOPK_C.bg} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Dynamic Atmospheric Glow Orbs */}
      <div
        style={{
          position: "absolute",
          top: -160,
          left: -140,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0, 212, 255, ${(0.22 * cyanIntensity).toFixed(3)}) 0%, transparent 70%)`,
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -140,
          right: -120,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(16, 185, 129, ${(0.22 * emeraldIntensity).toFixed(3)}) 0%, transparent 70%)`,
          filter: "blur(45px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "38%",
          right: -180,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(168, 85, 247, ${(0.22 * violetIntensity).toFixed(3)}) 0%, transparent 72%)`,
          filter: "blur(50px)",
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
        }}
      />
    </AbsoluteFill>
  );
};

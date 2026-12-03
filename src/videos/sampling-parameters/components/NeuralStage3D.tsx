import React, { useEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { SP_C } from "../config";

type Vec3 = { x: number; y: number; z: number };

// Deterministic pseudo-random helper so every frame renders identically
const seeded = (index: number, salt: number): number => {
  const v = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return v - Math.floor(v);
};

const NODE_COUNT = 54;
const PARTICLE_COUNT = 70;

const NODES: readonly Vec3[] = Array.from({ length: NODE_COUNT }, (_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const r = 420 + seeded(i, 1) * 260;
  return {
    x: r * Math.sin(phi) * Math.cos(theta),
    y: r * Math.cos(phi) * 1.15,
    z: r * Math.sin(phi) * Math.sin(theta),
  };
});

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  x: (seeded(i, 2) - 0.5) * 1300,
  y: (seeded(i, 3) - 0.5) * 2100,
  z: seeded(i, 4) * 900 + 180,
  size: 1.5 + seeded(i, 5) * 3.2,
  speed: 0.4 + seeded(i, 6) * 0.9,
  cyan: seeded(i, 7) > 0.35,
}));

export const NeuralStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const t = frame / fps;
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.48;
    const fov = 920;

    // Gentle documentary camera orbit & breathing
    const yaw = t * 0.085;
    const pitch = Math.sin(t * 0.14) * 0.12 - 0.08;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const project = (p: Vec3) => {
      const rx = p.x * cosY - p.z * sinY;
      const rz1 = p.x * sinY + p.z * cosY;
      const ry = p.y * cosP - rz1 * sinP;
      const rz = p.y * sinP + rz1 * cosP + 1120;
      const scale = fov / Math.max(120, rz);
      return {
        x: cx + rx * scale,
        y: cy + ry * scale,
        z: rz,
        scale,
      };
    };

    // 1. Subtle 3D orbital gyro rings in deep background
    const ringConfigs = [
      { r: 520, tiltX: 0.65, tiltZ: 0.2, speed: 0.16, alpha: 0.14, color: SP_C.cyan },
      { r: 660, tiltX: -0.45, tiltZ: 0.55, speed: -0.11, alpha: 0.1, color: SP_C.neonBlue },
      { r: 380, tiltX: 1.05, tiltZ: -0.3, speed: 0.22, alpha: 0.12, color: SP_C.skyBlue },
    ];

    for (const ring of ringConfigs) {
      ctx.beginPath();
      const steps = 72;
      for (let s = 0; s <= steps; s++) {
        const a = (s / steps) * Math.PI * 2 + t * ring.speed;
        const x0 = Math.cos(a) * ring.r;
        const y0 = Math.sin(a) * ring.r;
        // Tilt around X then Z
        const y1 = y0 * Math.cos(ring.tiltX);
        const z1 = y0 * Math.sin(ring.tiltX);
        const x2 = x0 * Math.cos(ring.tiltZ) - y1 * Math.sin(ring.tiltZ);
        const y2 = x0 * Math.sin(ring.tiltZ) + y1 * Math.cos(ring.tiltZ);
        const pt = project({ x: x2, y: y2, z: z1 });
        if (s === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = ring.color;
      ctx.globalAlpha = ring.alpha;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // 2. 3D Neural constellation nodes & glowing synaptic edges
    const projected = NODES.map(project);

    ctx.lineWidth = 1;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dx = NODES[i].x - NODES[j].x;
        const dy = NODES[i].y - NODES[j].y;
        const dz = NODES[i].z - NODES[j].z;
        const distSq = dx * dx + dy * dy + dz * dz;
        if (distSq < 92000) {
          const strength = 1 - Math.sqrt(distSq) / 304;
          const depthFade = Math.max(0.12, Math.min(1, 1400 / ((a.z + b.z) * 0.5)));
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = SP_C.cyan;
          ctx.globalAlpha = strength * depthFade * 0.16;
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < projected.length; i++) {
      const pt = projected[i];
      const pulse = 0.65 + 0.35 * Math.sin(t * 2.1 + i * 0.9);
      const radius = Math.max(1.2, 3.6 * pt.scale);
      const depthAlpha = Math.max(0.15, Math.min(0.85, (1500 - pt.z) / 900));

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, radius * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? SP_C.cyan : SP_C.neonBlue;
      ctx.globalAlpha = depthAlpha * pulse * 0.14;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? SP_C.cyanBright : SP_C.skyBlue;
      ctx.globalAlpha = depthAlpha * pulse * 0.72;
      ctx.fill();
    }

    // 3. Floating volumetric depth-of-field bokeh particles
    for (let i = 0; i < PARTICLES.length; i++) {
      const p = PARTICLES[i];
      const yShift = ((p.y - t * 28 * p.speed + 1050) % 2100) - 1050;
      const scale = fov / p.z;
      const sx = cx + p.x * scale;
      const sy = cy + yShift * scale;
      const r = p.size * scale * 1.4;
      const twinkle = 0.5 + 0.5 * Math.sin(t * 1.8 + i * 1.7);

      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fillStyle = p.cyan ? SP_C.cyan : SP_C.skyBlue;
      ctx.globalAlpha = twinkle * 0.28;
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }, [frame, fps, width, height]);

  const gridShift = (frame * 1.15) % 68;
  const beamDrift = Math.sin((frame / fps) * 0.35) * 42;

  return (
    <AbsoluteFill style={{ backgroundColor: SP_C.bg, overflow: "hidden", pointerEvents: "none" }}>
      {/* Deep cinematic navy studio base */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 90% 62% at 50% 24%, #0B1E4E 0%, #050F2B 48%, #020617 100%)",
        }}
      />

      {/* Volumetric overhead cyan/blue light cone */}
      <div
        style={{
          position: "absolute",
          top: -260,
          left: "50%",
          width: 980,
          height: 980,
          marginLeft: -490 + beamDrift,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0, 212, 255, 0.22) 0%, rgba(37, 99, 235, 0.11) 42%, transparent 72%)",
          filter: "blur(38px)",
        }}
      />

      {/* Lower ambient neon blue floor bounce */}
      <div
        style={{
          position: "absolute",
          bottom: -240,
          left: "50%",
          width: 900,
          height: 700,
          marginLeft: -450 - beamDrift * 0.6,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.24) 0%, rgba(0, 212, 255, 0.08) 48%, transparent 74%)",
          filter: "blur(42px)",
        }}
      />

      {/* 3D Perspective cybernetic floor grid */}
      <div
        style={{
          position: "absolute",
          left: -280,
          right: -280,
          bottom: -150,
          height: 620,
          transform: "perspective(780px) rotateX(70deg)",
          transformOrigin: "center bottom",
          backgroundImage: `
            linear-gradient(to right, rgba(0, 212, 255, 0.16) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 212, 255, 0.16) 1px, transparent 1px)
          `,
          backgroundSize: "68px 68px",
          backgroundPosition: `0px ${gridShift}px`,
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 55%, transparent 100%)",
        }}
      />

      {/* Deterministic 3D neural constellation & orbital rings */}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />

      {/* Subtle architectural scanline sheen */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.012) 0px, rgba(255,255,255,0.012) 1px, transparent 1px, transparent 4px)",
          opacity: 0.65,
        }}
      />
    </AbsoluteFill>
  );
};

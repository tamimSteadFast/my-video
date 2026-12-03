import React, { useEffect, useRef } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TEMP_C, TEMP_SCENE_STARTS, TEMP_TOTAL_FRAMES } from "../config";

type Vec3 = { x: number; y: number; z: number };

// Deterministic pseudo-random helper so every frame renders identically
const seeded = (index: number, salt: number): number => {
  const v = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return v - Math.floor(v);
};

const NODE_COUNT = 52;
const PARTICLE_COUNT = 78;

const NODES: readonly Vec3[] = Array.from({ length: NODE_COUNT }, (_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const r = 440 + seeded(i, 1) * 290;
  return {
    x: r * Math.sin(phi) * Math.cos(theta),
    y: r * Math.cos(phi) * 1.15,
    z: r * Math.sin(phi) * Math.sin(theta),
  };
});

const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  x: (seeded(i, 2) - 0.5) * 1400,
  y: (seeded(i, 3) - 0.5) * 2200,
  z: seeded(i, 4) * 900 + 200,
  size: 1.4 + seeded(i, 5) * 3.0,
  speed: 0.35 + seeded(i, 6) * 0.85,
  side: seeded(i, 7) > 0.5 ? "orange" : "blue",
}));

export const TemperatureStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const s1 = TEMP_SCENE_STARTS.scene1;
  const s2 = TEMP_SCENE_STARTS.scene2;
  const s3 = TEMP_SCENE_STARTS.scene3;
  const s4 = TEMP_SCENE_STARTS.scene4;
  const s5 = TEMP_SCENE_STARTS.scene5;
  const s6 = TEMP_SCENE_STARTS.scene6;
  const s7 = TEMP_SCENE_STARTS.scene7;

  // Smooth cinematic camera X pan:
  // Center (S1/S2) -> Pan Left for Blue Panel (S3) -> Pan Right for Orange Panel (S4) -> Wide Center (S5/S6/S7)
  const camPanX = interpolate(
    frame,
    [s1, s2, s3 - 10, s3 + 35, s4 - 10, s4 + 35, s5 - 10, s5 + 30, s6, s7, TEMP_TOTAL_FRAMES],
    [0, 0, 0, -145, -145, 145, 145, 0, 0, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Ambient Neon Blue vs. Neon Orange intensities synchronized to each scene
  const blueIntensity = interpolate(
    frame,
    [s1, s2, s3, s3 + 30, s4 - 10, s4 + 30, s5, s5 + 25, s6, s7, TEMP_TOTAL_FRAMES],
    [0.55, 0.65, 0.85, 1.0, 0.9, 0.22, 0.35, 0.85, 0.65, 0.82, 0.78],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const orangeIntensity = interpolate(
    frame,
    [s1, s2, s3, s3 + 30, s4 - 10, s4 + 30, s5, s5 + 25, s6, s7, TEMP_TOTAL_FRAMES],
    [0.42, 0.55, 0.35, 0.16, 0.35, 1.0, 0.92, 0.85, 0.65, 0.82, 0.78],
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
    const cy = height * 0.48;
    const fov = 940;

    // Gentle documentary camera orbit + subtle breathing
    const yaw = t * 0.08 + (camPanX / 145) * 0.24;
    const pitch = Math.sin(t * 0.14) * 0.1 - 0.08;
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

    // 1. Perspective 3D digital floor grid (dark navy architectural studio depth)
    ctx.save();
    ctx.lineWidth = 1;
    const gridY = 640;
    const gridSpan = 1100;
    const gridStep = 140;

    for (let gx = -gridSpan; gx <= gridSpan; gx += gridStep) {
      const p1 = project({ x: gx, y: gridY, z: -700 });
      const p2 = project({ x: gx, y: gridY, z: 750 });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      const isLeft = gx < 0;
      ctx.strokeStyle = isLeft ? TEMP_C.blue : TEMP_C.orange;
      ctx.globalAlpha = (isLeft ? blueIntensity : orangeIntensity) * 0.1;
      ctx.stroke();
    }

    for (let gz = -650; gz <= 750; gz += gridStep) {
      const p1 = project({ x: -gridSpan, y: gridY, z: gz });
      const p2 = project({ x: gridSpan, y: gridY, z: gz });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
      grad.addColorStop(0, `rgba(0, 212, 255, ${0.12 * blueIntensity})`);
      grad.addColorStop(0.5, "rgba(148, 163, 184, 0.08)");
      grad.addColorStop(1, `rgba(255, 122, 24, ${0.12 * orangeIntensity})`);
      ctx.strokeStyle = grad;
      ctx.globalAlpha = 1;
      ctx.stroke();
    }
    ctx.restore();

    // 2. Orbital 3D gyro rings in deep background
    const ringConfigs = [
      {
        r: 500,
        tiltX: 0.68,
        tiltZ: 0.22,
        speed: 0.14,
        alpha: 0.16 * blueIntensity,
        color: TEMP_C.blue,
      },
      {
        r: 640,
        tiltX: -0.5,
        tiltZ: 0.48,
        speed: -0.1,
        alpha: 0.15 * orangeIntensity,
        color: TEMP_C.orange,
      },
      {
        r: 370,
        tiltX: 1.05,
        tiltZ: -0.28,
        speed: 0.2,
        alpha: 0.12 * Math.max(blueIntensity, orangeIntensity),
        color: TEMP_C.blueBright,
      },
    ];

    for (const ring of ringConfigs) {
      ctx.beginPath();
      const steps = 72;
      for (let s = 0; s <= steps; s++) {
        const a = (s / steps) * Math.PI * 2 + t * ring.speed;
        const x0 = Math.cos(a) * ring.r;
        const y0 = Math.sin(a) * ring.r;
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
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // 3. Project neural nodes & subtle synaptic edges
    const projected = NODES.map((n, i) => {
      const pulse = Math.sin(t * 1.1 + i * 0.7) * 14;
      return {
        ...project({ x: n.x, y: n.y + pulse, z: n.z }),
        isOrange: n.x > 0,
      };
    });

    ctx.lineWidth = 1;
    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 25000) {
          const dist = Math.sqrt(distSq);
          const fade = 1 - dist / 158;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          const useOrange = a.isOrange && b.isOrange;
          ctx.strokeStyle = useOrange ? TEMP_C.orange : TEMP_C.blue;
          ctx.globalAlpha =
            fade * 0.12 * (useOrange ? orangeIntensity : blueIntensity);
          ctx.stroke();
        }
      }
    }

    // 4. Depth-sorted glowing neural nodes
    const sorted = [...projected].sort((a, b) => b.z - a.z);
    for (const p of sorted) {
      const r = Math.max(1.3, 3.2 * p.scale);
      const color = p.isOrange ? TEMP_C.orangeBright : TEMP_C.blueBright;
      const tintAlpha = p.isOrange ? orangeIntensity : blueIntensity;

      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 3.1, 0, Math.PI * 2);
      ctx.fillStyle = p.isOrange ? TEMP_C.orange : TEMP_C.blue;
      ctx.globalAlpha = 0.08 * tintAlpha;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.45 * tintAlpha;
      ctx.fill();
    }

    // 5. Floating volumetric micro-particles
    for (const pt of PARTICLES) {
      const yShift = ((pt.y + t * 22 * pt.speed + 1100) % 2200) - 1100;
      const p = project({ x: pt.x, y: yShift, z: pt.z - 450 });
      const radius = Math.max(0.8, pt.size * p.scale);
      const isOrange = pt.side === "orange";
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = isOrange ? TEMP_C.orangeBright : TEMP_C.blueBright;
      ctx.globalAlpha = 0.24 * (isOrange ? orangeIntensity : blueIntensity);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }, [frame, fps, width, height, camPanX, blueIntensity, orangeIntensity]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 95% 65% at 50% 42%, ${TEMP_C.navy} 0%, ${TEMP_C.bgDeep} 52%, ${TEMP_C.bg} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Left Neon Blue volumetric ambient bloom */}
      <div
        style={{
          position: "absolute",
          left: -220 - camPanX * 0.4,
          top: 260,
          width: 760,
          height: 1180,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0, 212, 255, ${0.22 * blueIntensity}) 0%, rgba(37, 99, 235, ${0.1 * blueIntensity}) 44%, transparent 72%)`,
          filter: "blur(32px)",
          pointerEvents: "none",
        }}
      />

      {/* Right Neon Orange volumetric ambient bloom */}
      <div
        style={{
          position: "absolute",
          right: -220 + camPanX * 0.4,
          top: 280,
          width: 760,
          height: 1180,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(255, 122, 24, ${0.22 * orangeIntensity}) 0%, rgba(234, 88, 12, ${0.1 * orangeIntensity}) 44%, transparent 72%)`,
          filter: "blur(32px)",
          pointerEvents: "none",
        }}
      />

      {/* 3D Canvas Stage */}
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

import React, { useEffect, useRef } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { REP_C, REP_SCENE_STARTS, REP_TOTAL_FRAMES } from "../config";

type Vec3 = { x: number; y: number; z: number };

const seeded = (index: number, salt: number): number => {
  const v = Math.sin(index * 157.3 + salt * 311.7) * 43758.5453123;
  return v - Math.floor(v);
};

const PARTICLE_COUNT = 78;
const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  x: (seeded(i, 1) - 0.5) * 1420,
  y: (seeded(i, 2) - 0.5) * 2200,
  z: seeded(i, 3) * 860 + 200,
  size: 1.4 + seeded(i, 4) * 3.0,
  speed: 0.35 + seeded(i, 5) * 0.85,
  hue:
    i % 4 === 0
      ? "amber"
      : i % 4 === 1
        ? "cyan"
        : i % 4 === 2
          ? "crimson"
          : "emerald",
}));

const RING_COUNT = 5;

export const RepetitionStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stops = [
    REP_SCENE_STARTS.scene1,
    REP_SCENE_STARTS.scene2,
    REP_SCENE_STARTS.scene3,
    REP_SCENE_STARTS.scene4,
    REP_SCENE_STARTS.scene5,
    REP_SCENE_STARTS.scene6,
    REP_SCENE_STARTS.scene7,
    REP_SCENE_STARTS.scene8,
    REP_TOTAL_FRAMES,
  ];

  const camPanX = interpolate(
    frame,
    stops,
    [0, -28, 30, -24, 0, 26, -18, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Scene-driven signal energy: chaotic echo in S1 & S7, calm harmonic in S8
  const echoTurbulence = interpolate(
    frame,
    stops,
    [0.95, 0.45, 0.55, 0.35, 0.4, 0.5, 1.0, 0.22, 0.18],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const amberIntensity = interpolate(
    frame,
    stops,
    [0.45, 0.85, 1.0, 0.32, 0.9, 0.85, 0.55, 0.65, 0.6],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cyanIntensity = interpolate(
    frame,
    stops,
    [0.35, 0.85, 0.35, 1.0, 0.92, 0.82, 0.25, 0.9, 0.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const crimsonIntensity = interpolate(
    frame,
    stops,
    [0.92, 0.28, 0.32, 0.22, 0.22, 0.45, 1.0, 0.14, 0.12],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const emeraldIntensity = interpolate(
    frame,
    stops,
    [0.18, 0.42, 0.48, 0.52, 0.42, 0.85, 0.18, 0.96, 0.95],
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

    const yaw = t * 0.065 + (camPanX / 130) * 0.14;
    const pitch = Math.sin(t * 0.12) * 0.06 - 0.14;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const project = (p: Vec3) => {
      const rx = p.x * cosY - p.z * sinY;
      const rz1 = p.x * sinY + p.z * cosY;
      const ry = p.y * cosP - rz1 * sinP;
      const rz = p.y * sinP + rz1 * cosP + 1180;
      const scale = fov / Math.max(140, rz);
      return {
        x: cx + rx * scale,
        y: cy + ry * scale,
        z: rz,
        scale,
      };
    };

    // 1. Perspective 3D acoustic floor grid
    ctx.save();
    ctx.lineWidth = 1;
    const gridY = 660;
    const gridSpan = 1120;
    const gridStep = 140;

    for (let gx = -gridSpan; gx <= gridSpan; gx += gridStep) {
      const p1 = project({ x: gx, y: gridY, z: -720 });
      const p2 = project({ x: gx, y: gridY, z: 760 });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(245, 158, 11, ${(0.045 + amberIntensity * 0.045).toFixed(3)})`;
      ctx.stroke();
    }

    for (let gz = -720; gz <= 760; gz += gridStep) {
      const p1 = project({ x: -gridSpan, y: gridY, z: gz });
      const p2 = project({ x: gridSpan, y: gridY, z: gz });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(6, 182, 212, ${(0.04 + cyanIntensity * 0.045).toFixed(3)})`;
      ctx.stroke();
    }
    ctx.restore();

    // 2. Concentric 3D Resonance / Damping Rings
    ctx.save();
    for (let r = 0; r < RING_COUNT; r++) {
      const radius = 210 + r * 115;
      const yOffset = (r - 2) * 58;
      const segments = 72;
      const ringAlpha = Math.max(0.06, 0.22 - r * 0.032);

      ctx.beginPath();
      for (let s = 0; s <= segments; s++) {
        const theta = (s / segments) * Math.PI * 2;
        const wave =
          Math.sin(theta * (3 + r) + t * (1.8 + r * 0.35)) *
          (16 + echoTurbulence * 32);
        const px = Math.cos(theta) * (radius + wave * 0.45);
        const pz = Math.sin(theta) * (radius + wave * 0.45);
        const py = yOffset + wave;
        const proj = project({ x: px, y: py, z: pz });
        if (s === 0) ctx.moveTo(proj.x, proj.y);
        else ctx.lineTo(proj.x, proj.y);
      }
      ctx.closePath();

      if (r % 3 === 0) {
        ctx.strokeStyle = `rgba(245, 158, 11, ${(ringAlpha * amberIntensity + 0.04).toFixed(3)})`;
      } else if (r % 3 === 1) {
        ctx.strokeStyle = `rgba(6, 182, 212, ${(ringAlpha * cyanIntensity + 0.04).toFixed(3)})`;
      } else {
        ctx.strokeStyle = `rgba(244, 63, 94, ${(ringAlpha * crimsonIntensity + 0.03).toFixed(3)})`;
      }
      ctx.lineWidth = r === 0 ? 2 : 1.3;
      ctx.stroke();
    }
    ctx.restore();

    // 3. Horizontal 3D Damping Wave Ribbons across mid-stage
    ctx.save();
    for (let w = 0; w < 3; w++) {
      const zPlane = -180 + w * 210;
      const baseY = -120 + w * 165;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const u = (i / 48) * 2 - 1; // -1..1
        const x = u * 680;
        // Exponential damping envelope from left to right
        const damp = Math.exp(-Math.max(0, u + 0.4) * (1.2 - echoTurbulence * 0.65));
        const y =
          baseY +
          Math.sin(u * 9.5 - t * (2.4 + w * 0.5)) * (42 + echoTurbulence * 38) * damp;
        const proj = project({ x, y, z: zPlane });
        if (i === 0) ctx.moveTo(proj.x, proj.y);
        else ctx.lineTo(proj.x, proj.y);
      }
      ctx.lineWidth = 1.8;
      ctx.strokeStyle =
        w === 0
          ? `rgba(245, 158, 11, ${(0.08 + amberIntensity * 0.16).toFixed(3)})`
          : w === 1
            ? `rgba(6, 182, 212, ${(0.08 + cyanIntensity * 0.16).toFixed(3)})`
            : `rgba(16, 185, 129, ${(0.07 + emeraldIntensity * 0.15).toFixed(3)})`;
      ctx.stroke();
    }
    ctx.restore();

    // 4. Floating depth-sorted signal particles
    ctx.save();
    for (let i = 0; i < PARTICLES.length; i++) {
      const pt = PARTICLES[i];
      const yAnim = ((pt.y + t * 38 * pt.speed + 1100) % 2200) - 1100;
      const proj = project({ x: pt.x, y: yAnim, z: pt.z - 520 });
      const radius = Math.max(0.8, pt.size * proj.scale * 1.05);
      const alpha = Math.min(0.65, Math.max(0.08, proj.scale * 0.42));

      if (pt.hue === "amber") {
        ctx.fillStyle = `rgba(252, 211, 77, ${(alpha * amberIntensity).toFixed(3)})`;
      } else if (pt.hue === "cyan") {
        ctx.fillStyle = `rgba(103, 232, 249, ${(alpha * cyanIntensity).toFixed(3)})`;
      } else if (pt.hue === "crimson") {
        ctx.fillStyle = `rgba(253, 164, 175, ${(alpha * crimsonIntensity).toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(110, 231, 183, ${(alpha * emeraldIntensity).toFixed(3)})`;
      }

      ctx.beginPath();
      ctx.arc(proj.x, proj.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }, [
    frame,
    fps,
    width,
    height,
    camPanX,
    echoTurbulence,
    amberIntensity,
    cyanIntensity,
    crimsonIntensity,
    emeraldIntensity,
  ]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 80% 52% at 50% 24%, ${REP_C.bgDeep} 0%, ${REP_C.bg} 72%, #02040A 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Reactive ambient color orbs */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          left: "-12%",
          width: 580,
          height: 580,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${REP_C.amber} 0%, transparent 70%)`,
          opacity: 0.14 * amberIntensity,
          filter: "blur(68px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "16%",
          right: "-14%",
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${REP_C.cyan} 0%, transparent 70%)`,
          opacity: 0.15 * cyanIntensity,
          filter: "blur(72px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: "24%",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${REP_C.crimson} 0%, transparent 70%)`,
          opacity: 0.13 * crimsonIntensity,
          filter: "blur(78px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "24%",
          left: "12%",
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${REP_C.emerald} 0%, transparent 70%)`,
          opacity: 0.12 * emeraldIntensity,
          filter: "blur(72px)",
          pointerEvents: "none",
        }}
      />

      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      />
    </AbsoluteFill>
  );
};

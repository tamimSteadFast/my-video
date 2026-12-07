import React, { useEffect, useRef } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TRN_C, TRN_SCENE_STARTS, TRN_TOTAL_FRAMES } from "../config";

type Vec3 = { x: number; y: number; z: number };

const seeded = (index: number, salt: number): number => {
  const v = Math.sin(index * 191.3 + salt * 353.7) * 43758.5453123;
  return v - Math.floor(v);
};

const PARTICLE_COUNT = 92;
const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  x: (seeded(i, 1) - 0.5) * 1500,
  y: (seeded(i, 2) - 0.5) * 2240,
  z: seeded(i, 3) * 920 + 180,
  size: 1.4 + seeded(i, 4) * 3.0,
  speed: 0.36 + seeded(i, 5) * 0.85,
  hue: i % 3 === 0 ? "cyan" : i % 3 === 1 ? "blue" : "sky",
}));

type LatticeNode = {
  baseX: number;
  baseY: number;
  baseZ: number;
  layer: 0 | 1 | 2;
  phase: number;
};

const LAYER_OFFSETS: readonly Vec3[] = [
  { x: -250, y: -190, z: -130 },
  { x: 0, y: 10, z: 40 },
  { x: 250, y: 190, z: 180 },
];

const LATTICE_NODES: readonly LatticeNode[] = Array.from({ length: 24 }, (_, i) => {
  const layer = (i % 3) as 0 | 1 | 2;
  return {
    baseX: (seeded(i, 11) - 0.5) * 340,
    baseY: (seeded(i, 12) - 0.5) * 340,
    baseZ: (seeded(i, 13) - 0.5) * 300,
    layer,
    phase: seeded(i, 14) * Math.PI * 2,
  };
});

export const TrainingStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stops = [
    TRN_SCENE_STARTS.scene1,
    TRN_SCENE_STARTS.scene2,
    TRN_SCENE_STARTS.scene3,
    TRN_SCENE_STARTS.scene4,
    TRN_SCENE_STARTS.scene5,
    TRN_SCENE_STARTS.scene6,
    TRN_SCENE_STARTS.scene7,
    TRN_SCENE_STARTS.scene8,
    TRN_SCENE_STARTS.scene9,
    TRN_TOTAL_FRAMES,
  ];

  const camPanX = interpolate(
    frame,
    stops,
    [0, -22, 20, -26, 22, 0, -18, 16, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Neural energy peaks during Model (S2), Update (S5), Epoch Loop (S6) & Generalization (S7)
  const neuralEnergy = interpolate(
    frame,
    stops,
    [0.72, 1.0, 0.78, 0.86, 0.96, 1.0, 0.94, 0.88, 0.95, 0.92],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cyanIntensity = interpolate(
    frame,
    stops,
    [0.85, 1.0, 0.92, 0.78, 0.95, 1.0, 0.98, 0.92, 1.0, 0.96],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const blueIntensity = interpolate(
    frame,
    stops,
    [0.95, 0.96, 0.9, 0.85, 1.0, 0.96, 0.9, 0.98, 0.95, 0.92],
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
    const fov = 960;

    const yaw = t * 0.055 + (camPanX / 130) * 0.14;
    const pitch = Math.sin(t * 0.1) * 0.05 - 0.15;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);

    const project = (p: Vec3) => {
      const rx = p.x * cosY - p.z * sinY;
      const rz1 = p.x * sinY + p.z * cosY;
      const ry = p.y * cosP - rz1 * sinP;
      const rz = p.y * sinP + rz1 * cosP + 1220;
      const scale = fov / Math.max(140, rz);
      return {
        x: cx + rx * scale,
        y: cy + ry * scale,
        z: rz,
        scale,
      };
    };

    // 1. Perspective 3D Navy/Cyan Tech Floor Grid
    ctx.save();
    ctx.lineWidth = 1;
    const gridY = 670;
    const gridSpan = 1140;
    const gridStep = 142;

    for (let gx = -gridSpan; gx <= gridSpan; gx += gridStep) {
      const p1 = project({ x: gx, y: gridY, z: -740 });
      const p2 = project({ x: gx, y: gridY, z: 780 });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(59, 130, 246, ${(0.05 + blueIntensity * 0.055).toFixed(3)})`;
      ctx.stroke();
    }

    for (let gz = -740; gz <= 780; gz += gridStep) {
      const p1 = project({ x: -gridSpan, y: gridY, z: gz });
      const p2 = project({ x: gridSpan, y: gridY, z: gz });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(34, 211, 238, ${(0.045 + cyanIntensity * 0.052).toFixed(3)})`;
      ctx.stroke();
    }
    ctx.restore();

    // 2. Subtle Precision Tech Rings in Background Space
    ctx.save();
    const ringRadius = 390;
    ctx.strokeStyle = `rgba(34, 211, 238, ${(0.06 + neuralEnergy * 0.06).toFixed(3)})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let a = 0; a <= 48; a++) {
      const theta = (a / 48) * Math.PI * 2;
      const p = project({
        x: Math.cos(theta) * ringRadius,
        y: 668,
        z: Math.sin(theta) * ringRadius,
      });
      if (a === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.restore();

    // 3. 3D Neural Lattice Nodes & Synaptic Connections
    const projectedNodes = LATTICE_NODES.map((n) => {
      const o = LAYER_OFFSETS[n.layer];
      const wobbleX = Math.sin(t * 0.72 + n.phase) * 24;
      const wobbleY = Math.cos(t * 0.62 + n.phase * 1.25) * 24;
      const world: Vec3 = {
        x: o.x + n.baseX + wobbleX,
        y: o.y + n.baseY + wobbleY,
        z: o.z + n.baseZ,
      };
      return {
        ...project(world),
        world,
        layer: n.layer,
      };
    });

    ctx.save();
    ctx.lineWidth = 1.05;
    for (let i = 0; i < projectedNodes.length; i++) {
      for (let j = i + 1; j < projectedNodes.length; j++) {
        const a = projectedNodes[i];
        const b = projectedNodes[j];
        const dx = a.world.x - b.world.x;
        const dy = a.world.y - b.world.y;
        const dz = a.world.z - b.world.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 290) {
          const edgeAlpha = (1 - dist / 290) * (0.12 + neuralEnergy * 0.14);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle =
            a.layer === 1
              ? `rgba(103, 232, 249, ${edgeAlpha.toFixed(3)})`
              : `rgba(96, 165, 250, ${edgeAlpha.toFixed(3)})`;
          ctx.stroke();
        }
      }
    }
    ctx.restore();

    ctx.save();
    for (const node of projectedNodes) {
      const r = Math.max(1.8, 4.0 * node.scale);
      const alpha = Math.min(0.68, Math.max(0.14, node.scale * 0.44));
      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fillStyle =
        node.layer === 1
          ? `rgba(103, 232, 249, ${(alpha * cyanIntensity).toFixed(3)})`
          : `rgba(96, 165, 250, ${(alpha * blueIntensity).toFixed(3)})`;
      ctx.fill();
    }
    ctx.restore();

    // 4. Floating Depth-Sorted Light Particles
    ctx.save();
    for (let i = 0; i < PARTICLES.length; i++) {
      const pt = PARTICLES[i];
      const yAnim = ((pt.y - t * 38 * pt.speed + 1120) % 2240) - 1120;
      const proj = project({ x: pt.x, y: yAnim, z: pt.z - 520 });
      const radius = Math.max(0.8, pt.size * proj.scale * 1.05);
      const alpha = Math.min(0.64, Math.max(0.08, proj.scale * 0.42));

      if (pt.hue === "cyan") {
        ctx.fillStyle = `rgba(103, 232, 249, ${(alpha * cyanIntensity).toFixed(3)})`;
      } else if (pt.hue === "blue") {
        ctx.fillStyle = `rgba(96, 165, 250, ${(alpha * blueIntensity).toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(125, 211, 252, ${(alpha * neuralEnergy).toFixed(3)})`;
      }

      ctx.beginPath();
      ctx.arc(proj.x, proj.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }, [frame, fps, width, height, camPanX, neuralEnergy, cyanIntensity, blueIntensity]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 84% 56% at 50% 22%, ${TRN_C.bgDeep} 0%, ${TRN_C.bg} 72%, #01040D 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Ambient Dark Navy / Neon Blue / Cyan Volumetric Orbs */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          left: "-14%",
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${TRN_C.blue} 0%, transparent 70%)`,
          opacity: 0.18 * blueIntensity,
          filter: "blur(74px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          right: "-14%",
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${TRN_C.cyan} 0%, transparent 70%)`,
          opacity: 0.16 * cyanIntensity,
          filter: "blur(76px)",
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
          background: `radial-gradient(circle, ${TRN_C.sky} 0%, transparent 70%)`,
          opacity: 0.11 * neuralEnergy,
          filter: "blur(80px)",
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

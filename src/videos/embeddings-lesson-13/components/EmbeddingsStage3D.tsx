import React, { useEffect, useRef } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EMB_C, EMB_SCENE_STARTS, EMB_TOTAL_FRAMES } from "../config";

type Vec3 = { x: number; y: number; z: number };

const seeded = (index: number, salt: number): number => {
  const v = Math.sin(index * 173.7 + salt * 337.9) * 43758.5453123;
  return v - Math.floor(v);
};

const PARTICLE_COUNT = 84;
const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  x: (seeded(i, 1) - 0.5) * 1480,
  y: (seeded(i, 2) - 0.5) * 2240,
  z: seeded(i, 3) * 900 + 180,
  size: 1.4 + seeded(i, 4) * 2.9,
  speed: 0.32 + seeded(i, 5) * 0.78,
  hue:
    i % 4 === 0
      ? "violet"
      : i % 4 === 1
        ? "cyan"
        : i % 4 === 2
          ? "gold"
          : "emerald",
}));

type ConstellationNode = {
  baseX: number;
  baseY: number;
  baseZ: number;
  cluster: 0 | 1 | 2;
  phase: number;
};

const CLUSTER_CENTERS: readonly Vec3[] = [
  { x: -240, y: -180, z: -120 }, // Violet/Gold cluster
  { x: 250, y: 120, z: 140 }, // Cyan/Emerald cluster
  { x: -160, y: 260, z: 220 }, // Rose/Outlier cluster
];

const NODES: readonly ConstellationNode[] = Array.from({ length: 24 }, (_, i) => {
  const cluster = (i % 3) as 0 | 1 | 2;
  return {
    baseX: (seeded(i, 11) - 0.5) * 340,
    baseY: (seeded(i, 12) - 0.5) * 340,
    baseZ: (seeded(i, 13) - 0.5) * 340,
    cluster,
    phase: seeded(i, 14) * Math.PI * 2,
  };
});

export const EmbeddingsStage3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stops = [
    EMB_SCENE_STARTS.scene1,
    EMB_SCENE_STARTS.scene2,
    EMB_SCENE_STARTS.scene3,
    EMB_SCENE_STARTS.scene4,
    EMB_SCENE_STARTS.scene5,
    EMB_SCENE_STARTS.scene6,
    EMB_SCENE_STARTS.scene7,
    EMB_SCENE_STARTS.scene8,
    EMB_SCENE_STARTS.scene9,
    EMB_SCENE_STARTS.scene10,
    EMB_TOTAL_FRAMES,
  ];

  const camPanX = interpolate(
    frame,
    stops,
    [0, -24, 22, -32, 26, -18, 20, -14, 16, 0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Cluster cohesion tightens in S4 (Semantic Space) & S6 (Cosine) & S8 (RAG)
  const clusterTightness = interpolate(
    frame,
    stops,
    [0.35, 0.55, 0.65, 1.0, 0.45, 0.85, 0.6, 0.82, 0.75, 0.9, 0.9],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const violetIntensity = interpolate(
    frame,
    stops,
    [0.95, 1.0, 0.72, 0.88, 0.78, 0.65, 0.95, 0.92, 0.85, 1.0, 0.95],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cyanIntensity = interpolate(
    frame,
    stops,
    [0.72, 0.92, 0.85, 0.75, 1.0, 1.0, 0.82, 0.9, 0.95, 0.88, 0.85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const goldIntensity = interpolate(
    frame,
    stops,
    [0.35, 0.45, 0.98, 0.95, 0.6, 0.55, 0.62, 0.5, 0.72, 0.65, 0.6],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const emeraldIntensity = interpolate(
    frame,
    stops,
    [0.25, 0.42, 0.38, 0.55, 0.52, 0.92, 0.78, 0.95, 0.88, 0.92, 0.9],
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

    const yaw = t * 0.06 + (camPanX / 130) * 0.14;
    const pitch = Math.sin(t * 0.11) * 0.06 - 0.15;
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

    // 1. Perspective 3D Latent Coordinate Floor Grid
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
      ctx.strokeStyle = `rgba(139, 92, 246, ${(0.045 + violetIntensity * 0.05).toFixed(3)})`;
      ctx.stroke();
    }

    for (let gz = -740; gz <= 780; gz += gridStep) {
      const p1 = project({ x: -gridSpan, y: gridY, z: gz });
      const p2 = project({ x: gridSpan, y: gridY, z: gz });
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = `rgba(6, 182, 212, ${(0.04 + cyanIntensity * 0.048).toFixed(3)})`;
      ctx.stroke();
    }
    ctx.restore();

    // 2. Subtle 3D Principal Latent Axes radiating from center
    ctx.save();
    const origin = project({ x: 0, y: 0, z: 0 });
    const axes: readonly { end: Vec3; color: string }[] = [
      { end: { x: 460, y: 0, z: 0 }, color: `rgba(139, 92, 246, ${(0.12 + violetIntensity * 0.1).toFixed(3)})` },
      { end: { x: 0, y: -460, z: 0 }, color: `rgba(6, 182, 212, ${(0.12 + cyanIntensity * 0.1).toFixed(3)})` },
      { end: { x: 0, y: 0, z: 460 }, color: `rgba(245, 158, 11, ${(0.1 + goldIntensity * 0.08).toFixed(3)})` },
    ];
    ctx.lineWidth = 1.2;
    ctx.setLineDash([6, 8]);
    for (const axis of axes) {
      const tip = project(axis.end);
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(tip.x, tip.y);
      ctx.strokeStyle = axis.color;
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    // 3. 3D Semantic Constellation Nodes & Proximity Edges
    const spread = 1.25 - clusterTightness * 0.62;
    const projectedNodes = NODES.map((n) => {
      const c = CLUSTER_CENTERS[n.cluster];
      const wobbleX = Math.sin(t * 0.7 + n.phase) * 26;
      const wobbleY = Math.cos(t * 0.6 + n.phase * 1.3) * 26;
      const world: Vec3 = {
        x: c.x + n.baseX * spread + wobbleX,
        y: c.y + n.baseY * spread + wobbleY,
        z: c.z + n.baseZ * spread,
      };
      return {
        ...project(world),
        world,
        cluster: n.cluster,
      };
    });

    // Proximity edges
    ctx.save();
    ctx.lineWidth = 1.1;
    for (let i = 0; i < projectedNodes.length; i++) {
      for (let j = i + 1; j < projectedNodes.length; j++) {
        const a = projectedNodes[i];
        const b = projectedNodes[j];
        const dx = a.world.x - b.world.x;
        const dy = a.world.y - b.world.y;
        const dz = a.world.z - b.world.z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 285) {
          const edgeAlpha = (1 - dist / 285) * (0.14 + clusterTightness * 0.14);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle =
            a.cluster === 0
              ? `rgba(196, 181, 253, ${edgeAlpha.toFixed(3)})`
              : a.cluster === 1
                ? `rgba(103, 232, 249, ${edgeAlpha.toFixed(3)})`
                : `rgba(252, 211, 77, ${(edgeAlpha * 0.85).toFixed(3)})`;
          ctx.stroke();
        }
      }
    }
    ctx.restore();

    // Constellation nodes
    ctx.save();
    for (const node of projectedNodes) {
      const r = Math.max(2, 4.2 * node.scale);
      const alpha = Math.min(0.7, Math.max(0.14, node.scale * 0.45));
      ctx.beginPath();
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fillStyle =
        node.cluster === 0
          ? `rgba(196, 181, 253, ${(alpha * violetIntensity).toFixed(3)})`
          : node.cluster === 1
            ? `rgba(103, 232, 249, ${(alpha * cyanIntensity).toFixed(3)})`
            : `rgba(252, 211, 77, ${(alpha * goldIntensity).toFixed(3)})`;
      ctx.fill();
    }
    ctx.restore();

    // 4. Floating depth-sorted latent particles
    ctx.save();
    for (let i = 0; i < PARTICLES.length; i++) {
      const pt = PARTICLES[i];
      const yAnim = ((pt.y - t * 34 * pt.speed + 1120) % 2240) - 1120;
      const proj = project({ x: pt.x, y: yAnim, z: pt.z - 520 });
      const radius = Math.max(0.8, pt.size * proj.scale * 1.05);
      const alpha = Math.min(0.62, Math.max(0.08, proj.scale * 0.4));

      if (pt.hue === "violet") {
        ctx.fillStyle = `rgba(196, 181, 253, ${(alpha * violetIntensity).toFixed(3)})`;
      } else if (pt.hue === "cyan") {
        ctx.fillStyle = `rgba(103, 232, 249, ${(alpha * cyanIntensity).toFixed(3)})`;
      } else if (pt.hue === "gold") {
        ctx.fillStyle = `rgba(252, 211, 77, ${(alpha * goldIntensity).toFixed(3)})`;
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
    clusterTightness,
    violetIntensity,
    cyanIntensity,
    goldIntensity,
    emeraldIntensity,
  ]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 82% 54% at 50% 22%, ${EMB_C.bgDeep} 0%, ${EMB_C.bg} 72%, #02030A 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Reactive ambient color orbs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "-12%",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${EMB_C.violet} 0%, transparent 70%)`,
          opacity: 0.16 * violetIntensity,
          filter: "blur(72px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "14%",
          right: "-14%",
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${EMB_C.cyan} 0%, transparent 70%)`,
          opacity: 0.15 * cyanIntensity,
          filter: "blur(74px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "26%",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${EMB_C.gold} 0%, transparent 70%)`,
          opacity: 0.12 * goldIntensity,
          filter: "blur(78px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "24%",
          left: "10%",
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${EMB_C.emerald} 0%, transparent 70%)`,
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

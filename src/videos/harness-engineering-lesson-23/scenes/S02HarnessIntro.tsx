import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Center, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

const MODULES = [
  { name: "Agent Loop", icon: "🔄", color: C.cyan, angle: -90 },
  { name: "Tools", icon: "🛠️", color: C.amber, angle: -18 },
  { name: "Memory", icon: "🧠", color: C.violet, angle: 54 },
  { name: "Guardrails", icon: "🛡️", color: C.red, angle: 126 },
  { name: "Feedback", icon: "✅", color: C.green, angle: 198 },
];

export const S02HarnessIntro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(2);

  const ringProgress = useProgress(75, 195);
  const rotation = interpolate(frame, [0, d], [0, 36]);
  const coreSpring = useSpring(55);
  const statusSpring = useSpring(310);

  const cx = 360;
  const cy = 330;
  const radius = 230;

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="riser" at={12} enabled={sfx} />
      <Sfx name="chime" at={45} enabled={sfx} />
      <Sfx name="pop" at={115} enabled={sfx} />
      <Sfx name="pop" at={145} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="pop" at={205} enabled={sfx} />
      <Sfx name="pop" at={235} enabled={sfx} />
      <Sfx name="chime" at={315} enabled={sfx} />

      <Center gap={18}>
        <Label color={C.cyan} delay={0}>THE SOLUTION</Label>
        <Title size={74} color={C.amber} delay={10}>
          Harness Engineering
        </Title>

        {/* Concentric SVG Harness Architecture */}
        <div style={{ position: "relative", width: 720, height: 660 }}>
          <svg width={720} height={660} style={{ position: "absolute", inset: 0 }}>
            {/* Outer dashed infrastructure ring */}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={C.cyan}
              strokeWidth={3}
              strokeDasharray="14 10"
              opacity={0.55 * ringProgress}
              transform={`rotate(${rotation} ${cx} ${cy})`}
            />
            {/* Inner solid ring */}
            <circle
              cx={cx}
              cy={cy}
              r={138}
              fill="rgba(34,211,238,0.06)"
              stroke={C.amber}
              strokeWidth={2.5}
              strokeDasharray={2 * Math.PI * 138}
              strokeDashoffset={(1 - ringProgress) * 2 * Math.PI * 138}
              opacity={0.75}
            />
            {/* Spokes from AI Model Core to 5 Harness Modules */}
            {MODULES.map((m, i) => {
              const rad = (m.angle * Math.PI) / 180;
              const mx = cx + Math.cos(rad) * radius;
              const my = cy + Math.sin(rad) * radius;
              const sp = useSpring(105 + i * 28);
              return (
                <line
                  key={m.name}
                  x1={cx}
                  y1={cy}
                  x2={cx + (mx - cx) * sp}
                  y2={cy + (my - cy) * sp}
                  stroke={m.color}
                  strokeWidth={3}
                  opacity={0.65 * sp}
                />
              );
            })}
          </svg>

          {/* Center AI Model Core */}
          <div
            style={{
              position: "absolute",
              left: cx - 102,
              top: cy - 102,
              width: 204,
              height: 204,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(251,191,36,0.32) 0%, rgba(14,22,48,0.95) 72%)",
              border: `3px solid ${C.amber}`,
              boxShadow: `0 0 55px ${C.amber}66`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              opacity: coreSpring,
              transform: `scale(${0.65 + 0.35 * coreSpring})`,
            }}
          >
            <div style={{ fontSize: 44 }}>🧠</div>
            <div style={{ fontFamily: HE_DISPLAY, fontWeight: 800, fontSize: 28, color: C.text }}>
              AI MODEL
            </div>
            <div style={{ fontFamily: HE_MONO, fontSize: 16, color: C.amber }}>CORE ENGINE</div>
          </div>

          {/* 5 Surrounding Infrastructure Nodes */}
          {MODULES.map((m, i) => {
            const rad = (m.angle * Math.PI) / 180;
            const mx = cx + Math.cos(rad) * radius;
            const my = cy + Math.sin(rad) * radius;
            const sp = useSpring(112 + i * 28);
            const bob = Math.sin((frame + i * 16) / 20) * 4;
            return (
              <div
                key={m.name}
                style={{
                  position: "absolute",
                  left: mx - 88,
                  top: my - 46 + bob,
                  width: 176,
                  padding: "12px 10px",
                  borderRadius: 18,
                  background: "rgba(10, 17, 40, 0.94)",
                  border: `2px solid ${m.color}`,
                  boxShadow: `0 12px 28px rgba(0,0,0,0.55), 0 0 26px ${m.color}44`,
                  textAlign: "center",
                  opacity: sp,
                  transform: `scale(${0.6 + 0.4 * sp})`,
                }}
              >
                <div style={{ fontSize: 28 }}>{m.icon}</div>
                <div style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 22, color: m.color }}>
                  {m.name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom reliability banner */}
        <div
          style={{
            opacity: statusSpring,
            transform: `translateY(${(1 - statusSpring) * 28}px)`,
            padding: "16px 32px",
            borderRadius: 20,
            background: "rgba(52, 211, 153, 0.14)",
            border: `2px solid ${C.green}`,
            boxShadow: `0 0 36px ${C.green}35`,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span style={{ fontSize: 30 }}>⚙️</span>
          <span style={{ fontFamily: HE_MONO, fontWeight: 700, fontSize: 24, color: C.green }}>
            INFRASTRUCTURE FOR LONG & COMPLEX TASKS ✓
          </span>
        </div>
      </Center>
    </SceneShell>
  );
};

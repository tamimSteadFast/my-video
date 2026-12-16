import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Center, Chip, Label, SceneShell, Title, useSpring } from "../ui";

const STEPS = [
  { num: "01", title: "PLAN", desc: "Break down goal", color: C.cyan, icon: "🗺️", angle: -90, activeAt: 95 },
  { num: "02", title: "ACTION", desc: "Execute tools/code", color: C.amber, icon: "⚡", angle: 0, activeAt: 165 },
  { num: "03", title: "OBSERVE", desc: "Inspect results", color: C.violet, icon: "👁️", angle: 90, activeAt: 235 },
  { num: "04", title: "EVALUATE", desc: "Check quality", color: C.green, icon: "🎯", angle: 180, activeAt: 300 },
];

export const S03AgentLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(3);

  // Active index highlights each node in sync with narration, then loops!
  const orbAngleDeg = interpolate(frame, [95, 165, 235, 300, 385, d], [-90, 0, 90, 180, 270, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbRad = (orbAngleDeg * Math.PI) / 180;
  const cx = 390;
  const cy = 340;
  const radius = 235;
  const orbX = cx + Math.cos(orbRad) * radius;
  const orbY = cy + Math.sin(orbRad) * radius;

  const iteration = frame > 365 ? 2 : 1;
  const repeatSpring = useSpring(355);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={95} enabled={sfx} />
      <Sfx name="pop" at={165} enabled={sfx} />
      <Sfx name="pop" at={235} enabled={sfx} />
      <Sfx name="pop" at={300} enabled={sfx} />
      <Sfx name="chime" at={365} enabled={sfx} />

      <Center gap={18}>
        <Label color={C.cyan} delay={0}>COMPONENT 01</Label>
        <Title size={76} color={C.text} delay={8}>
          The <span style={{ color: C.cyan }}>Agent Loop</span>
        </Title>

        {/* Orbital SVG Loop */}
        <div style={{ position: "relative", width: 780, height: 680 }}>
          <svg width={780} height={680} style={{ position: "absolute", inset: 0 }}>
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth={6}
            />
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={C.cyan}
              strokeWidth={4}
              strokeDasharray="18 14"
              opacity={0.65}
            />
            {/* Glowing traveling energy orb */}
            {frame >= 90 ? (
              <g>
                <circle cx={orbX} cy={orbY} r={24} fill={C.amber} opacity={0.28} />
                <circle cx={orbX} cy={orbY} r={11} fill={C.amber} />
              </g>
            ) : null}
          </svg>

          {/* Center Hub */}
          <div
            style={{
              position: "absolute",
              left: cx - 108,
              top: cy - 108,
              width: 216,
              height: 216,
              borderRadius: "50%",
              background: "rgba(10, 17, 40, 0.94)",
              border: `2.5px solid ${iteration > 1 ? C.green : C.cyan}`,
              boxShadow: `0 0 46px ${iteration > 1 ? C.green : C.cyan}44`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: HE_MONO, fontSize: 18, color: C.muted, letterSpacing: 2 }}>
              ITERATION
            </div>
            <div style={{ fontFamily: HE_DISPLAY, fontWeight: 800, fontSize: 54, color: C.text }}>
              #{iteration}
            </div>
            <div
              style={{
                fontFamily: HE_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: iteration > 1 ? C.green : C.amber,
              }}
            >
              {iteration > 1 ? "↻ REPEATING" : "IN PROGRESS"}
            </div>
          </div>

          {/* 4 Step Cards around the loop */}
          {STEPS.map((st, idx) => {
            const rad = (st.angle * Math.PI) / 180;
            const sx = cx + Math.cos(rad) * radius;
            const sy = cy + Math.sin(rad) * radius;
            const sp = useSpring(45 + idx * 14);
            const isActive =
              frame >= st.activeAt &&
              (idx === STEPS.length - 1 ? frame < 365 : frame < STEPS[idx + 1].activeAt);
            const isDone = frame >= st.activeAt;
            return (
              <div
                key={st.title}
                style={{
                  position: "absolute",
                  left: sx - 115,
                  top: sy - 62,
                  width: 230,
                  padding: "16px 18px",
                  borderRadius: 22,
                  background: isActive ? "rgba(15, 24, 54, 0.97)" : "rgba(12, 20, 46, 0.96)",
                  border: `2.5px solid ${isDone ? st.color : C.border}`,
                  boxShadow: isActive
                    ? `0 0 44px ${st.color}77, inset 0 0 28px ${st.color}38`
                    : "0 14px 30px rgba(0,0,0,0.55)",
                  opacity: sp,
                  transform: `scale(${(0.7 + 0.3 * sp) * (isActive ? 1.09 : 1)})`,
                  textAlign: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <span style={{ fontSize: 28 }}>{st.icon}</span>
                  <span style={{ fontFamily: HE_MONO, fontSize: 20, fontWeight: 700, color: st.color }}>
                    {st.num}
                  </span>
                </div>
                <div style={{ fontFamily: HE_DISPLAY, fontWeight: 800, fontSize: 30, color: C.text, marginTop: 4 }}>
                  {st.title}
                </div>
                <div style={{ fontFamily: HE_MONO, fontSize: 17, color: C.muted, marginTop: 2 }}>
                  {st.desc}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ opacity: repeatSpring, transform: `scale(${0.8 + 0.2 * repeatSpring})` }}>
          <Chip color={C.green} mono size={24}>
            ↻ REPEAT UNTIL TASK SUCCEEDS
          </Chip>
        </div>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RA30_DISPLAY, RA30_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, DevBadge, PUNCH, SceneShell, SNAPPY, springAt } from "../ui";

export const S05ReActLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(5); // 195 frames (6.49s)

  // Exact audio-synced loop steps:
  // f21 (0.70s): "Reason"
  // f48 (1.60s): "Action"
  // f75 (2.50s): "Observation"
  // f130 (4.35s): "AI জটিল কাজ সম্পন্ন করতে পারে।"
  const reasonLit = frame >= 20;
  const actionLit = frame >= 48;
  const obsLit = frame >= 75;
  const solved = frame >= 130;

  const activeStage = solved
    ? 3
    : obsLit
      ? 2
      : actionLit
        ? 1
        : reasonLit
          ? 0
          : -1;

  // Orbiting energy dot around the circular ReAct ring
  const orbitAngle = ((frame - 16) * 4.6 * Math.PI) / 180;
  const cx = 420;
  const cy = 240;
  const r = 175;
  const orbX = cx + Math.cos(orbitAngle - Math.PI / 2) * r;
  const orbY = cy + Math.sin(orbitAngle - Math.PI / 2) * r;

  const ringDraw = interpolate(frame, [4, 28], [1100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sReason = springAt(frame, fps, 18, PUNCH);
  const sAction = springAt(frame, fps, 46, PUNCH);
  const sObs = springAt(frame, fps, 73, PUNCH);
  const sSolved = springAt(frame, fps, 130, PUNCH);
  const chip1 = springAt(frame, fps, 142, SNAPPY);
  const chip2 = springAt(frame, fps, 152, SNAPPY);
  const chip3 = springAt(frame, fps, 162, SNAPPY);

  return (
    <SceneShell duration={dur} direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={20} enabled={sfx} />
      <Sfx name="click" at={48} enabled={sfx} />
      <Sfx name="click" at={75} enabled={sfx} />
      <Sfx name="chime" at={130} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <DevBadge label="THE REACT LOOP" accent={C.cyan} delay={0} />

        {/* Triangular / Circular ReAct Loop Diagram */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 500,
            borderRadius: 28,
            background: "rgba(6, 11, 26, 0.90)",
            border: `2px solid ${solved ? C.cyan : "rgba(34,211,238,0.35)"}`,
            boxShadow: solved
              ? `0 0 42px ${C.cyan}33, 0 20px 50px rgba(0,0,0,0.6)`
              : "0 20px 50px rgba(0,0,0,0.55)",
            overflow: "hidden",
          }}
        >
          {/* SVG Ring + Orbiting Energy Pulse */}
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 840 480"
            style={{ position: "absolute", inset: 0 }}
          >
            <defs>
              <linearGradient id="reactRingGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={C.cyan} />
                <stop offset="50%" stopColor={C.purple} />
                <stop offset="100%" stopColor={C.green} />
              </linearGradient>
            </defs>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.10)"
              strokeWidth={8}
              strokeDasharray="10 10"
            />
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="url(#reactRingGrad)"
              strokeWidth={8}
              strokeDasharray={1100}
              strokeDashoffset={ringDraw}
              strokeLinecap="round"
            />
            {frame >= 20 && (
              <>
                <circle cx={orbX} cy={orbY} r={16} fill={C.cyan} opacity={0.28} />
                <circle cx={orbX} cy={orbY} r={8} fill={C.text} />
              </>
            )}
          </svg>

          {/* Center label */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: RA30_DISPLAY,
                fontWeight: 800,
                fontSize: 42,
                color: C.text,
                letterSpacing: -1,
              }}
            >
              ReAct
            </div>
            <div
              style={{
                fontFamily: RA30_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 2,
              }}
            >
              LOOP
            </div>
          </div>

          {/* Node 1: REASON (Top Center) */}
          <div
            style={{
              position: "absolute",
              top: 22,
              left: "50%",
              transform: `translateX(-50%) scale(${
                (0.88 + sReason * 0.12) * (activeStage === 0 || solved ? 1.06 : 1)
              })`,
              opacity: Math.max(0.28, sReason),
              padding: "14px 28px",
              borderRadius: 20,
              background: activeStage === 0 || solved ? C.cyan : C.cardSolid,
              border: `2.5px solid ${C.cyan}`,
              boxShadow:
                activeStage === 0 || solved
                  ? `0 0 32px ${C.cyan}88`
                  : "0 10px 26px rgba(0,0,0,0.6)",
              fontFamily: RA30_MONO,
              fontSize: 32,
              fontWeight: 800,
              color: activeStage === 0 || solved ? C.bg : C.cyan,
            }}
          >
            1. REASON
          </div>

          {/* Node 2: ACTION (Bottom Right) */}
          <div
            style={{
              position: "absolute",
              bottom: 34,
              right: 26,
              transform: `scale(${
                (0.88 + sAction * 0.12) * (activeStage === 1 || solved ? 1.06 : 1)
              })`,
              opacity: Math.max(0.28, sAction),
              padding: "14px 26px",
              borderRadius: 20,
              background: activeStage === 1 || solved ? C.purple : C.cardSolid,
              border: `2.5px solid ${C.purple}`,
              boxShadow:
                activeStage === 1 || solved
                  ? `0 0 32px ${C.purple}88`
                  : "0 10px 26px rgba(0,0,0,0.6)",
              fontFamily: RA30_MONO,
              fontSize: 32,
              fontWeight: 800,
              color: activeStage === 1 || solved ? C.text : C.purple,
            }}
          >
            2. ACTION
          </div>

          {/* Node 3: OBSERVATION (Bottom Left) */}
          <div
            style={{
              position: "absolute",
              bottom: 34,
              left: 26,
              transform: `scale(${
                (0.88 + sObs * 0.12) * (activeStage === 2 || solved ? 1.06 : 1)
              })`,
              opacity: Math.max(0.28, sObs),
              padding: "14px 22px",
              borderRadius: 20,
              background: activeStage === 2 || solved ? C.green : C.cardSolid,
              border: `2.5px solid ${C.green}`,
              boxShadow:
                activeStage === 2 || solved
                  ? `0 0 32px ${C.green}88`
                  : "0 10px 26px rgba(0,0,0,0.6)",
              fontFamily: RA30_MONO,
              fontSize: 30,
              fontWeight: 800,
              color: activeStage === 2 || solved ? C.bg : C.green,
            }}
          >
            3. OBSERVE
          </div>
        </div>

        {/* Complex Task Solved Payoff Card (4.35s - 6.49s) */}
        {solved && (
          <div
            style={{
              opacity: sSolved,
              transform: `scale(${0.9 + sSolved * 0.1})`,
            }}
          >
            <Card accent={C.cyan} delay={130} highlighted>
              <div
                style={{
                  fontFamily: RA30_MONO,
                  fontSize: 34,
                  fontWeight: 800,
                  color: C.text,
                  marginBottom: 14,
                  textAlign: "center",
                }}
              >
                <span style={{ color: C.green }}>✓</span> Complex Tasks Solved
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                {[
                  { label: "Code Debug", s: chip1, color: C.cyan },
                  { label: "Live APIs", s: chip2, color: C.purple },
                  { label: "Multi-Step", s: chip3, color: C.cyan },
                ].map((c) => (
                  <span
                    key={c.label}
                    style={{
                      opacity: c.s,
                      transform: `translateY(${(1 - c.s) * 12}px)`,
                      fontFamily: RA30_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: c.color,
                      padding: "6px 16px",
                      borderRadius: 999,
                      background: `${c.color}1E`,
                      border: `1.5px solid ${c.color}77`,
                    }}
                  >
                    {c.label}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </SceneShell>
  );
};

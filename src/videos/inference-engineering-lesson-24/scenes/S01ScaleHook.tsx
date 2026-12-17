import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, INF24_BANGLA, INF24_DISPLAY, INF24_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  BOUNCY,
  Center,
  Chip,
  EngineFrame,
  SceneShell,
  springAt,
  useProgress,
  useSpring,
} from "../ui";

const PROMPT_TEXT = "Explain quantum computing in simple terms...";
const STREAM_TEXT =
  "Quantum computers use qubits that exist in superposition, solving complex problems exponentially faster...";

const USER_NODES = [
  { angle: -90, label: "Dhaka", color: C.cyan },
  { angle: -30, label: "Tokyo", color: C.amber },
  { angle: 30, label: "London", color: C.violet },
  { angle: 90, label: "NY", color: C.green },
  { angle: 150, label: "Berlin", color: C.blue },
  { angle: 210, label: "Delhi", color: C.cyan },
];

export const S01ScaleHook: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(1);

  // Beat timings:
  // 0-80: ChatGPT UI prompt & fast reply
  // 80-210: Scale explosion -> millions of users sending simultaneous requests
  // 210-315: Instant parallel responses (<120ms)
  // 315-452: Behind-the-scenes Engineering Discipline reveal
  // 452-495: INFERENCE ENGINEERING hero title lockup

  const typedChars = Math.floor(
    interpolate(frame, [10, 42], [0, PROMPT_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const streamChars = Math.floor(
    interpolate(frame, [45, 82], [0, STREAM_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const scalePhase = useProgress(82, 115);
  const responseBurst = useProgress(210, 260);
  const peelOpen = useSpring(318);
  const heroLockup = useSpring(446, BOUNCY);

  const userCount = Math.round(
    interpolate(frame, [85, 200], [1, 2400000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const formatUsers = (n: number) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M+`;
    if (n >= 1000) return `${Math.round(n / 1000)}K+`;
    return `${n}`;
  };

  // Phase 1 card shrinks slightly as Phase 2 cluster expands around it
  const showChatMockup = frame < 115;
  const chatOpacity = interpolate(frame, [0, 12, 95, 115], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const clusterOpacity = interpolate(frame, [85, 110, 315, 338], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const revealOpacity = interpolate(frame, [315, 338], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={44} enabled={sfx} />
      <Sfx name="whoosh" at={88} enabled={sfx} />
      <Sfx name="pop" at={215} enabled={sfx} />
      <Sfx name="riser" at={315} enabled={sfx} />
      <Sfx name="chime" at={448} enabled={sfx} />

      {/* PHASE 1: ChatGPT Mobile UI Mockup (0..115f) */}
      {showChatMockup ? (
        <Center gap={20}>
          <div style={{ opacity: chatOpacity, width: 840 }}>
            <Chip color={C.green} mono delay={4} size={22}>
              DAILY AI EXPERIENCE
            </Chip>
            <div style={{ height: 18 }} />
            <EngineFrame
              color={C.cyan}
              label="CHATGPT • AI INTERFACE"
              rightLabel="● ONLINE"
              rightColor={C.green}
              delay={6}
              style={{ width: 840 }}
            >
              {/* User message */}
              <div
                style={{
                  alignSelf: "flex-end",
                  marginLeft: "auto",
                  maxWidth: "85%",
                  padding: "18px 22px",
                  borderRadius: "20px 20px 6px 20px",
                  background: "rgba(34, 211, 238, 0.16)",
                  border: `1.5px solid ${C.cyan}66`,
                  fontFamily: INF24_DISPLAY,
                  fontSize: 27,
                  fontWeight: 600,
                  color: C.text,
                  marginBottom: 18,
                }}
              >
                <div
                  style={{
                    fontFamily: INF24_MONO,
                    fontSize: 16,
                    color: C.cyan,
                    marginBottom: 6,
                  }}
                >
                  YOU
                </div>
                {PROMPT_TEXT.slice(0, typedChars)}
                {frame < 44 ? (
                  <span style={{ color: C.cyan }}>|</span>
                ) : null}
              </div>

              {/* Assistant streaming response */}
              <div
                style={{
                  padding: "20px 22px",
                  borderRadius: "20px 20px 20px 6px",
                  background: "rgba(255,255,255,0.05)",
                  border: `1.5px solid ${C.border}`,
                  minHeight: 170,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: INF24_MONO,
                      fontSize: 17,
                      fontWeight: 700,
                      color: C.green,
                    }}
                  >
                    🤖 AI ASSISTANT
                  </span>
                  <span
                    style={{
                      fontFamily: INF24_MONO,
                      fontSize: 17,
                      fontWeight: 700,
                      color: C.amber,
                    }}
                  >
                    ⚡ 98 TOK/S
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: INF24_DISPLAY,
                    fontSize: 26,
                    lineHeight: 1.42,
                    color: C.text,
                  }}
                >
                  {STREAM_TEXT.slice(0, streamChars)}
                </div>
              </div>
            </EngineFrame>
          </div>
        </Center>
      ) : null}

      {/* PHASE 2 & 3: Millions of Users -> Parallel Request Storm & Instant Response (85..338f) */}
      {frame >= 85 && frame < 340 ? (
        <Center gap={18}>
          <div
            style={{
              opacity: clusterOpacity,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              width: "100%",
            }}
          >
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <Chip color={C.amber} mono delay={0} size={22}>
                CONCURRENT USERS: {formatUsers(userCount)}
              </Chip>
              {frame >= 210 ? (
                <Chip color={C.green} mono delay={0} size={22}>
                  TTFT: 92ms ⚡
                </Chip>
              ) : null}
            </div>

            {/* Orbital Scale Diagram */}
            <div style={{ position: "relative", width: 820, height: 640 }}>
              <svg
                width={820}
                height={640}
                style={{ position: "absolute", inset: 0 }}
              >
                {/* Concentric request shockwaves */}
                {[145, 225, 300].map((r, idx) => {
                  const wavePhase = ((frame * 2.5 + idx * 45) % 120) / 120;
                  const ringR = 100 + wavePhase * 210;
                  return (
                    <React.Fragment key={r}>
                      <circle
                        cx={410}
                        cy={320}
                        r={r}
                        fill="none"
                        stroke="rgba(255,255,255,0.09)"
                        strokeWidth={2}
                        strokeDasharray="10 10"
                      />
                      <circle
                        cx={410}
                        cy={320}
                        r={ringR}
                        fill="none"
                        stroke={frame >= 210 ? C.green : C.cyan}
                        strokeWidth={3}
                        opacity={(1 - wavePhase) * 0.55}
                      />
                    </React.Fragment>
                  );
                })}

                {/* Incoming request packets & outgoing fast response beams */}
                {USER_NODES.map((node, idx) => {
                  const rad = (node.angle * Math.PI) / 180;
                  const nx = 410 + Math.cos(rad) * 265;
                  const ny = 320 + Math.sin(rad) * 245;
                  const packetT = ((frame * 0.04 + idx * 0.17) % 1);
                  const px = nx + (410 - nx) * packetT;
                  const py = ny + (320 - ny) * packetT;
                  const respT = ((frame * 0.055 + idx * 0.15) % 1);
                  const rx = 410 + (nx - 410) * respT;
                  const ry = 320 + (ny - 320) * respT;

                  return (
                    <g key={node.label}>
                      <line
                        x1={nx}
                        y1={ny}
                        x2={410}
                        y2={320}
                        stroke={frame >= 210 ? C.green : node.color}
                        strokeWidth={2.5}
                        strokeOpacity={0.35}
                      />
                      {/* Inbound request dot */}
                      <circle
                        cx={px}
                        cy={py}
                        r={7}
                        fill={C.amber}
                        opacity={scalePhase}
                      />
                      {/* Outbound instant response dot */}
                      {frame >= 210 ? (
                        <circle
                          cx={rx}
                          cy={ry}
                          r={8}
                          fill={C.green}
                          opacity={responseBurst}
                        />
                      ) : null}
                    </g>
                  );
                })}
              </svg>

              {/* Central AI Cluster Hub */}
              <div
                style={{
                  position: "absolute",
                  left: 410 - 115,
                  top: 320 - 115,
                  width: 230,
                  height: 230,
                  borderRadius: "50%",
                  background: "rgba(9, 15, 36, 0.96)",
                  border: `3px solid ${frame >= 210 ? C.green : C.cyan}`,
                  boxShadow: `0 0 60px ${frame >= 210 ? C.green : C.cyan}55`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 44 }}>🧠</div>
                <div
                  style={{
                    fontFamily: INF24_DISPLAY,
                    fontWeight: 800,
                    fontSize: 28,
                    color: C.text,
                    marginTop: 4,
                  }}
                >
                  AI CLUSTER
                </div>
                <div
                  style={{
                    fontFamily: INF24_MONO,
                    fontWeight: 700,
                    fontSize: 18,
                    color: frame >= 210 ? C.green : C.amber,
                    marginTop: 4,
                  }}
                >
                  {frame >= 210 ? "FAST RESPONSE ⚡" : "HIGH TRAFFIC"}
                </div>
              </div>

              {/* 6 Global User Nodes */}
              {USER_NODES.map((node, idx) => {
                const rad = (node.angle * Math.PI) / 180;
                const nx = 410 + Math.cos(rad) * 265;
                const ny = 320 + Math.sin(rad) * 245;
                const sp = springAt(frame, fps, 92 + idx * 8);
                return (
                  <div
                    key={node.label}
                    style={{
                      position: "absolute",
                      left: nx - 72,
                      top: ny - 36,
                      width: 144,
                      padding: "10px 12px",
                      borderRadius: 16,
                      background: C.card,
                      border: `2px solid ${frame >= 210 ? C.green : node.color}`,
                      opacity: sp,
                      transform: `scale(${0.7 + 0.3 * sp})`,
                      textAlign: "center",
                      boxShadow: "0 12px 24px rgba(0,0,0,0.5)",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: INF24_MONO,
                        fontSize: 18,
                        fontWeight: 700,
                        color: frame >= 210 ? C.green : node.color,
                      }}
                    >
                      👥 {node.label}
                    </div>
                    <div
                      style={{
                        fontFamily: INF24_MONO,
                        fontSize: 14,
                        color: C.muted,
                      }}
                    >
                      {frame >= 210 ? "STREAMING ✓" : "PROMPTING..."}
                    </div>
                  </div>
                );
              })}
            </div>

            {frame >= 220 ? (
              <div
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 40,
                  color: C.green,
                  textShadow: `0 0 28px ${C.green}55`,
                }}
              >
                MILLIONS SERVED IN MILLISECONDS ⚡
              </div>
            ) : null}
          </div>
        </Center>
      ) : null}

      {/* PHASE 4 & 5: Behind the Scenes Discipline -> INFERENCE ENGINEERING Reveal (315..495f) */}
      {frame >= 315 ? (
        <Center gap={26}>
          <div
            style={{
              opacity: revealOpacity,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              width: "100%",
            }}
          >
            <Chip color={C.violet} mono size={23}>
              BEHIND THE SCENES
            </Chip>

            <EngineFrame
              color={C.cyan}
              label="CORE ENGINEERING DISCIPLINE"
              rightLabel="LESSON 24"
              rightColor={C.amber}
              style={{ width: 840 }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 14,
                  marginBottom: 24,
                }}
              >
                {[
                  { icon: "⚡", label: "GPU Kernels", c: C.cyan },
                  { icon: "📦", label: "Smart Batching", c: C.amber },
                  { icon: "☸️", label: "Auto Scaling", c: C.green },
                ].map((item, i) => {
                  const sp = springAt(frame, fps, 330 + i * 16);
                  return (
                    <div
                      key={item.label}
                      style={{
                        opacity: sp,
                        transform: `translateY(${(1 - sp) * 20}px)`,
                        padding: "16px 12px",
                        borderRadius: 16,
                        background: `${item.c}14`,
                        border: `1.5px solid ${item.c}66`,
                        textAlign: "center",
                      }}
                    >
                      <div style={{ fontSize: 34 }}>{item.icon}</div>
                      <div
                        style={{
                          fontFamily: INF24_MONO,
                          fontSize: 19,
                          fontWeight: 700,
                          color: item.c,
                          marginTop: 6,
                        }}
                      >
                        {item.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Hero Title Lockup */}
              <div
                style={{
                  opacity: heroLockup,
                  transform: `scale(${0.76 + 0.24 * heroLockup})`,
                  textAlign: "center",
                  padding: "24px 16px",
                  borderRadius: 20,
                  background:
                    "linear-gradient(135deg, rgba(34,211,238,0.16), rgba(167,139,250,0.16))",
                  border: `2px solid ${C.cyan}`,
                  boxShadow: `0 0 44px ${C.cyan}40`,
                }}
              >
                <div
                  style={{
                    fontFamily: INF24_MONO,
                    fontWeight: 700,
                    fontSize: 20,
                    color: C.amber,
                    letterSpacing: 4,
                    marginBottom: 8,
                  }}
                >
                  THE DISCIPLINE
                </div>
                <div
                  style={{
                    fontFamily: INF24_DISPLAY,
                    fontWeight: 800,
                    fontSize: 64,
                    lineHeight: 1.05,
                    color: C.text,
                    textShadow: `0 0 36px ${C.cyan}70`,
                  }}
                >
                  INFERENCE{" "}
                  <span style={{ color: C.cyan }}>ENGINEERING</span>
                </div>
                <div
                  style={{
                    fontFamily: INF24_BANGLA,
                    fontWeight: 700,
                    fontSize: 30,
                    color: C.muted,
                    marginTop: 10,
                    opacity: peelOpen,
                  }}
                >
                  AI Model-কে দ্রুত ও স্কেলেবল করার বিজ্ঞান
                </div>
              </div>
            </EngineFrame>
          </div>
        </Center>
      ) : null}
    </SceneShell>
  );
};

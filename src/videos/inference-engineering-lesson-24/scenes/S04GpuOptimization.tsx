import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, INF24_DISPLAY, INF24_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Center,
  Chip,
  EngineFrame,
  Label,
  SceneShell,
  Title,
  springAt,
} from "../ui";

const PILLARS = [
  {
    name: "CUDA",
    detail: "<<<grid, block>>>",
    desc: "Parallel Threading",
    color: C.green,
    at: 330,
  },
  {
    name: "GPU MEMORY",
    detail: "3.35 TB/s HBM",
    desc: "VRAM Bandwidth",
    color: C.cyan,
    at: 382,
  },
  {
    name: "KERNEL OPT",
    detail: "Fused Ops ⚡",
    desc: "Zero Overhead",
    color: C.amber,
    at: 432,
  },
];

export const S04GpuOptimization: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(4);

  // Beat timings:
  // 0-135: GPU Optimization + Hardware Die
  // 135-326: Parallel Computing & Matrix Multiplication
  // 326-493: CUDA, GPU Memory, Kernel Optimization

  // Sequential CPU index (slow: 1 cell every 25 frames)
  const cpuStep = Math.floor(
    interpolate(frame, [135, 310], [0, 7], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Parallel GPU wave (all 16 tensor cells fire together in fast waves!)
  const gpuWave = (row: number, col: number) => {
    if (frame < 135) return 0.15;
    const wave = Math.sin((frame - 135) * 0.25 - (row + col) * 0.45);
    return 0.45 + 0.55 * Math.max(0, wave);
  };

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={135} enabled={sfx} />
      <Sfx name="click" at={215} enabled={sfx} />
      <Sfx name="pop" at={330} enabled={sfx} />
      <Sfx name="pop" at={382} enabled={sfx} />
      <Sfx name="chime" at={434} enabled={sfx} />

      <Center gap={18}>
        <Label color={C.green} delay={0}>
          HARDWARE ACCELERATION
        </Label>
        <Title size={62} delay={6}>
          <span style={{ color: C.green }}>GPU</span> Optimization
        </Title>

        {/* GPU Silicon Die + Matrix Multiplication */}
        <EngineFrame
          color={C.green}
          label="GPU TENSOR ENGINE • PARALLEL COMPUTE"
          rightLabel="MATRIX MUL A × B"
          rightColor={C.cyan}
          delay={16}
        >
          {/* CPU vs GPU Parallel Comparison */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.4fr",
              gap: 18,
              marginBottom: 20,
            }}
          >
            {/* CPU Sequential */}
            <div
              style={{
                padding: "16px",
                borderRadius: 18,
                background: "rgba(251,113,133,0.08)",
                border: `1.5px solid ${C.red}66`,
              }}
            >
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.red,
                  marginBottom: 10,
                }}
              >
                CPU • SEQUENTIAL
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 10,
                }}
              >
                {[0, 1, 2, 3].map((idx) => {
                  const active = idx === cpuStep % 4 && frame >= 135;
                  return (
                    <div
                      key={idx}
                      style={{
                        height: 48,
                        borderRadius: 10,
                        background: active
                          ? C.red
                          : "rgba(255,255,255,0.08)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: INF24_MONO,
                        fontSize: 16,
                        fontWeight: 700,
                        color: active ? "#060A18" : C.muted,
                      }}
                    >
                      {active ? "1×1" : "WAIT"}
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 15,
                  color: C.muted,
                  marginTop: 10,
                }}
              >
                One step at a time
              </div>
            </div>

            {/* GPU Massive Parallel Matrix Multiplication */}
            <div
              style={{
                padding: "16px",
                borderRadius: 18,
                background: "rgba(52,211,153,0.10)",
                border: `2px solid ${C.green}`,
                boxShadow: `0 0 28px ${C.green}22`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: INF24_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.green,
                  marginBottom: 10,
                }}
              >
                <span>GPU • PARALLEL CORES</span>
                <span style={{ color: C.amber }}>1000× FASTER</span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 8,
                }}
              >
                {[0, 1, 2, 3].map((r) =>
                  [0, 1, 2, 3].map((c) => {
                    const intensity = gpuWave(r, c);
                    return (
                      <div
                        key={`${r}-${c}`}
                        style={{
                          height: 36,
                          borderRadius: 8,
                          background: `rgba(52, 211, 153, ${intensity})`,
                          border: `1px solid ${C.green}88`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: INF24_MONO,
                          fontSize: 13,
                          fontWeight: 700,
                          color: intensity > 0.65 ? "#060A18" : C.text,
                        }}
                      >
                        W·X
                      </div>
                    );
                  })
                )}
              </div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 15,
                  color: C.cyan,
                  marginTop: 10,
                }}
              >
                Parallel Matrix Multiplication [A × B = C]
              </div>
            </div>
          </div>

          {/* 3 Optimization Pillars: CUDA, GPU Memory, Kernel Optimization */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: 14,
            }}
          >
            {PILLARS.map((p) => {
              const sp = springAt(frame, fps, p.at);
              return (
                <div
                  key={p.name}
                  style={{
                    opacity: sp,
                    transform: `translateY(${(1 - sp) * 24}px) scale(${0.86 + 0.14 * sp})`,
                    padding: "16px 12px",
                    borderRadius: 18,
                    background: `${p.color}16`,
                    border: `2px solid ${p.color}`,
                    textAlign: "center",
                    boxShadow: `0 0 26px ${p.color}28`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: INF24_DISPLAY,
                      fontWeight: 800,
                      fontSize: 24,
                      color: p.color,
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      fontFamily: INF24_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: C.text,
                      marginTop: 8,
                    }}
                  >
                    {p.detail}
                  </div>
                  <div
                    style={{
                      fontFamily: INF24_MONO,
                      fontSize: 14,
                      color: C.muted,
                      marginTop: 4,
                    }}
                  >
                    {p.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </EngineFrame>

        <Chip color={C.cyan} mono delay={200} size={21}>
          MAXIMIZE TENSOR CORE THROUGHPUT ⚡
        </Chip>
      </Center>
    </SceneShell>
  );
};

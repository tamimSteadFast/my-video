import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, INF24_DISPLAY, INF24_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  Center,
  Chip,
  Label,
  SceneShell,
  Title,
  progressAt,
  springAt,
} from "../ui";

const REQUEST_IDS = ["R1", "R2", "R3", "R4"];
const KV_TOKENS = ["AI", "is", "super", "fast"];

export const S05OptimizationTrio: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(5);

  // Beat timings:
  // 0-153: Batching, Quantization, KV Cache intro
  // 153-270: Batching (multiple requests processed together)
  // 270-363: Quantization (reduces model memory usage)
  // 363-506: KV Cache (reuses past computation for faster generation)

  const batchActive = frame >= 150 && frame < 270;
  const quantActive = frame >= 270 && frame < 363;
  const kvActive = frame >= 363;

  const batchMerge = progressAt(frame, 155, 225);
  const quantShrink = progressAt(frame, 272, 342);
  const kvStep = Math.floor(
    interpolate(frame, [368, 480], [1, 4.99], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const memoryGb = Math.round(interpolate(quantShrink, [0, 1], [140, 35]));

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={45} enabled={sfx} />
      <Sfx name="pop" at={80} enabled={sfx} />
      <Sfx name="pop" at={115} enabled={sfx} />
      <Sfx name="click" at={154} enabled={sfx} />
      <Sfx name="click" at={272} enabled={sfx} />
      <Sfx name="chime" at={366} enabled={sfx} />

      <Center gap={16}>
        <Label color={C.cyan} delay={0}>
          PERFORMANCE BOOSTERS
        </Label>
        <Title size={58} delay={6}>
          The <span style={{ color: C.cyan }}>Big Three</span> Optimizations
        </Title>

        {/* 1. CONTINUOUS BATCHING */}
        <Card
          delay={36}
          color={C.cyan}
          tilt={3}
          style={{
            width: 860,
            padding: "18px 22px",
            border: `2.5px solid ${batchActive ? C.cyan : `${C.cyan}45`}`,
            boxShadow: batchActive
              ? `0 0 42px ${C.cyan}50`
              : "0 14px 28px rgba(0,0,0,0.45)",
            opacity: frame >= 270 ? 0.72 : 1,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 28 }}>📦</span>
              <span
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 28,
                  color: C.cyan,
                }}
              >
                01. BATCHING
              </span>
            </div>
            <Chip color={C.cyan} mono size={16}>
              MULTI-REQUEST PARALLEL
            </Chip>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              {REQUEST_IDS.map((req) => {
                const shift = batchMerge * 10;
                return (
                  <div
                    key={req}
                    style={{
                      transform: `translateX(${shift}px)`,
                      padding: "10px 14px",
                      borderRadius: 12,
                      background: "rgba(34,211,238,0.18)",
                      border: `1.5px solid ${C.cyan}`,
                      fontFamily: INF24_MONO,
                      fontWeight: 700,
                      fontSize: 18,
                      color: C.text,
                    }}
                  >
                    {req}
                  </div>
                );
              })}
            </div>
            <div
              style={{
                fontFamily: INF24_MONO,
                fontSize: 26,
                color: C.cyan,
                fontWeight: 700,
              }}
            >
              ⇒
            </div>
            <div
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: 14,
                background: batchActive
                  ? "rgba(52,211,153,0.18)"
                  : "rgba(255,255,255,0.06)",
                border: `1.5px solid ${batchActive ? C.green : C.border}`,
                textAlign: "center",
                fontFamily: INF24_MONO,
                fontWeight: 700,
                fontSize: 19,
                color: batchActive ? C.green : C.muted,
              }}
            >
              1 GPU PASS • {batchActive ? "96% UTIL" : "BATCH READY"}
            </div>
          </div>
        </Card>

        {/* 2. QUANTIZATION */}
        <Card
          delay={70}
          color={C.amber}
          tilt={3}
          style={{
            width: 860,
            padding: "18px 22px",
            border: `2.5px solid ${quantActive ? C.amber : `${C.amber}45`}`,
            boxShadow: quantActive
              ? `0 0 42px ${C.amber}50`
              : "0 14px 28px rgba(0,0,0,0.45)",
            opacity: frame >= 363 ? 0.72 : 1,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 28 }}>📉</span>
              <span
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 28,
                  color: C.amber,
                }}
              >
                02. QUANTIZATION
              </span>
            </div>
            <Chip color={C.amber} mono size={16}>
              FP16 → INT4 (-75% VRAM)
            </Chip>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  height: 26,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.08)",
                  overflow: "hidden",
                  padding: 3,
                }}
              >
                <div
                  style={{
                    width: `${interpolate(quantShrink, [0, 1], [100, 28])}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${C.amber}, ${C.green})`,
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: INF24_MONO,
                  fontSize: 16,
                  color: C.muted,
                  marginTop: 6,
                }}
              >
                <span>16-BIT WEIGHTS</span>
                <span style={{ color: C.amber }}>4-BIT COMPACT</span>
              </div>
            </div>
            <div
              style={{
                minWidth: 160,
                textAlign: "right",
                fontFamily: INF24_DISPLAY,
                fontWeight: 800,
                fontSize: 34,
                color: C.amber,
              }}
            >
              {memoryGb} GB
            </div>
          </div>
        </Card>

        {/* 3. KV CACHE */}
        <Card
          delay={105}
          color={C.green}
          tilt={3}
          style={{
            width: 860,
            padding: "18px 22px",
            border: `2.5px solid ${kvActive ? C.green : `${C.green}45`}`,
            boxShadow: kvActive
              ? `0 0 42px ${C.green}50`
              : "0 14px 28px rgba(0,0,0,0.45)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 28 }}>⚡</span>
              <span
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 28,
                  color: C.green,
                }}
              >
                03. KV CACHE
              </span>
            </div>
            <Chip color={C.green} mono size={16}>
              REUSE PAST K/V TENSORS
            </Chip>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
            {KV_TOKENS.map((tok, idx) => {
              const cached = idx < kvStep - 1;
              const current = idx === kvStep - 1;
              const sp = springAt(frame, fps, 365 + idx * 14);
              return (
                <div
                  key={tok}
                  style={{
                    flex: 1,
                    opacity: kvActive ? sp : 0.75,
                    padding: "10px 8px",
                    borderRadius: 14,
                    background: cached
                      ? "rgba(52,211,153,0.20)"
                      : current
                        ? "rgba(34,211,238,0.22)"
                        : "rgba(255,255,255,0.05)",
                    border: `1.5px solid ${
                      cached ? C.green : current ? C.cyan : C.border
                    }`,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: INF24_DISPLAY,
                      fontWeight: 700,
                      fontSize: 22,
                      color: C.text,
                    }}
                  >
                    "{tok}"
                  </div>
                  <div
                    style={{
                      fontFamily: INF24_MONO,
                      fontSize: 14,
                      fontWeight: 700,
                      color: cached ? C.green : current ? C.cyan : C.muted,
                      marginTop: 4,
                    }}
                  >
                    {cached ? "CACHED ♻" : current ? "NEW ⚡" : "QUEUE"}
                  </div>
                </div>
              );
            })}
          </div>
          {kvActive ? (
            <div
              style={{
                fontFamily: INF24_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: C.green,
                textAlign: "center",
                marginTop: 10,
              }}
            >
              ♻ SKIPPING RECOMPUTATION → 3.2× FASTER GENERATION
            </div>
          ) : null}
        </Card>
      </Center>
    </SceneShell>
  );
};

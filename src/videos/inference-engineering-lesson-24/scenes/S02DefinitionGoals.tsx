import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, INF24_DISPLAY, INF24_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  Center,
  Chip,
  EngineFrame,
  Label,
  SceneShell,
  Title,
  springAt,
  useProgress,
} from "../ui";

const PILLARS = [
  { icon: "⚡", title: "FAST", sub: "Low Latency", color: C.cyan, at: 185 },
  { icon: "💎", title: "LOW COST", sub: "Efficient GPU", color: C.amber, at: 230 },
  { icon: "🛡️", title: "RELIABLE", sub: "99.99% Uptime", color: C.green, at: 275 },
];

export const S02DefinitionGoals: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(2);

  // Beat timings:
  // 0-185: GenAI Model inside Production Environment rack
  // 185-355: Fast, Low Cost, Reliable badges lock in
  // 355-466: 3 Goals dashboard (Latency ↓, Throughput ↑, Infra Cost ↓)

  const latencyProgress = useProgress(356, 415);
  const throughputProgress = useProgress(390, 445);
  const costProgress = useProgress(420, 462);

  const latencyMs = Math.round(interpolate(latencyProgress, [0, 1], [850, 85]));
  const throughputTok = Math.round(
    interpolate(throughputProgress, [0, 1], [120, 4800])
  );
  const costSavePct = Math.round(interpolate(costProgress, [0, 1], [0, 68]));

  const pulseScale = 1 + 0.03 * Math.sin(frame / 10);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={186} enabled={sfx} />
      <Sfx name="pop" at={231} enabled={sfx} />
      <Sfx name="pop" at={276} enabled={sfx} />
      <Sfx name="click" at={356} enabled={sfx} />
      <Sfx name="click" at={392} enabled={sfx} />
      <Sfx name="chime" at={428} enabled={sfx} />

      <Center gap={20}>
        <Label color={C.cyan} delay={0}>
          WHAT IS IT?
        </Label>
        <Title size={62} delay={8}>
          Production <span style={{ color: C.cyan }}>AI Practice</span>
        </Title>

        {/* Production Environment Blueprint */}
        <EngineFrame
          color={C.cyan}
          label="PRODUCTION ENVIRONMENT"
          rightLabel="LIVE SERVING"
          rightColor={C.green}
          delay={16}
        >
          {/* Central GenAI Model Core */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 22px",
              borderRadius: 18,
              background:
                "linear-gradient(90deg, rgba(167,139,250,0.16), rgba(34,211,238,0.14))",
              border: `2px solid ${C.violet}`,
              marginBottom: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  background: `linear-gradient(135deg, ${C.violet}, ${C.cyan})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                  transform: `scale(${pulseScale})`,
                }}
              >
                🤖
              </div>
              <div>
                <div
                  style={{
                    fontFamily: INF24_DISPLAY,
                    fontWeight: 800,
                    fontSize: 30,
                    color: C.text,
                  }}
                >
                  Generative AI Model
                </div>
                <div
                  style={{
                    fontFamily: INF24_MONO,
                    fontSize: 18,
                    color: C.violet,
                  }}
                >
                  LLM • WEIGHTS LOADED IN VRAM
                </div>
              </div>
            </div>
            <Chip color={C.green} mono delay={36} size={18}>
              ACTIVE
            </Chip>
          </div>

          {/* 3 Quality Pillars (Fast, Low Cost, Reliable) */}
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
                  key={p.title}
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
                  <div style={{ fontSize: 34 }}>{p.icon}</div>
                  <div
                    style={{
                      fontFamily: INF24_DISPLAY,
                      fontWeight: 800,
                      fontSize: 25,
                      color: p.color,
                      marginTop: 6,
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{
                      fontFamily: INF24_MONO,
                      fontSize: 16,
                      color: C.muted,
                      marginTop: 4,
                    }}
                  >
                    {p.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </EngineFrame>

        {/* 3 Core Engineering Goals (356..466f) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 14,
            width: 860,
          }}
        >
          <Card
            delay={354}
            color={C.cyan}
            tilt={4}
            style={{ padding: "18px 16px", textAlign: "center" }}
          >
            <div
              style={{
                fontFamily: INF24_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: C.cyan,
              }}
            >
              LATENCY ↓
            </div>
            <div
              style={{
                fontFamily: INF24_DISPLAY,
                fontWeight: 800,
                fontSize: 42,
                color: C.text,
                marginTop: 6,
              }}
            >
              {latencyMs}ms
            </div>
            <div
              style={{
                height: 8,
                borderRadius: 999,
                background: "rgba(255,255,255,0.1)",
                marginTop: 10,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${100 - latencyProgress * 78}%`,
                  height: "100%",
                  background: C.cyan,
                }}
              />
            </div>
          </Card>

          <Card
            delay={388}
            color={C.green}
            tilt={4}
            style={{ padding: "18px 16px", textAlign: "center" }}
          >
            <div
              style={{
                fontFamily: INF24_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: C.green,
              }}
            >
              THROUGHPUT ↑
            </div>
            <div
              style={{
                fontFamily: INF24_DISPLAY,
                fontWeight: 800,
                fontSize: 38,
                color: C.text,
                marginTop: 8,
              }}
            >
              {throughputTok.toLocaleString()}
            </div>
            <div
              style={{
                fontFamily: INF24_MONO,
                fontSize: 15,
                color: C.muted,
                marginTop: 6,
              }}
            >
              TOKENS / SEC
            </div>
          </Card>

          <Card
            delay={420}
            color={C.amber}
            tilt={4}
            style={{ padding: "18px 16px", textAlign: "center" }}
          >
            <div
              style={{
                fontFamily: INF24_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: C.amber,
              }}
            >
              INFRA COST ↓
            </div>
            <div
              style={{
                fontFamily: INF24_DISPLAY,
                fontWeight: 800,
                fontSize: 42,
                color: C.amber,
                marginTop: 6,
              }}
            >
              -{costSavePct}%
            </div>
            <div
              style={{
                fontFamily: INF24_MONO,
                fontSize: 15,
                color: C.muted,
                marginTop: 6,
              }}
            >
              GPU COST CONTROLLED
            </div>
          </Card>
        </div>
      </Center>
    </SceneShell>
  );
};

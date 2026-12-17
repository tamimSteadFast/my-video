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
  useProgress,
} from "../ui";

const TECH_STACK = [
  { name: "vLLM", role: "PagedAttention Serving", icon: "🚀", color: C.cyan, at: 222 },
  { name: "SGLang", role: "Fast Structured Runtime", icon: "⚡", color: C.amber, at: 262 },
  { name: "Docker", role: "GPU Containers", icon: "🐳", color: C.blue, at: 302 },
  { name: "Kubernetes", role: "Pod Autoscaling", icon: "☸️", color: C.violet, at: 342 },
];

export const S06ServingKubernetes: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(6);

  // Beat timings:
  // 0-221: Handling thousands of requests with Model Serving + Kubernetes Autoscaling
  // 221-424: vLLM, SGLang, Docker, Kubernetes infrastructure stack

  const trafficLoad = Math.round(
    interpolate(frame, [20, 145], [800, 12500], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const activePods = Math.min(
    6,
    Math.max(
      1,
      Math.floor(
        interpolate(frame, [60, 185], [1, 6.4], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      )
    )
  );
  const scaleProgress = useProgress(55, 190);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={70} enabled={sfx} />
      <Sfx name="pop" at={135} enabled={sfx} />
      <Sfx name="click" at={222} enabled={sfx} />
      <Sfx name="click" at={262} enabled={sfx} />
      <Sfx name="click" at={302} enabled={sfx} />
      <Sfx name="chime" at={344} enabled={sfx} />

      <Center gap={18}>
        <Label color={C.violet} delay={0}>
          PRODUCTION INFRASTRUCTURE
        </Label>
        <Title size={58} delay={6}>
          Model Serving & <span style={{ color: C.violet }}>Autoscaling</span>
        </Title>

        {/* Live Traffic -> Model Serving -> K8s Pods Diagram */}
        <EngineFrame
          color={C.violet}
          label="KUBERNETES GPU CLUSTER"
          rightLabel={`${activePods} / 6 PODS ACTIVE`}
          rightColor={C.green}
          delay={16}
        >
          {/* Traffic Spike Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 18px",
              borderRadius: 16,
              background: "rgba(34,211,238,0.12)",
              border: `1.5px solid ${C.cyan}66`,
              marginBottom: 14,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 16,
                  color: C.cyan,
                  fontWeight: 700,
                }}
              >
                INCOMING PRODUCTION TRAFFIC
              </div>
              <div
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 28,
                  color: C.text,
                }}
              >
                {trafficLoad.toLocaleString()} Requests / min
              </div>
            </div>
            <Chip color={C.green} mono size={17}>
              HPA SCALING ↑
            </Chip>
          </div>

          {/* 6 Dynamic GPU Pods */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 12,
              marginBottom: 12,
            }}
          >
            {[1, 2, 3, 4, 5, 6].map((pod) => {
              const online = pod <= activePods;
              const podSp = online
                ? springAt(frame, fps, 30 + (pod - 1) * 26)
                : 0.25;
              return (
                <div
                  key={pod}
                  style={{
                    opacity: online ? podSp : 0.28,
                    transform: `scale(${online ? 0.85 + 0.15 * podSp : 0.96})`,
                    padding: "12px 14px",
                    borderRadius: 14,
                    background: online
                      ? "rgba(52,211,153,0.15)"
                      : "rgba(255,255,255,0.04)",
                    border: `1.5px solid ${online ? C.green : C.border}`,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: INF24_MONO,
                      fontWeight: 700,
                      fontSize: 18,
                      color: online ? C.green : C.muted,
                    }}
                  >
                    GPU POD #{pod}
                  </div>
                  <div
                    style={{
                      fontFamily: INF24_MONO,
                      fontSize: 14,
                      color: online ? C.text : C.muted,
                      marginTop: 4,
                    }}
                  >
                    {online ? "SERVING ●" : "STANDBY"}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cluster Capacity Bar */}
          <div
            style={{
              height: 10,
              borderRadius: 999,
              background: "rgba(255,255,255,0.09)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${18 + scaleProgress * 82}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${C.cyan}, ${C.violet}, ${C.green})`,
              }}
            />
          </div>
        </EngineFrame>

        {/* 2x2 Essential Serving & Infra Stack (221..424f) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
            width: 860,
          }}
        >
          {TECH_STACK.map((tech) => {
            const sp = springAt(frame, fps, tech.at);
            const isLit = frame >= tech.at;
            return (
              <div
                key={tech.name}
                style={{
                  opacity: isLit ? sp : 0.35,
                  transform: `translateY(${isLit ? (1 - sp) * 20 : 10}px) scale(${isLit ? 0.9 + 0.1 * sp : 0.96})`,
                  padding: "16px 20px",
                  borderRadius: 20,
                  background: isLit ? `${tech.color}18` : C.card,
                  border: `2px solid ${isLit ? tech.color : C.border}`,
                  boxShadow: isLit
                    ? `0 0 30px ${tech.color}32`
                    : "0 10px 24px rgba(0,0,0,0.4)",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 36 }}>{tech.icon}</span>
                <div>
                  <div
                    style={{
                      fontFamily: INF24_DISPLAY,
                      fontWeight: 800,
                      fontSize: 30,
                      color: isLit ? tech.color : C.text,
                    }}
                  >
                    {tech.name}
                  </div>
                  <div
                    style={{
                      fontFamily: INF24_MONO,
                      fontSize: 16,
                      color: C.muted,
                    }}
                  >
                    {tech.role}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Center>
    </SceneShell>
  );
};

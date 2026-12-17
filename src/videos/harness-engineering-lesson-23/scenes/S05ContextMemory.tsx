import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, HarnessFrame, Label, SceneShell, Title, useProgress } from "../ui";

const MEMORY_LAYERS = [
  {
    title: "Past Work & Checkpoints",
    desc: "Completed files, git commits & summaries",
    tag: "LONG-TERM",
    color: C.violet,
    icon: "🗂️",
    delay: 95,
  },
  {
    title: "Important Decisions",
    desc: "JWT Auth • Postgres Schema • API Spec",
    tag: "PINNED",
    color: C.amber,
    icon: "📌",
    delay: 155,
  },
  {
    title: "Current Task Context",
    desc: "Active goal, open files & next action",
    tag: "ACTIVE",
    color: C.cyan,
    icon: "⚡",
    delay: 215,
  },
];

const TIMELINE_STEPS = ["STEP 1", "STEP 12", "STEP 28", "STEP 48"];

export const S05ContextMemory: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(5);
  const progress = useProgress(265, 415);
  const activeStep = Math.min(3, Math.floor(progress * 4));
  const stepNum = Math.round(interpolate(progress, [0, 1], [1, 48]));

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={95} enabled={sfx} />
      <Sfx name="pop" at={155} enabled={sfx} />
      <Sfx name="pop" at={215} enabled={sfx} />
      <Sfx name="chime" at={315} enabled={sfx} />

      <Center gap={22}>
        <Label color={C.violet} delay={0}>COMPONENT 03</Label>
        <Title size={66} color={C.text} delay={8}>
          Context & <span style={{ color: C.violet }}>Memory</span>
        </Title>

        {/* 3-Tier Memory Architecture */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 860 }}>
          {MEMORY_LAYERS.map((layer) => (
            <Card
              key={layer.title}
              delay={layer.delay}
              color={layer.color}
              style={{
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span style={{ fontSize: 40 }}>{layer.icon}</span>
                <div>
                  <div style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 30, color: layer.color }}>
                    {layer.title}
                  </div>
                  <div style={{ fontFamily: HE_MONO, fontSize: 19, color: C.muted, marginTop: 4 }}>
                    {layer.desc}
                  </div>
                </div>
              </div>
              <span
                style={{
                  fontFamily: HE_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  color: layer.color,
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: `${layer.color}20`,
                  border: `1.5px solid ${layer.color}`,
                }}
              >
                {layer.tag}
              </span>
            </Card>
          ))}
        </div>

        {/* Long-Running Agent Timeline */}
        <HarnessFrame
          color={C.green}
          label="LONG-RUNNING AGENT STATE"
          rightLabel={`STEP ${stepNum} • PRESERVED ✓`}
          rightColor={C.green}
          delay={255}
        >
          <div style={{ position: "relative", paddingTop: 12, paddingBottom: 8 }}>
            {/* Track */}
            <div
              style={{
                height: 10,
                borderRadius: 999,
                background: "rgba(255,255,255,0.1)",
                overflow: "hidden",
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  width: `${progress * 100}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${C.violet}, ${C.cyan}, ${C.green})`,
                  boxShadow: `0 0 18px ${C.cyan}`,
                }}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between" }}>
              {TIMELINE_STEPS.map((st, idx) => {
                const reached = idx <= activeStep && frame > 270;
                return (
                  <div
                    key={st}
                    style={{
                      fontFamily: HE_MONO,
                      fontWeight: 700,
                      fontSize: 20,
                      color: reached ? C.green : C.muted,
                      padding: "6px 14px",
                      borderRadius: 12,
                      background: reached ? "rgba(52,211,153,0.16)" : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${reached ? C.green : C.border}`,
                    }}
                  >
                    {reached ? "✓ " : ""}
                    {st}
                  </div>
                );
              })}
            </div>
          </div>
        </HarnessFrame>
      </Center>
    </SceneShell>
  );
};

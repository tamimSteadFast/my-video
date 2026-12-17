import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FT_DISPLAY, FT_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Center, ForgeFrame, Label, SceneShell, Title, useSpring } from "../ui";

const STEPS = [
  { num: "01", title: "Select Pre-trained Model", color: C.cyan, at: 20 },
  { num: "02", title: "Build Task-specific Dataset", color: C.violet, at: 60 },
  { num: "03", title: "Data Preparation & Formatting", color: C.cyan, at: 100 },
  { num: "04", title: "Model Training", color: C.amber, at: 140 },
  { num: "05", title: "Evaluation & Validation", color: C.green, at: 185 },
];

const WEIGHTS = ["0.42", "-0.18", "0.91", "0.07", "0.64", "-0.33", "0.85", "0.19"];

const WorkflowStepRow: React.FC<{ num: string; title: string; color: string; at: number; frame: number }> = ({
  num,
  title,
  color,
  at,
  frame,
}) => {
  const s = useSpring(at);
  const active = frame >= at;
  return (
    <div
      style={{
        opacity: s,
        transform: `translateX(${(1 - s) * -40}px)`,
        padding: "14px 20px",
        borderRadius: 18,
        background: active ? "rgba(16, 24, 52, 0.9)" : "rgba(255,255,255,0.04)",
        border: `1.5px solid ${color}66`,
        borderLeft: `6px solid ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontFamily: FT_MONO, fontWeight: 800, fontSize: 22, color }}>{num}</span>
        <span style={{ fontFamily: FT_DISPLAY, fontWeight: 700, fontSize: 27, color: C.text }}>{title}</span>
      </div>
      <span style={{ fontFamily: FT_MONO, fontSize: 18, color }}>●</span>
    </div>
  );
};

export const S04Workflow: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(4);
  const matrixSpring = useSpring(235);
  const updating = frame >= 245;

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={20} enabled={sfx} />
      <Sfx name="pop" at={60} enabled={sfx} />
      <Sfx name="pop" at={100} enabled={sfx} />
      <Sfx name="click" at={140} enabled={sfx} />
      <Sfx name="chime" at={185} enabled={sfx} />
      <Sfx name="riser" at={235} enabled={sfx} />

      <Center gap={18}>
        <Label color={C.cyan} delay={4}>STANDARD PIPELINE</Label>
        <Title size={54} delay={8}>
          Fine-Tuning <span style={{ color: C.amber }}>Workflow</span>
        </Title>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 860 }}>
          {STEPS.map((st) => (
            <WorkflowStepRow key={st.num} num={st.num} title={st.title} color={st.color} at={st.at} frame={frame} />
          ))}
        </div>

        {/* Trainable Parameters Update Matrix */}
        <ForgeFrame
          color={C.amber}
          label="TRAINABLE PARAMETERS (W + ΔW)"
          rightLabel={updating ? "UPDATING..." : "STANDBY"}
          delay={235}
          style={{ width: 860, opacity: matrixSpring }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {WEIGHTS.map((w, idx) => {
              const delta = updating ? Math.sin(frame / 5 + idx) * 0.12 : 0;
              const val = (parseFloat(w) + delta).toFixed(2);
              const highlight = updating && (Math.floor(frame / 6) + idx) % 3 === 0;
              return (
                <div
                  key={idx}
                  style={{
                    padding: "10px 8px",
                    borderRadius: 12,
                    textAlign: "center",
                    fontFamily: FT_MONO,
                    fontWeight: 700,
                    fontSize: 22,
                    background: highlight ? `${C.amber}28` : "rgba(255,255,255,0.05)",
                    border: `1.5px solid ${highlight ? C.amber : C.border}`,
                    color: highlight ? C.amber : C.cyan,
                  }}
                >
                  {val}
                </div>
              );
            })}
          </div>
        </ForgeFrame>
      </Center>
    </SceneShell>
  );
};

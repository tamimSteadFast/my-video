import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FT_DISPLAY, FT_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ForgeFrame, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

const SLIDERS = [
  { name: "DOMAIN TONE", pct: 0.92, color: C.amber },
  { name: "TASK FORMAT", pct: 0.88, color: C.cyan },
  { name: "ACCURACY", pct: 0.95, color: C.green },
];

export const S02Definition: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(2);
  const adaptProgress = useProgress(220, 320);

  const pulse = 0.7 + 0.3 * Math.sin(frame / 10);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={24} enabled={sfx} />
      <Sfx name="pop" at={85} enabled={sfx} />
      <Sfx name="click" at={165} enabled={sfx} />
      <Sfx name="chime" at={260} enabled={sfx} />

      <Center gap={22}>
        <Label color={C.cyan} delay={4}>CORE DEFINITION</Label>
        <Title size={58} delay={10}>
          What is <span style={{ color: C.amber }}>Fine-Tuning</span>?
        </Title>

        {/* Visual Equation: Pre-trained LLM + Task Dataset */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, width: 860 }}>
          <Card delay={24} color={C.cyan} style={{ flex: 1, textAlign: "center", padding: "20px 16px" }}>
            <div style={{ fontFamily: FT_MONO, fontSize: 20, color: C.cyan, marginBottom: 8 }}>BASE MODEL</div>
            <div style={{ fontFamily: FT_DISPLAY, fontWeight: 800, fontSize: 32 }}>Pre-trained LLM</div>
            <div style={{ fontFamily: FT_MONO, fontSize: 18, color: C.muted, marginTop: 6 }}>General Knowledge</div>
          </Card>

          <div
            style={{
              fontFamily: FT_MONO,
              fontWeight: 800,
              fontSize: 44,
              color: C.amber,
              opacity: useSpring(65),
            }}
          >
            +
          </div>

          <Card delay={85} color={C.violet} style={{ flex: 1, textAlign: "center", padding: "20px 16px" }}>
            <div style={{ fontFamily: FT_MONO, fontSize: 20, color: C.violet, marginBottom: 8 }}>SMALL DATA</div>
            <div style={{ fontFamily: FT_DISPLAY, fontWeight: 800, fontSize: 32 }}>Task Dataset</div>
            <div style={{ fontFamily: FT_MONO, fontSize: 18, color: C.muted, marginTop: 6 }}>Domain-Specific</div>
          </Card>
        </div>

        <div
          style={{
            fontFamily: FT_MONO,
            fontSize: 34,
            color: C.amber,
            opacity: useSpring(155) * pulse,
          }}
        >
          ▼ FURTHER TRAINING ▼
        </div>

        <ForgeFrame
          color={C.green}
          label="ADAPTED MODEL OUTPUT"
          rightLabel={adaptProgress > 0.8 ? "ADAPTED ✓" : "TUNING..."}
          delay={175}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {SLIDERS.map((sl) => {
              const w = interpolate(adaptProgress, [0, 1], [0.25, sl.pct], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div key={sl.name} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: FT_MONO, fontSize: 20, fontWeight: 700, color: sl.color }}>
                      {sl.name}
                    </span>
                    <span style={{ fontFamily: FT_MONO, fontSize: 20, color: C.text }}>
                      {Math.round(w * 100)}%
                    </span>
                  </div>
                  <div style={{ height: 12, borderRadius: 999, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${w * 100}%`,
                        height: "100%",
                        background: sl.color,
                        boxShadow: `0 0 12px ${sl.color}`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </ForgeFrame>

        <Chip color={C.green} delay={265} mono>
          ADAPTED FOR SPECIFIC DOMAIN
        </Chip>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FT_DISPLAY, FT_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ForgeFrame, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

export const S05Techniques: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(5);
  const fullBar = interpolate(useProgress(40, 120), [0, 1], [0, 100]);
  const loraBar = interpolate(useProgress(255, 340), [0, 1], [0, 18]);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={35} enabled={sfx} />
      <Sfx name="pop" at={145} enabled={sfx} />
      <Sfx name="click" at={255} enabled={sfx} />
      <Sfx name="chime" at={345} enabled={sfx} />

      <Center gap={20}>
        <Label color={C.amber} delay={4}>FINE-TUNING TECHNIQUES</Label>
        <Title size={52} delay={8}>
          Full FT vs <span style={{ color: C.green }}>LoRA / QLoRA</span>
        </Title>

        {/* Full Fine-Tuning */}
        <Card delay={35} color={C.red} style={{ width: 860, padding: "20px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div>
              <div style={{ fontFamily: FT_MONO, fontSize: 19, color: C.red }}>100% WEIGHTS UPDATED</div>
              <div style={{ fontFamily: FT_DISPLAY, fontWeight: 800, fontSize: 30 }}>Full Fine-Tuning</div>
            </div>
            <Chip color={C.red} mono size={20}>HIGH GPU COST</Chip>
          </div>
          <div style={{ height: 14, borderRadius: 999, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
            <div style={{ width: `${fullBar}%`, height: "100%", background: C.red, boxShadow: `0 0 12px ${C.red}` }} />
          </div>
        </Card>

        {/* PEFT / LoRA / QLoRA */}
        <ForgeFrame
          color={C.green}
          label="PARAMETER-EFFICIENT (PEFT)"
          rightLabel={frame >= 255 ? "LOW RESOURCE ✓" : "ADAPTERS"}
          delay={145}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div
                style={{
                  opacity: useSpring(165),
                  padding: "16px 18px",
                  borderRadius: 18,
                  background: "rgba(52, 211, 153, 0.12)",
                  border: `1.5px solid ${C.green}`,
                }}
              >
                <div style={{ fontFamily: FT_MONO, fontWeight: 800, fontSize: 28, color: C.green }}>LoRA</div>
                <div style={{ fontFamily: FT_DISPLAY, fontSize: 21, color: C.text, marginTop: 4 }}>
                  Low-Rank Adapters
                </div>
              </div>

              <div
                style={{
                  opacity: useSpring(200),
                  padding: "16px 18px",
                  borderRadius: 18,
                  background: "rgba(34, 211, 238, 0.12)",
                  border: `1.5px solid ${C.cyan}`,
                }}
              >
                <div style={{ fontFamily: FT_MONO, fontWeight: 800, fontSize: 28, color: C.cyan }}>QLoRA</div>
                <div style={{ fontFamily: FT_DISPLAY, fontSize: 21, color: C.text, marginTop: 4 }}>
                  4-Bit Quantized LoRA
                </div>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontFamily: FT_MONO, fontSize: 20, color: C.green, fontWeight: 700 }}>
                  MEMORY & COMPUTE NEEDED
                </span>
                <span style={{ fontFamily: FT_MONO, fontSize: 20, color: C.text }}>~{Math.round(loraBar)}%</span>
              </div>
              <div style={{ height: 14, borderRadius: 999, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${loraBar}%`,
                    height: "100%",
                    background: C.green,
                    boxShadow: `0 0 12px ${C.green}`,
                  }}
                />
              </div>
            </div>
          </div>
        </ForgeFrame>

        <Chip color={C.green} delay={300} mono>
          FAST ADAPTATION • LOW VRAM
        </Chip>
      </Center>
    </SceneShell>
  );
};

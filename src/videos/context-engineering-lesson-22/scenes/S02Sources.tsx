import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CE_BANGLA, CE_DISPLAY, CE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SNAPPY, SceneShell, Title } from "../ui";

const SOURCES = [
  {
    id: "instructions",
    num: "01",
    name: "Instructions",
    bangla: "AI-কে বলে কীভাবে কাজ করতে হবে",
    tag: 'role: "system", rules: [...]',
    color: C.amber,
    delay: 110,
    activeFrom: 185,
    activeTo: 300,
  },
  {
    id: "knowledge",
    num: "02",
    name: "Knowledge",
    bangla: "প্রয়োজনীয় তথ্য ও ডকুমেন্টস দেয়",
    tag: "Docs • Database • Policies",
    color: C.cyan,
    delay: 145,
    activeFrom: 300,
    activeTo: 405,
  },
  {
    id: "history",
    num: "03",
    name: "History",
    bangla: "আগের Conversation মনে রাখতে সাহায্য করে",
    tag: "Turn 1 → Turn 2 → Turn N",
    color: C.violet,
    delay: 180,
    activeFrom: 405,
    activeTo: 546,
  },
] as const;

export const S02Sources: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(2); // 546f

  const busProgress = interpolate(frame, [200, 480], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const packetT = (frame % 48) / 48;

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={112} enabled={sfx} />
      <Sfx name="pop" at={148} enabled={sfx} />
      <Sfx name="pop" at={182} enabled={sfx} />
      <Sfx name="click" at={302} enabled={sfx} />
      <Sfx name="click" at={407} enabled={sfx} />

      <Center gap={18}>
        <Chip color={C.cyan} mono>
          STAGE 01 • PIPELINE START
        </Chip>

        <Title size={56} delay={6}>
          Context Sources
        </Title>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 850 }}>
          {SOURCES.map((src) => {
            const isHighlighted = frame >= src.activeFrom && frame < src.activeTo;
            const s = spring({ frame: frame - src.delay, fps, config: SNAPPY });
            return (
              <Card
                key={src.id}
                delay={src.delay}
                color={src.color}
                style={{
                  padding: "20px 24px",
                  borderColor: isHighlighted ? src.color : C.border,
                  boxShadow: isHighlighted
                    ? `0 0 42px ${src.color}4D, inset 0 0 24px ${src.color}18`
                    : `0 20px 44px -14px rgba(0,0,0,0.6)`,
                  transform: `scale(${isHighlighted ? 1.025 : 0.98 + 0.02 * s})`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        width: 58,
                        height: 58,
                        borderRadius: 16,
                        background: `${src.color}22`,
                        border: `2px solid ${src.color}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: CE_MONO,
                        fontWeight: 700,
                        fontSize: 24,
                        color: src.color,
                      }}
                    >
                      {src.num}
                    </div>
                    <div>
                      <div style={{ fontFamily: CE_DISPLAY, fontWeight: 800, fontSize: 32, color: C.text }}>
                        {src.name}
                      </div>
                      <div style={{ fontFamily: CE_BANGLA, fontWeight: 600, fontSize: 23, color: C.muted, marginTop: 2 }}>
                        {src.bangla}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      padding: "8px 14px",
                      borderRadius: 12,
                      background: "rgba(6, 9, 22, 0.7)",
                      border: `1px solid ${src.color}55`,
                      fontFamily: CE_MONO,
                      fontSize: 18,
                      color: src.color,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {src.tag}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Animated Convergence Bus */}
        <ConsoleFrame
          color={C.green}
          label="PIPELINE INPUT BUS"
          rightLabel={`${Math.round(busProgress * 100)}% STREAMING`}
          delay={210}
          style={{ width: 850, padding: "16px 24px" }}
        >
          <div style={{ position: "relative", height: 42, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ flex: 1, height: 8, borderRadius: 99, background: "rgba(255,255,255,0.1)", overflow: "hidden", position: "relative" }}>
              <div
                style={{
                  width: `${busProgress * 100}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${C.amber}, ${C.cyan}, ${C.violet})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: -2,
                  left: `${packetT * 92}%`,
                  width: 44,
                  height: 12,
                  borderRadius: 99,
                  background: "#FFFFFF",
                  boxShadow: `0 0 18px ${C.cyan}`,
                  opacity: busProgress > 0.05 ? 0.9 : 0,
                }}
              />
            </div>
            <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 20, color: C.green }}>
              3 SOURCES →
            </span>
          </div>
        </ConsoleFrame>
      </Center>
    </SceneShell>
  );
};

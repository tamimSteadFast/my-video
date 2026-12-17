import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CE_BANGLA, CE_DISPLAY, CE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Center, Chip, ConsoleFrame, SNAPPY, SceneShell, Title } from "../ui";

const BLOCKS = [
  {
    key: "<system_instructions>",
    title: "System Instructions",
    desc: "AI Role, Tone & Guidelines",
    color: C.amber,
    delay: 140,
  },
  {
    key: "<user_question>",
    title: "User Question",
    desc: "Current Query & Intent",
    color: C.cyan,
    delay: 200,
  },
  {
    key: "<relevant_documents>",
    title: "Relevant Documents",
    desc: "Retrieved Knowledge Chunks",
    color: C.green,
    delay: 260,
  },
  {
    key: "<conversation_history>",
    title: "Previous Conversation",
    desc: "Prior Turns & Memory",
    color: C.violet,
    delay: 320,
  },
] as const;

export const S03Builder: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(3); // 450f

  const assembled = interpolate(frame, [130, 380], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={142} enabled={sfx} />
      <Sfx name="pop" at={202} enabled={sfx} />
      <Sfx name="pop" at={262} enabled={sfx} />
      <Sfx name="pop" at={322} enabled={sfx} />
      <Sfx name="chime" at={385} enabled={sfx} />

      <Center gap={18}>
        <Chip color={C.amber} mono>
          STAGE 02 • ASSEMBLY ENGINE
        </Chip>

        <Title size={56} delay={6}>
          Context Builder
        </Title>

        <div style={{ fontFamily: CE_BANGLA, fontWeight: 600, fontSize: 25, color: C.muted, textAlign: "center" }}>
          বিভিন্ন Source থেকে তথ্য নিয়ে Structured Context তৈরি
        </div>

        <ConsoleFrame
          color={C.amber}
          label="STRUCTURED CONTEXT PAYLOAD"
          rightLabel={assembled > 0.95 ? "ALIGNED ✓" : "BUILDING..."}
          delay={25}
          style={{ width: 850 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {BLOCKS.map((b, idx) => {
              const s = spring({ frame: frame - b.delay, fps, config: SNAPPY });
              return (
                <div
                  key={b.key}
                  style={{
                    opacity: s,
                    transform: `translateX(${(1 - s) * (idx % 2 === 0 ? -42 : 42)}px) scale(${0.92 + 0.08 * s})`,
                    background: `${b.color}14`,
                    border: `1.5px solid ${b.color}`,
                    borderLeft: `6px solid ${b.color}`,
                    borderRadius: 16,
                    padding: "14px 20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 20, color: b.color }}>
                      {b.key}
                    </div>
                    <div style={{ fontFamily: CE_DISPLAY, fontWeight: 700, fontSize: 27, color: C.text, marginTop: 2 }}>
                      {b.title}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: CE_MONO,
                      fontSize: 18,
                      color: C.muted,
                      background: "rgba(6, 9, 22, 0.72)",
                      padding: "8px 14px",
                      borderRadius: 10,
                      border: `1px solid ${b.color}44`,
                    }}
                  >
                    {b.desc}
                  </div>
                </div>
              );
            })}

            {/* Assembly Progress */}
            <div style={{ marginTop: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: CE_MONO, fontSize: 18, color: C.muted }}>PAYLOAD STRUCTURE</span>
                <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 18, color: C.green }}>
                  {Math.round(assembled * 100)}%
                </span>
              </div>
              <div style={{ height: 8, borderRadius: 99, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${assembled * 100}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${C.amber}, ${C.cyan}, ${C.green})`,
                    boxShadow: `0 0 14px ${C.green}`,
                  }}
                />
              </div>
            </div>
          </div>
        </ConsoleFrame>
      </Center>
    </SceneShell>
  );
};

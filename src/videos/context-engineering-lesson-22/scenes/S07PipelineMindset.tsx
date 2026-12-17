import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CE_BANGLA, CE_DISPLAY, CE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SNAPPY, SceneShell, Title, useSpring } from "../ui";

const STAGES = [
  { num: "01", title: "Context Sources", bn: "সঠিক Information সংগ্রহ", color: C.cyan, delay: 155 },
  { num: "02", title: "Context Builder", bn: "Structured Context তৈরি", color: C.amber, delay: 205 },
  { num: "03", title: "Context Selection", bn: "Relevant Data নির্বাচন", color: C.green, delay: 255 },
  { num: "04", title: "LLM Execution", bn: "Knowledge-Grounded উত্তর", color: C.violet, delay: 300 },
  { num: "05", title: "Quality Evaluation", bn: "Output Evaluate ও যাচাই", color: C.green, delay: 345 },
] as const;

export const S07PipelineMindset: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(7); // 534f

  const mythSpring = useSpring(30);
  const badgeSpring = useSpring(405, { damping: 12, stiffness: 120, mass: 1 });
  const pulse = 0.7 + 0.3 * Math.sin(frame / 10);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={35} enabled={sfx} />
      <Sfx name="pop" at={158} enabled={sfx} />
      <Sfx name="pop" at={208} enabled={sfx} />
      <Sfx name="pop" at={258} enabled={sfx} />
      <Sfx name="pop" at={303} enabled={sfx} />
      <Sfx name="pop" at={348} enabled={sfx} />
      <Sfx name="chime" at={408} enabled={sfx} />

      <Center gap={16}>
        <Chip color={C.amber} mono>
          AI ENGINEER MINDSET
        </Chip>

        <Title size={50} delay={6}>
          Context Engineering Pipeline
        </Title>

        {/* Not just API calls */}
        <div
          style={{
            opacity: mythSpring * (frame >= 145 ? 0.45 : 1),
            width: 850,
            padding: "12px 20px",
            borderRadius: 14,
            background: "rgba(251, 113, 133, 0.1)",
            border: `1.5px solid ${C.red}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: CE_MONO,
              fontSize: 20,
              color: C.red,
              textDecoration: frame >= 145 ? "line-through" : "none",
            }}
          >
            llm.generate(prompt)
          </span>
          <span style={{ fontFamily: CE_BANGLA, fontWeight: 600, fontSize: 22, color: C.muted }}>
            শুধু API Call করাই যথেষ্ট নয়
          </span>
        </div>

        {/* Complete 5-Stage Pipeline */}
        <ConsoleFrame
          color={C.cyan}
          label="END-TO-END ARCHITECTURE"
          rightLabel="5 STAGES"
          delay={135}
          style={{ width: 850 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            {STAGES.map((st) => {
              const s = spring({ frame: frame - st.delay, fps, config: SNAPPY });
              return (
                <div
                  key={st.num}
                  style={{
                    opacity: s,
                    transform: `translateX(${(1 - s) * -32}px)`,
                    padding: "12px 18px",
                    borderRadius: 14,
                    background: `${st.color}14`,
                    border: `1.5px solid ${st.color}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span
                      style={{
                        fontFamily: CE_MONO,
                        fontWeight: 700,
                        fontSize: 20,
                        color: st.color,
                        padding: "4px 10px",
                        borderRadius: 8,
                        background: `${st.color}22`,
                      }}
                    >
                      {st.num}
                    </span>
                    <span style={{ fontFamily: CE_DISPLAY, fontWeight: 700, fontSize: 25, color: C.text }}>
                      {st.title}
                    </span>
                  </div>
                  <span style={{ fontFamily: CE_BANGLA, fontWeight: 600, fontSize: 22, color: C.muted }}>
                    {st.bn}
                  </span>
                </div>
              );
            })}
          </div>
        </ConsoleFrame>

        {/* Final Goal Badge */}
        <Card
          delay={405}
          color={C.green}
          style={{
            width: 850,
            padding: "16px 24px",
            opacity: badgeSpring,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: `0 0 ${32 * pulse}px ${C.green}44`,
          }}
        >
          <div>
            <div style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 18, color: C.green, letterSpacing: 2 }}>
              ● OUTCOME
            </div>
            <div style={{ fontFamily: CE_DISPLAY, fontWeight: 800, fontSize: 30, color: C.text }}>
              Reliable AI Application
            </div>
          </div>
          <div
            style={{
              fontFamily: CE_MONO,
              fontWeight: 700,
              fontSize: 20,
              color: C.amber,
              padding: "10px 16px",
              borderRadius: 12,
              background: `${C.amber}1A`,
              border: `1.5px solid ${C.amber}`,
            }}
          >
            LESSON 22 ✓
          </div>
        </Card>
      </Center>
    </SceneShell>
  );
};

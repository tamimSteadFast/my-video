import React from "react";
import { C, PE_BANGLA, PE_DISPLAY, PE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SceneShell, Title, useSpring } from "../ui";

export const S08Outro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(8); // 420f (14s)

  const roleSpring = useSpring(85);
  const audienceSpring = useSpring(140);
  const taskSpring = useSpring(195);
  const nextSpring = useSpring(285, { damping: 14, stiffness: 120, mass: 1 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={86} enabled={sfx} />
      <Sfx name="pop" at={141} enabled={sfx} />
      <Sfx name="click" at={196} enabled={sfx} />
      <Sfx name="chime" at={288} enabled={sfx} />

      <Center gap={20}>
        <Chip color={C.amber} mono>
          TODAY&apos;S PRACTICAL TASK
        </Chip>

        <Title color={C.text} delay={8} size={46}>
          আজকের প্র্যাকটিক্যাল টাস্ক
        </Title>

        <ConsoleFrame
          color={C.amber}
          label="PROMPT CHALLENGE"
          rightLabel="PYTHON MENTOR"
          delay={20}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Card
              delay={85}
              color={C.cyan}
              tilt={0}
              style={{
                opacity: roleSpring,
                padding: "14px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 20, color: C.cyan }}>ROLE</span>
              <span style={{ fontFamily: PE_DISPLAY, fontWeight: 700, fontSize: 26, color: C.text }}>
                Senior Python Developer
              </span>
            </Card>

            <Card
              delay={140}
              color={C.violet}
              tilt={0}
              style={{
                opacity: audienceSpring,
                padding: "14px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 20, color: C.violet }}>AUDIENCE</span>
              <span style={{ fontFamily: PE_DISPLAY, fontWeight: 700, fontSize: 26, color: C.text }}>
                Beginner Learner
              </span>
            </Card>

            <Card
              delay={195}
              color={C.green}
              tilt={0}
              style={{
                opacity: taskSpring,
                padding: "14px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 20, color: C.green }}>TASK</span>
              <span style={{ fontFamily: PE_BANGLA, fontWeight: 700, fontSize: 25, color: C.text }}>
                সহজভাবে Python শেখানো
              </span>
            </Card>
          </div>
        </ConsoleFrame>

        {/* Next Video Teaser */}
        <div
          style={{
            opacity: nextSpring,
            transform: `translateY(${(1 - nextSpring) * 24}px) scale(${0.92 + 0.08 * nextSpring})`,
            width: 860,
            padding: "22px 26px",
            borderRadius: 24,
            background: "linear-gradient(135deg, rgba(251,191,36,0.18), rgba(34,211,238,0.16))",
            border: `2px solid ${C.amber}`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 19, color: C.amber, letterSpacing: 2 }}>
            COMING NEXT • LESSON 22
          </div>
          <div style={{ fontFamily: PE_BANGLA, fontWeight: 700, fontSize: 30, color: C.text, marginTop: 6 }}>
            আরও গভীরভাবে Prompt Engineering শিখব!
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FT_DISPLAY, FT_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ForgeFrame, Label, SceneShell, Title, useProgress, useSpring } from "../ui";

const QA_PAIRS = [
  { q: "Q: অর্ডার রিফান্ড কীভাবে পাব?", a: "A: ২৪ ঘণ্টার মধ্যে পোর্টালে রিকোয়েস্ট করুন।" },
  { q: "Q: ডেলিভারি চার্জ কত?", a: "A: ঢাকার ভেতরে ৬০ টাকা, বাইরে ১২০ টাকা।" },
];

const QaPairCard: React.FC<{ q: string; a: string; delay: number; isTuned: boolean }> = ({
  q,
  a,
  delay,
  isTuned,
}) => {
  const s = useSpring(delay);
  return (
    <div
      style={{
        opacity: s,
        transform: `translateX(${(1 - s) * 30}px)`,
        padding: "14px 18px",
        borderRadius: 16,
        background: "rgba(255,255,255,0.05)",
        border: `1px solid ${isTuned ? C.green : C.amber}55`,
      }}
    >
      <div style={{ fontFamily: FT_DISPLAY, fontSize: 24, fontWeight: 700, color: C.amber }}>{q}</div>
      <div style={{ fontFamily: FT_DISPLAY, fontSize: 23, color: C.text, marginTop: 6 }}>{a}</div>
    </div>
  );
};

export const S03Example: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(3);

  const isTuned = frame >= 310;
  const accuracy = interpolate(useProgress(310, 420), [0, 1], [62, 98]);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={25} enabled={sfx} />
      <Sfx name="click" at={165} enabled={sfx} />
      <Sfx name="pop" at={315} enabled={sfx} />
      <Sfx name="chime" at={410} enabled={sfx} />

      <Center gap={22}>
        <Label color={C.violet} delay={4}>REAL-WORLD EXAMPLE</Label>
        <Title size={54} delay={10}>
          Customer Support <span style={{ color: C.amber }}>Fine-Tuning</span>
        </Title>

        {/* Stage 1: Base LLM */}
        <Card delay={25} color={C.cyan} style={{ width: 860, padding: "18px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontFamily: FT_MONO, fontSize: 20, color: C.cyan }}>PRE-TRAINED LLM</div>
              <div style={{ fontFamily: FT_DISPLAY, fontSize: 28, fontWeight: 700, marginTop: 4 }}>
                General World Knowledge
              </div>
            </div>
            <Chip color={isTuned ? C.green : C.muted} mono size={22}>
              {isTuned ? `${Math.round(accuracy)}% FIT` : "62% GENERIC"}
            </Chip>
          </div>
        </Card>

        {/* Stage 2: Support Q&A Dataset */}
        <ForgeFrame
          color={isTuned ? C.green : C.amber}
          label="CUSTOMER SUPPORT Q&A DATASET"
          rightLabel={isTuned ? "TRAINING APPLIED" : "TARGET TASK"}
          delay={165}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {QA_PAIRS.map((item, idx) => (
              <QaPairCard key={item.q} q={item.q} a={item.a} delay={210 + idx * 45} isTuned={isTuned} />
            ))}
          </div>
        </ForgeFrame>

        {/* Stage 3: Result */}
        <Card
          delay={330}
          color={C.green}
          style={{
            width: 860,
            padding: "18px 24px",
            background: "rgba(52, 211, 153, 0.12)",
            border: `2px solid ${C.green}`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FT_MONO, fontWeight: 700, fontSize: 22, color: C.green }}>
              🤖 SUPPORT SPECIALIST BOT
            </span>
            <span style={{ fontFamily: FT_MONO, fontWeight: 700, fontSize: 22, color: C.amber }}>
              BRAND TONE ✓
            </span>
          </div>
        </Card>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, CE_BANGLA, CE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SceneShell, Title, useSpring } from "../ui";

const FULL_RESPONSE =
  "আমাদের Return Policy অনুযায়ী, পণ্য ডেলিভারির ৭ দিনের মধ্যে রিটার্ন করা যাবে।";

export const S05LlmGeneration: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(5); // 450f

  const inputSpring = useSpring(45);
  const coreSpring = useSpring(130, { damping: 14, stiffness: 110, mass: 1 });
  const streamProgress = interpolate(frame, [205, 345], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const charsShown = Math.floor(streamProgress * FULL_RESPONSE.length);
  const groundedSpring = useSpring(335);

  const ringRot = frame * 1.4;

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={48} enabled={sfx} />
      <Sfx name="riser" at={125} enabled={sfx} />
      <Sfx name="click" at={210} enabled={sfx} />
      <Sfx name="chime" at={338} enabled={sfx} />

      <Center gap={18}>
        <Chip color={C.violet} mono>
          STAGE 04 • MODEL INFERENCE
        </Chip>

        <Title size={54} delay={6}>
          LLM Response Generation
        </Title>

        {/* Three Converging Inputs */}
        <div
          style={{
            opacity: inputSpring,
            transform: `translateY(${(1 - inputSpring) * 20}px)`,
            display: "flex",
            gap: 12,
            width: 850,
            justifyContent: "center",
          }}
        >
          {[
            { label: "User Question", color: C.cyan },
            { label: "Instructions", color: C.amber },
            { label: "Selected Context", color: C.green },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                textAlign: "center",
                padding: "12px 14px",
                borderRadius: 14,
                background: `${item.color}18`,
                border: `1.5px solid ${item.color}`,
                fontFamily: CE_MONO,
                fontWeight: 700,
                fontSize: 19,
                color: item.color,
              }}
            >
              {item.label}
            </div>
          ))}
        </div>

        {/* Central Animated LLM Core */}
        <div
          style={{
            opacity: coreSpring,
            transform: `scale(${0.8 + 0.2 * coreSpring})`,
            position: "relative",
            width: 210,
            height: 210,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="210" height="210" viewBox="0 0 210 210" style={{ position: "absolute", inset: 0 }}>
            <circle
              cx="105"
              cy="105"
              r="94"
              fill="none"
              stroke={C.violet}
              strokeWidth="2.5"
              strokeDasharray="16 12"
              transform={`rotate(${ringRot} 105 105)`}
            />
            <circle
              cx="105"
              cy="105"
              r="74"
              fill="none"
              stroke={C.cyan}
              strokeWidth="2"
              strokeDasharray="10 10"
              transform={`rotate(${-ringRot * 1.4} 105 105)`}
            />
          </svg>
          <div
            style={{
              width: 118,
              height: 118,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${C.violet}55 0%, rgba(13,20,44,0.95) 75%)`,
              border: `2.5px solid ${C.violet}`,
              boxShadow: `0 0 42px ${C.violet}66`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 26, color: C.text }}>LLM</div>
            <div style={{ fontFamily: CE_MONO, fontSize: 15, color: C.cyan }}>ANALYZING</div>
          </div>
        </div>

        {/* Streaming Response Console */}
        <ConsoleFrame
          color={C.cyan}
          label="GENERATED RESPONSE"
          rightLabel={streamProgress >= 1 ? "COMPLETE ✓" : "STREAMING..."}
          delay={190}
          style={{ width: 850 }}
        >
          <div
            style={{
              fontFamily: CE_BANGLA,
              fontWeight: 600,
              fontSize: 28,
              lineHeight: 1.45,
              color: C.text,
              minHeight: 88,
            }}
          >
            {FULL_RESPONSE.slice(0, charsShown)}
            {streamProgress < 1 && frame % 16 < 8 ? (
              <span style={{ color: C.cyan }}>▍</span>
            ) : null}
          </div>

          <Card
            delay={335}
            color={C.green}
            style={{
              marginTop: 14,
              padding: "12px 18px",
              opacity: groundedSpring,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderRadius: 14,
            }}
          >
            <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 18, color: C.green }}>
              ✓ GROUNDED IN EXTERNAL KNOWLEDGE
            </span>
            <span style={{ fontFamily: CE_MONO, fontSize: 17, color: C.muted }}>
              [Return_Policy_v2.pdf]
            </span>
          </Card>
        </ConsoleFrame>
      </Center>
    </SceneShell>
  );
};

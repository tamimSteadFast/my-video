import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CE_BANGLA, CE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Center, Chip, ConsoleFrame, SNAPPY, SceneShell, Title, useSpring } from "../ui";

const METRICS = [
  { name: "Accuracy", score: 99, label: "99%", color: C.green, delay: 175 },
  { name: "Relevance", score: 97, label: "97%", color: C.cyan, delay: 205 },
  { name: "Groundedness", score: 100, label: "100%", color: C.amber, delay: 235 },
  { name: "Completeness", score: 95, label: "95%", color: C.violet, delay: 265 },
  { name: "Safety", score: 100, label: "PASS", color: C.green, delay: 295 },
] as const;

export const S06Evaluation: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(6); // 402f

  const warnSpring = useSpring(30);
  const evalActive = frame >= 135;
  const verifiedSpring = useSpring(335);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={34} enabled={sfx} />
      <Sfx name="pop" at={178} enabled={sfx} />
      <Sfx name="pop" at={208} enabled={sfx} />
      <Sfx name="pop" at={238} enabled={sfx} />
      <Sfx name="pop" at={268} enabled={sfx} />
      <Sfx name="pop" at={298} enabled={sfx} />
      <Sfx name="chime" at={338} enabled={sfx} />

      <Center gap={18}>
        <Chip color={evalActive ? C.green : C.red} mono>
          {evalActive ? "STAGE 05 • VERIFICATION GATE" : "⚠ UNVERIFIED OUTPUT RISK"}
        </Chip>

        <Title size={54} delay={6}>
          Quality Evaluation
        </Title>

        {/* Risk Warning Banner */}
        <div
          style={{
            opacity: warnSpring * (evalActive ? 0.5 : 1),
            width: 850,
            padding: "14px 20px",
            borderRadius: 16,
            background: "rgba(251, 113, 133, 0.12)",
            border: `1.5px solid ${C.red}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: CE_BANGLA, fontWeight: 600, fontSize: 23, color: C.text }}>
            AI Output সবসময় সঠিক হবে এমন নিশ্চয়তা নেই
          </span>
          <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 18, color: C.red }}>
            CHECK REQUIRED
          </span>
        </div>

        {/* 5 Evaluation Metrics */}
        <ConsoleFrame
          color={C.green}
          label="EVALUATION SUITE"
          rightLabel={frame >= 335 ? "ALL PASSED ✓" : "SCORING..."}
          delay={120}
          style={{ width: 850 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {METRICS.map((m) => {
              const s = spring({ frame: frame - m.delay, fps, config: SNAPPY });
              const fill = interpolate(frame, [m.delay + 6, m.delay + 34], [0, m.score], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div key={m.name} style={{ opacity: s }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 22, color: C.text }}>
                      {m.name}
                    </span>
                    <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 22, color: m.color }}>
                      {fill >= m.score - 1 ? `${m.label} ✓` : `${Math.round(fill)}%`}
                    </span>
                  </div>
                  <div style={{ height: 10, borderRadius: 99, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${fill}%`,
                        height: "100%",
                        background: m.color,
                        boxShadow: `0 0 12px ${m.color}`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </ConsoleFrame>

        <div
          style={{
            opacity: verifiedSpring,
            transform: `scale(${0.85 + 0.15 * verifiedSpring})`,
            padding: "12px 28px",
            borderRadius: 999,
            background: "rgba(52, 211, 153, 0.16)",
            border: `2px solid ${C.green}`,
            fontFamily: CE_MONO,
            fontWeight: 700,
            fontSize: 23,
            color: C.green,
            boxShadow: `0 0 28px ${C.green}44`,
          }}
        >
          ✓ VERIFIED & SAFE OUTPUT
        </div>
      </Center>
    </SceneShell>
  );
};

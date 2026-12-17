import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, CE_BANGLA, CE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SceneShell, Title, useSpring } from "../ui";

const TOTAL_DOCS = 24; // visual grid representing 10,000 docs
const MATCH_INDICES = new Set([4, 11, 18]);

export const S04Selection: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(4); // 444f

  const docCount = Math.round(
    interpolate(frame, [30, 115], [0, 10000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const querySpring = useSpring(135);
  const filterPhase = frame >= 210;
  const scanX = interpolate(frame, [215, 295], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const selectedSpring = useSpring(305);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={138} enabled={sfx} />
      <Sfx name="riser" at={215} enabled={sfx} />
      <Sfx name="chime" at={308} enabled={sfx} />

      <Center gap={18}>
        <Chip color={C.green} mono>
          STAGE 03 • SMART FILTERING
        </Chip>

        <Title size={56} delay={6}>
          Context Selection
        </Title>

        {/* Knowledge Base 10,000 Docs */}
        <ConsoleFrame
          color={filterPhase ? C.green : C.cyan}
          label="KNOWLEDGE BASE"
          rightLabel={`${docCount.toLocaleString()} DOCS`}
          delay={16}
          style={{ width: 850 }}
        >
          {/* User Query */}
          <div
            style={{
              opacity: querySpring,
              transform: `translateY(${(1 - querySpring) * 18}px)`,
              background: "rgba(34, 211, 238, 0.14)",
              border: `1.5px solid ${C.cyan}`,
              borderRadius: 16,
              padding: "12px 18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 20, color: C.cyan }}>
              QUERY: &ldquo;Return Policy?&rdquo;
            </span>
            <span style={{ fontFamily: CE_BANGLA, fontSize: 22, color: C.text }}>
              শুধু Return Policy দরকার
            </span>
          </div>

          {/* 24-tile doc grid representing 10,000 docs */}
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10 }}>
            {Array.from({ length: TOTAL_DOCS }).map((_, i) => {
              const isMatch = MATCH_INDICES.has(i);
              const dimmed = filterPhase && !isMatch;
              const lit = filterPhase && isMatch;
              return (
                <div
                  key={i}
                  style={{
                    height: 54,
                    borderRadius: 10,
                    background: lit
                      ? "rgba(52, 211, 153, 0.24)"
                      : dimmed
                        ? "rgba(255,255,255,0.03)"
                        : "rgba(255,255,255,0.08)",
                    border: `1.5px solid ${lit ? C.green : dimmed ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.18)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: CE_MONO,
                    fontWeight: 700,
                    fontSize: 16,
                    color: lit ? C.green : dimmed ? "rgba(255,255,255,0.2)" : C.muted,
                    boxShadow: lit ? `0 0 18px ${C.green}55` : "none",
                  }}
                >
                  {lit ? "✓ DOC" : dimmed ? "✕" : `D${i + 1}`}
                </div>
              );
            })}

            {/* Scanning beam */}
            {filterPhase && scanX < 1 ? (
              <div
                style={{
                  position: "absolute",
                  top: -6,
                  bottom: -6,
                  left: `${scanX * 96}%`,
                  width: 6,
                  borderRadius: 99,
                  background: C.green,
                  boxShadow: `0 0 24px ${C.green}`,
                }}
              />
            ) : null}
          </div>
        </ConsoleFrame>

        {/* Selected Relevant Output */}
        <Card
          delay={305}
          color={C.green}
          style={{
            width: 850,
            padding: "18px 24px",
            opacity: selectedSpring,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 20, color: C.green }}>
              TOP RELEVANT SELECTED (3 / 10,000)
            </span>
            <span style={{ fontFamily: CE_MONO, fontSize: 18, color: C.red }}>9,997 SKIPPED</span>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            {[
              { name: "Return_Policy_v2.pdf", score: "98%" },
              { name: "Refund_Rules.md", score: "95%" },
            ].map((doc) => (
              <div
                key={doc.name}
                style={{
                  flex: 1,
                  padding: "12px 16px",
                  borderRadius: 14,
                  background: "rgba(52, 211, 153, 0.14)",
                  border: `1.5px solid ${C.green}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 19, color: C.text }}>{doc.name}</span>
                <span style={{ fontFamily: CE_MONO, fontWeight: 700, fontSize: 19, color: C.green }}>{doc.score}</span>
              </div>
            ))}
          </div>
        </Card>
      </Center>
    </SceneShell>
  );
};

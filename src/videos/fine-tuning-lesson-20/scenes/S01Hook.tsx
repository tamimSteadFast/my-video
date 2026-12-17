import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FT_DISPLAY, FT_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ForgeFrame, SceneShell, Title, useSpring } from "../ui";

const GENERAL_SKILLS = [
  { label: "CODE", color: C.cyan, delay: 18 },
  { label: "ESSAYS", color: C.violet, delay: 32 },
  { label: "MATH", color: C.green, delay: 46 },
  { label: "TRANSLATE", color: C.cyan, delay: 60 },
];

const SkillTile: React.FC<{ label: string; color: string; delay: number; dimmed: number }> = ({
  label,
  color,
  delay,
  dimmed,
}) => {
  const s = useSpring(delay);
  return (
    <div
      style={{
        opacity: s * dimmed,
        transform: `scale(${0.85 + 0.15 * s})`,
        padding: "14px 18px",
        borderRadius: 16,
        background: "rgba(255,255,255,0.05)",
        border: `1.5px solid ${color}55`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span style={{ fontFamily: FT_MONO, fontWeight: 700, fontSize: 22, color }}>{label}</span>
      <span style={{ fontFamily: FT_MONO, fontSize: 18, color: C.muted }}>READY</span>
    </div>
  );
};

export const S01Hook: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(1);

  const lockPhase = frame >= 135;
  const beamProgress = interpolate(frame, [140, 230], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroSpring = useSpring(315, { damping: 12, stiffness: 120, mass: 1 });
  const subSpring = useSpring(335);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={20} enabled={sfx} />
      <Sfx name="pop" at={48} enabled={sfx} />
      <Sfx name="click" at={140} enabled={sfx} />
      <Sfx name="riser" at={285} enabled={sfx} />
      <Sfx name="chime" at={318} enabled={sfx} />

      <Center gap={24}>
        <Chip color={lockPhase ? C.amber : C.cyan} mono>
          {lockPhase ? "SPECIALIST CALIBRATION" : "GENERAL-PURPOSE AI"}
        </Chip>

        <ForgeFrame
          color={lockPhase ? C.amber : C.cyan}
          label={lockPhase ? "TARGETING SPECIFIC TASK" : "CHATGPT / BASE LLM"}
          rightLabel={lockPhase ? `${Math.round(beamProgress * 100)}% LOCKED` : "BROAD MODE"}
          delay={6}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {GENERAL_SKILLS.map((sk) => (
                <SkillTile
                  key={sk.label}
                  label={sk.label}
                  color={sk.color}
                  delay={sk.delay}
                  dimmed={lockPhase ? 0.32 : 1}
                />
              ))}
            </div>

            <Card
              delay={135}
              color={C.amber}
              tilt={0}
              style={{
                padding: "18px 22px",
                background: "rgba(251, 191, 36, 0.12)",
                border: `2px solid ${C.amber}`,
                boxShadow: `0 0 32px ${C.amber}33`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontFamily: FT_MONO, fontWeight: 700, fontSize: 22, color: C.amber }}>
                  🎯 SPECIALIST TARGET
                </span>
                <span style={{ fontFamily: FT_MONO, fontWeight: 700, fontSize: 20, color: C.green }}>
                  HIGH PRECISION
                </span>
              </div>
              <div style={{ height: 12, borderRadius: 999, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${beamProgress * 100}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${C.cyan}, ${C.amber})`,
                    boxShadow: `0 0 14px ${C.amber}`,
                  }}
                />
              </div>
            </Card>
          </div>
        </ForgeFrame>

        <div
          style={{
            opacity: heroSpring,
            transform: `scale(${0.72 + 0.28 * heroSpring})`,
            textAlign: "center",
            marginTop: 6,
          }}
        >
          <div
            style={{
              fontFamily: FT_DISPLAY,
              fontWeight: 800,
              fontSize: 88,
              lineHeight: 1.08,
              color: C.amber,
              textShadow: `0 0 54px ${C.amber}88`,
            }}
          >
            Fine-Tuning
          </div>
          <div style={{ opacity: subSpring }}>
            <Title color={C.text} delay={335} size={34}>
              Generalist AI → Domain Specialist
            </Title>
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

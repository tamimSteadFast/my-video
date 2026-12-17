import React from "react";
import { useCurrentFrame } from "remotion";
import { C, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, HarnessFrame, Label, SceneShell, Title, useSpring } from "../ui";

const PERMS = [
  { scope: "read: ./src/**", allow: true, delay: 75 },
  { scope: "write: ./tests/**", allow: true, delay: 105 },
  { scope: "access: prod_database", allow: false, delay: 135 },
];

export const S06SecurityGuardrails: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(6);
  const blockSpring = useSpring(255, { damping: 11, stiffness: 155, mass: 0.8 });
  const isBlocked = frame >= 255;

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={75} enabled={sfx} />
      <Sfx name="pop" at={135} enabled={sfx} />
      <Sfx name="click" at={185} enabled={sfx} />
      <Sfx name="chime" at={258} enabled={sfx} />

      <Center gap={20}>
        <Label color={C.red} delay={0}>COMPONENT 04 • SAFETY</Label>
        <Title size={58} color={C.text} delay={6}>
          Permissions, <span style={{ color: C.cyan }}>Sandbox</span> &{" "}
          <span style={{ color: C.red }}>Guardrails</span>
        </Title>

        {/* Permissions Card */}
        <HarnessFrame
          color={C.amber}
          label="01 • RESOURCE PERMISSIONS"
          rightLabel="ACCESS POLICY"
          rightColor={C.amber}
          delay={45}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PERMS.map((p) => {
              const sp = useSpring(p.delay);
              return (
                <div
                  key={p.scope}
                  style={{
                    opacity: sp,
                    transform: `translateX(${(1 - sp) * 26}px)`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "12px 18px",
                    borderRadius: 14,
                    background: p.allow ? "rgba(52,211,153,0.1)" : "rgba(251,113,133,0.14)",
                    border: `1.5px solid ${p.allow ? `${C.green}66` : C.red}`,
                  }}
                >
                  <span style={{ fontFamily: HE_MONO, fontSize: 23, color: C.text }}>{p.scope}</span>
                  <span
                    style={{
                      fontFamily: HE_MONO,
                      fontWeight: 700,
                      fontSize: 19,
                      color: p.allow ? C.green : C.red,
                    }}
                  >
                    {p.allow ? "ALLOW ✓" : "DENY ✕"}
                  </span>
                </div>
              );
            })}
          </div>
        </HarnessFrame>

        {/* Sandbox Execution Box */}
        <Card
          delay={170}
          color={C.cyan}
          tilt={4}
          style={{
            width: 860,
            padding: "18px 24px",
            border: `2px dashed ${C.cyan}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 38 }}>📦</span>
            <div>
              <div style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 28, color: C.cyan }}>
                02 • Isolated Sandbox
              </div>
              <div style={{ fontFamily: HE_MONO, fontSize: 19, color: C.muted }}>
                docker://agent-runner-01 • Safe Code Execution
              </div>
            </div>
          </div>
          <span style={{ fontFamily: HE_MONO, fontWeight: 700, fontSize: 19, color: C.green }}>
            ISOLATED ✓
          </span>
        </Card>

        {/* Guardrail Interception Card */}
        <Card
          delay={225}
          color={C.red}
          tilt={4}
          style={{
            width: 860,
            padding: "18px 24px",
            background: isBlocked ? "rgba(251,113,133,0.16)" : C.card,
            border: `2px solid ${C.red}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 38 }}>🛡️</span>
            <div>
              <div style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 28, color: C.red }}>
                03 • Guardrails Active
              </div>
              <div
                style={{
                  fontFamily: HE_MONO,
                  fontSize: 21,
                  color: C.muted,
                  textDecoration: isBlocked ? "line-through" : "none",
                }}
              >
                $ rm -rf / --no-preserve-root
              </div>
            </div>
          </div>
          <span
            style={{
              opacity: blockSpring,
              transform: `scale(${0.65 + 0.35 * blockSpring})`,
              fontFamily: HE_MONO,
              fontWeight: 700,
              fontSize: 20,
              color: C.text,
              background: C.red,
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            BLOCKED ✕
          </span>
        </Card>
      </Center>
    </SceneShell>
  );
};

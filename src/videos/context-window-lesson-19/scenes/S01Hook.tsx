import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, CW_DISPLAY, CW_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, SceneShell, Title, WindowFrame, useSpring } from "../ui";

export const S01Hook: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(1);

  // Scroll up & fade old messages around frame 145..230
  const scrollY = interpolate(frame, [145, 225], [0, -110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const oldOpacity = interpolate(frame, [150, 215], [1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const forgottenBadge = useSpring(185);
  const titleSpring = useSpring(295, { damping: 12, stiffness: 120, mass: 1 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={20} enabled={sfx} />
      <Sfx name="pop" at={70} enabled={sfx} />
      <Sfx name="click" at={180} enabled={sfx} />
      <Sfx name="riser" at={260} enabled={sfx} />
      <Sfx name="chime" at={300} enabled={sfx} />

      <Center gap={26}>
        <Chip color={C.cyan} mono>CHATGPT MEMORY</Chip>

        <WindowFrame
          color={frame > 170 ? C.amber : C.cyan}
          label="ACTIVE CHAT WINDOW"
          rightLabel={frame > 170 ? "LIMIT REACHED" : "REMEMBERING"}
          delay={6}
          style={{ width: 860 }}
        >
          <div style={{ overflow: "hidden" }}>
            <div style={{ transform: `translateY(${scrollY}px)`, display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                opacity: oldOpacity,
                padding: "16px 20px",
                borderRadius: 16,
                background: frame > 170 ? "rgba(251,113,133,0.14)" : "rgba(255,255,255,0.06)",
                border: `1.5px solid ${frame > 170 ? C.red : C.border}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontFamily: CW_DISPLAY, fontSize: 30, color: frame > 170 ? C.red : C.muted }}>
                👤 "আমার নাম তামিম, মনে রেখো..."
              </span>
              {frame > 175 ? (
                <span
                  style={{
                    opacity: forgottenBadge,
                    fontFamily: CW_MONO,
                    fontSize: 20,
                    fontWeight: 700,
                    color: C.red,
                    padding: "4px 12px",
                    borderRadius: 999,
                    border: `1.5px solid ${C.red}`,
                  }}
                >
                  FORGOTTEN
                </span>
              ) : null}
            </div>

            <Card delay={25} color={C.cyan} tilt={0} style={{ padding: "18px 22px", boxShadow: "none" }}>
              <div style={{ fontFamily: CW_MONO, fontSize: 22, color: C.cyan, marginBottom: 6 }}>🤖 CHATGPT</div>
              <div style={{ fontSize: 32, fontWeight: 600 }}>হ্যাঁ, অবশ্যই মনে আছে! 😊</div>
            </Card>

            <Card delay={75} color={C.green} tilt={0} style={{ padding: "18px 22px", boxShadow: "none" }}>
              <div style={{ fontFamily: CW_MONO, fontSize: 22, color: C.green, marginBottom: 6 }}>👤 USER (LATER)</div>
              <div style={{ fontSize: 32, fontWeight: 600 }}>আমার নাম কী ছিল? 🤔</div>
            </Card>
            </div>
          </div>
        </WindowFrame>

        <div
          style={{
            opacity: titleSpring,
            transform: `scale(${0.7 + 0.3 * titleSpring})`,
            textAlign: "center",
            marginTop: 8,
          }}
        >
          <div
            style={{
              fontFamily: CW_DISPLAY,
              fontWeight: 800,
              fontSize: 82,
              lineHeight: 1.1,
              color: C.amber,
              textShadow: `0 0 50px ${C.amber}88`,
            }}
          >
            Context Window
          </div>
          <Title color={C.text} delay={310} size={36}>
            The Secret Behind AI Memory
          </Title>
        </div>
      </Center>
    </SceneShell>
  );
};

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, CW_DISPLAY, CW_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Label, SceneShell, Title, useProgress } from "../ui";

const SEGMENTS = [
  { name: "System Instructions", desc: "Role, Rules & Persona", pct: 18, color: C.amber, icon: "⚙️" },
  { name: "Conversation History", desc: "Previous Chat Turns", pct: 32, color: C.cyan, icon: "💬" },
  { name: "User Prompt", desc: "Current Question", pct: 15, color: C.green, icon: "✍️" },
  { name: "Retrieved Documents", desc: "RAG / External Knowledge", pct: 35, color: C.violet, icon: "📄" },
];

export const S03Anatomy128K: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(3);
  const count = Math.round(interpolate(frame, [10, 70], [0, 128], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const barFill = useProgress(80, 260);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="riser" at={10} enabled={sfx} />
      <Sfx name="pop" at={95} enabled={sfx} />
      <Sfx name="pop" at={135} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="pop" at={215} enabled={sfx} />

      <Center gap={22}>
        <Label color={C.amber} delay={0}>INSIDE THE WINDOW</Label>
        <Title size={84} color={C.cyan} delay={5}>
          {count}K <span style={{ color: C.text, fontSize: 54 }}>Tokens</span>
        </Title>

        {/* Stacked capacity bar */}
        <div
          style={{
            width: 860,
            height: 44,
            borderRadius: 999,
            background: "rgba(255,255,255,0.08)",
            border: `2px solid ${C.border}`,
            padding: 5,
            display: "flex",
            gap: 6,
            overflow: "hidden",
          }}
        >
          {SEGMENTS.map((seg) => (
            <div
              key={seg.name}
              style={{
                width: `${seg.pct * barFill}%`,
                height: "100%",
                borderRadius: 999,
                background: seg.color,
                boxShadow: `0 0 18px ${seg.color}99`,
              }}
            />
          ))}
        </div>

        {/* 4 Breakdown Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 860 }}>
          {SEGMENTS.map((seg, i) => (
            <Card
              key={seg.name}
              delay={90 + i * 38}
              color={seg.color}
              style={{ padding: "20px 26px", display: "flex", alignItems: "center", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span style={{ fontSize: 42 }}>{seg.icon}</span>
                <div>
                  <div style={{ fontFamily: CW_DISPLAY, fontWeight: 700, fontSize: 34, color: seg.color }}>
                    {seg.name}
                  </div>
                  <div style={{ fontFamily: CW_MONO, fontSize: 22, color: C.muted }}>{seg.desc}</div>
                </div>
              </div>
              <div style={{ fontFamily: CW_MONO, fontWeight: 700, fontSize: 28, color: C.text }}>
                {seg.pct}%
              </div>
            </Card>
          ))}
        </div>
      </Center>
    </SceneShell>
  );
};

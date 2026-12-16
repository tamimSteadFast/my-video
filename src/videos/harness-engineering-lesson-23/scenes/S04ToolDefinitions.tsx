import React from "react";
import { C, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, HarnessFrame, Label, SceneShell, Title, useSpring } from "../ui";

const RESOURCES = [
  { name: "Database", icon: "🗄️", color: C.cyan },
  { name: "REST API", icon: "🌐", color: C.amber },
  { name: "File System", icon: "📁", color: C.violet },
  { name: "External Service", icon: "☁️", color: C.green },
];

const SCHEMA_LINES = [
  { text: '{', color: C.muted },
  { text: '  "tool": "query_database",', color: C.cyan },
  { text: '  "input_schema": {', color: C.amber },
  { text: '    "sql": "string", "limit": "number"', color: C.text },
  { text: '  },', color: C.amber },
  { text: '  "output_schema": {', color: C.green },
  { text: '    "rows": "Row[]", "ok": "boolean"', color: C.text },
  { text: '  }', color: C.green },
  { text: '}', color: C.muted },
];

export const S04ToolDefinitions: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const d = sceneDur(4);
  const badgeSpring = useSpring(255);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={70} enabled={sfx} />
      <Sfx name="pop" at={100} enabled={sfx} />
      <Sfx name="pop" at={130} enabled={sfx} />
      <Sfx name="pop" at={160} enabled={sfx} />
      <Sfx name="click" at={225} enabled={sfx} />
      <Sfx name="chime" at={325} enabled={sfx} />

      <Center gap={22}>
        <Label color={C.amber} delay={0}>COMPONENT 02</Label>
        <Title size={72} color={C.text} delay={8}>
          Tool <span style={{ color: C.amber }}>Definitions</span>
        </Title>

        {/* 4 External Systems Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            width: 860,
          }}
        >
          {RESOURCES.map((res, i) => (
            <Card
              key={res.name}
              delay={65 + i * 28}
              color={res.color}
              tilt={4}
              style={{
                padding: "18px 22px",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span style={{ fontSize: 38 }}>{res.icon}</span>
              <div>
                <div style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 30, color: res.color }}>
                  {res.name}
                </div>
                <div style={{ fontFamily: HE_MONO, fontSize: 18, color: C.muted }}>CONNECTED TOOL</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Animated JSON Tool Schema Card */}
        <HarnessFrame
          color={C.violet}
          label="TOOL SCHEMA CONTRACT"
          rightLabel="STRICT JSON"
          rightColor={C.cyan}
          delay={195}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {SCHEMA_LINES.map((line, i) => {
              const sp = useSpring(215 + i * 15);
              return (
                <div
                  key={i}
                  style={{
                    opacity: sp,
                    transform: `translateX(${(1 - sp) * 24}px)`,
                    fontFamily: HE_MONO,
                    fontSize: 25,
                    fontWeight: 600,
                    color: line.color,
                    whiteSpace: "pre",
                    lineHeight: 1.4,
                  }}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        </HarnessFrame>

        <div style={{ display: "flex", gap: 18, opacity: badgeSpring }}>
          <Chip color={C.amber} mono size={22}>INPUT SCHEMA</Chip>
          <Chip color={C.green} mono size={22}>OUTPUT SCHEMA</Chip>
        </div>
      </Center>
    </SceneShell>
  );
};

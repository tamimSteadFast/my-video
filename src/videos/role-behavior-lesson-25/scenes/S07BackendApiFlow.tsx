import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RB25_BANGLA, RB25_DISPLAY, RB25_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  SceneShell,
  SNAPPY,
  springAt,
  SubtitleLine,
  Title,
  useSpring,
} from "../ui";

const APPS = [
  { name: "EdTech Tutor", color: C.cyan },
  { name: "Dev Code Helper", color: C.green },
  { name: "Hiring Assistant", color: C.amber },
  { name: "Support Agent", color: C.violet },
] as const;

export const S07BackendApiFlow: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(7);

  const flowProgress = (frame * 2.8) % 100;
  const appsS = useSpring(200, SNAPPY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="click" at={70} enabled={sfx} />
      <Sfx name="chime" at={200} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.cyan} delay={4}>
          AI ENGINEERING PIPELINE
        </Badge>
        <Title size={54} delay={8}>
          Backend → <span style={{ color: C.cyan }}>LLM API</span>
        </Title>
        <SubtitleLine delay={16}>
          Backend থেকে System Instruction পাঠিয়ে Intelligent App তৈরি
        </SubtitleLine>
      </div>

      {/* Animated Backend -> LLM API Bar */}
      <div
        style={{
          marginTop: 28,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "18px 14px",
            borderRadius: 18,
            background: C.card,
            border: `2px solid ${C.violet}`,
            textAlign: "center",
            fontFamily: RB25_MONO,
            fontWeight: 700,
            fontSize: 22,
            color: C.text,
          }}
        >
          Backend App
        </div>
        <div
          style={{
            width: 90,
            height: 8,
            borderRadius: 99,
            background: "rgba(255,255,255,0.12)",
            position: "relative",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              width: 30,
              borderRadius: 99,
              background: C.cyan,
              boxShadow: `0 0 12px ${C.cyan}`,
              left: `${interpolate(flowProgress, [0, 100], [-35, 105])}%`,
            }}
          />
        </div>
        <div
          style={{
            flex: 1,
            padding: "18px 14px",
            borderRadius: 18,
            background: C.card,
            border: `2px solid ${C.cyan}`,
            textAlign: "center",
            fontFamily: RB25_MONO,
            fontWeight: 700,
            fontSize: 22,
            color: C.cyan,
          }}
        >
          LLM API
        </div>
      </div>

      {/* JSON Payload Code Card */}
      <Card accent={C.cyan} delay={45} style={{ marginTop: 22, padding: "22px 24px" }}>
        <div
          style={{
            fontFamily: RB25_MONO,
            fontSize: 17,
            color: C.muted,
            marginBottom: 10,
          }}
        >
          POST /v1/chat/completions
        </div>
        <pre
          style={{
            margin: 0,
            fontFamily: RB25_MONO,
            fontSize: 21,
            lineHeight: 1.55,
            color: C.text,
            whiteSpace: "pre-wrap",
          }}
        >
          <span style={{ color: C.muted }}>{"{\n"}</span>
          {"  "}
          <span style={{ color: C.violet }}>"model"</span>:{" "}
          <span style={{ color: C.green }}>"llm-foundation-v1"</span>,{"\n"}
          {"  "}
          <span style={{ color: C.violet }}>"messages"</span>: [{"\n"}
          {"    { "}
          <span style={{ color: C.cyan }}>"role"</span>:{" "}
          <span style={{ color: C.amber }}>"system"</span>,{"\n"}
          {"      "}
          <span style={{ color: C.cyan }}>"content"</span>:{" "}
          <span style={{ color: C.amber }}>"Role + Personality + Behavior"</span>
          {" },\n"}
          {"    { "}
          <span style={{ color: C.cyan }}>"role"</span>:{" "}
          <span style={{ color: C.green }}>"user"</span>,{" "}
          <span style={{ color: C.cyan }}>"content"</span>: "..." {"}\n"}
          {"  ]\n"}
          <span style={{ color: C.muted }}>{"}"}</span>
        </pre>
      </Card>

      {/* Multi-Purpose Intelligent Applications */}
      <div
        style={{
          marginTop: 26,
          opacity: appsS,
          transform: `translateY(${(1 - appsS) * 20}px)`,
        }}
      >
        <div
          style={{
            fontFamily: RB25_BANGLA,
            fontWeight: 700,
            fontSize: 24,
            color: C.muted,
            marginBottom: 14,
          }}
        >
          একই Model → বহুমুখী Intelligent Applications:
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          {APPS.map((app, i) => {
            const s = springAt(frame, fps, 215 + i * 16, SNAPPY);
            return (
              <div
                key={app.name}
                style={{
                  padding: "16px 18px",
                  borderRadius: 18,
                  background: `${app.color}18`,
                  border: `1.5px solid ${app.color}77`,
                  fontFamily: RB25_DISPLAY,
                  fontWeight: 700,
                  fontSize: 24,
                  color: C.text,
                  textAlign: "center",
                  opacity: s,
                  transform: `scale(${0.92 + s * 0.08})`,
                }}
              >
                {app.name}
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};

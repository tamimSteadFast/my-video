import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, SO27_BANGLA, SO27_DISPLAY, SO27_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  FlowConnector,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

const USE_CASES = [
  {
    title: "AI Agents",
    desc: "Typed tool calls & structured actions",
    tag: "TOOLS",
    color: C.cyan,
    delay: 64,
    icon: "⚡",
  },
  {
    title: "Data Extraction",
    desc: "Invoices, emails & PDFs → DB fields",
    tag: "ETL",
    color: C.violet,
    delay: 108,
    icon: "📊",
  },
  {
    title: "API Integration",
    desc: "Clean JSON payloads for REST / GraphQL",
    tag: "JSON API",
    color: C.amber,
    delay: 156,
    icon: "🔗",
  },
  {
    title: "Workflow Automation",
    desc: "Deterministic triggers & pipelines",
    tag: "AUTO",
    color: C.green,
    delay: 198,
    icon: "⚙️",
  },
];

export const S07RealWorldUseCases: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(7);

  // Beats aligned to WAV pauses (14.54s = 437 frames):
  // 0.0-9.3s (f 0-279): AI Agents (f64), Data Extraction (f108), API Integration (f156), Workflow Automation (f198)
  // 9.3-14.54s (f 279-437): AI Response used directly in other Software Systems
  const bridgeSpring = springAt(frame, fps, 282, SNAPPY);
  const packetX = ((frame - 282) * 5.2) % 210;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={64} enabled={sfx} />
      <Sfx name="pop" at={108} enabled={sfx} />
      <Sfx name="pop" at={156} enabled={sfx} />
      <Sfx name="pop" at={198} enabled={sfx} />
      <Sfx name="chime" at={282} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Badge color={C.cyan} delay={2}>
          REAL-WORLD APPLICATIONS
        </Badge>

        <Title size={48} delay={6}>
          Where{" "}
          <span style={{ color: C.cyan }}>Structured Outputs</span> Shine
        </Title>

        {/* Central Hub Pill */}
        <div
          style={{
            alignSelf: "center",
            padding: "12px 26px",
            borderRadius: 999,
            background:
              "linear-gradient(90deg, rgba(34,211,238,0.22), rgba(167,139,250,0.22))",
            border: `2px solid ${C.cyan}`,
            boxShadow: `0 0 28px ${C.cyan}33`,
            fontFamily: SO27_MONO,
            fontWeight: 700,
            fontSize: 21,
            color: C.text,
            letterSpacing: 1.4,
          }}
        >
          {"{ STRUCTURED OUTPUTS HUB }"}
        </div>

        {/* 2x2 Bento Grid of 4 Core Use Cases */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          {USE_CASES.map((item) => {
            const s = springAt(frame, fps, item.delay, SNAPPY);
            const active =
              frame >= item.delay && frame < item.delay + 52;
            return (
              <div
                key={item.title}
                style={{
                  padding: "20px 18px",
                  borderRadius: 22,
                  background: active
                    ? `${item.color}20`
                    : "rgba(13,21,46,0.92)",
                  border: `1.8px solid ${
                    active ? item.color : `${item.color}66`
                  }`,
                  boxShadow: active
                    ? `0 0 32px ${item.color}36`
                    : "0 12px 30px rgba(0,0,0,0.38)",
                  opacity: s,
                  transform: `translateY(${(1 - s) * 24}px) scale(${
                    (0.94 + s * 0.06) * (active ? 1.02 : 1)
                  })`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 30 }}>{item.icon}</span>
                  <span
                    style={{
                      fontFamily: SO27_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: `${item.color}22`,
                      color: item.color,
                    }}
                  >
                    {item.tag}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: SO27_DISPLAY,
                    fontWeight: 800,
                    fontSize: 26,
                    color: C.text,
                    lineHeight: 1.2,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontFamily: SO27_MONO,
                    fontSize: 16,
                    color: C.muted,
                    lineHeight: 1.4,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            );
          })}
        </div>

        <FlowConnector
          height={36}
          color={C.green}
          fromFrame={262}
          label="DIRECT SYSTEM HANDOFF"
        />

        {/* Animated Direct System-to-System Bridge */}
        <div
          style={{
            padding: "20px 22px",
            borderRadius: 22,
            background: "rgba(52,211,153,0.11)",
            border: `2px solid ${C.green}88`,
            boxShadow: `0 0 32px ${C.green}22`,
            opacity: bridgeSpring,
            transform: `translateY(${(1 - bridgeSpring) * 24}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1.2fr",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* AI JSON Output Node */}
            <div
              style={{
                padding: "14px 16px",
                borderRadius: 16,
                background: C.editor,
                border: `1.5px solid ${C.cyan}88`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: C.cyan,
                }}
              >
                AI RESPONSE
              </div>
              <div
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 22,
                  fontWeight: 800,
                  color: C.text,
                  marginTop: 4,
                }}
              >
                {"{ JSON }"}
              </div>
            </div>

            {/* Animated SVG Data Stream */}
            <svg width={180} height={44} viewBox="0 0 180 44">
              <line
                x1={6}
                y1={22}
                x2={166}
                y2={22}
                stroke={`${C.green}55`}
                strokeWidth={3}
                strokeDasharray="6 6"
              />
              <line
                x1={6}
                y1={22}
                x2={164}
                y2={22}
                stroke={C.green}
                strokeWidth={3}
              />
              {frame >= 282 && (
                <>
                  <circle
                    cx={Math.min(162, Math.max(10, packetX % 162))}
                    cy={22}
                    r={6}
                    fill={C.cyan}
                  />
                  <circle
                    cx={Math.min(162, Math.max(10, (packetX + 80) % 162))}
                    cy={22}
                    r={5}
                    fill={C.green}
                  />
                </>
              )}
              <polygon points="160,14 176,22 160,30" fill={C.green} />
            </svg>

            {/* Target Software Systems */}
            <div
              style={{
                padding: "14px 16px",
                borderRadius: 16,
                background: `${C.green}1A`,
                border: `1.5px solid ${C.green}`,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: SO27_DISPLAY,
                  fontWeight: 800,
                  fontSize: 21,
                  color: C.text,
                }}
              >
                Software Systems
              </span>
              <div style={{ display: "flex", gap: 6 }}>
                {["DB", "API", "CRM"].map((sys) => (
                  <span
                    key={sys}
                    style={{
                      fontFamily: SO27_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: 8,
                      background: "rgba(6,10,24,0.75)",
                      color: C.green,
                    }}
                  >
                    {sys}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: SO27_BANGLA,
              fontSize: 22,
              fontWeight: 600,
              color: C.text,
              textAlign: "center",
            }}
          >
            AI-এর Response সরাসরি অন্য Software System-এ ব্যবহারযোগ্য ✓
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SO27_BANGLA, SO27_DISPLAY, SO27_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  FlowConnector,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

export const S02StructuredOutputsReveal: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(2);

  // Beats aligned to WAV pauses:
  // 0.0-4.25s (f 0-127): Solution = Structured Outputs
  // 4.25-9.65s (f 127-290): Instruct LLM
  // 9.65-14.24s (f 290-427): Follow specific Data Structure for Response
  const heroSpring = springAt(frame, fps, 16, SNAPPY);
  const llmSpring = springAt(frame, fps, 130, SNAPPY);
  const blueprintSpring = springAt(frame, fps, 215, SNAPPY);
  const responseSpring = springAt(frame, fps, 298, SNAPPY);

  const orbit = (frame * 1.35) % 360;
  const bracketExpand = interpolate(heroSpring, [0, 1], [18, 0]);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="chime" at={18} enabled={sfx} />
      <Sfx name="pop" at={130} enabled={sfx} />
      <Sfx name="click" at={215} enabled={sfx} />
      <Sfx name="chime" at={298} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Badge color={C.cyan} delay={2}>
          THE SOLUTION
        </Badge>

        {/* Hero Structured Outputs Banner with kinetic braces */}
        <div
          style={{
            padding: "24px 26px",
            borderRadius: 26,
            background:
              "linear-gradient(135deg, rgba(34,211,238,0.18), rgba(167,139,250,0.16))",
            border: `2px solid ${C.cyan}`,
            boxShadow: `0 0 42px rgba(34,211,238,0.28)`,
            opacity: heroSpring,
            transform: `translateY(${(1 - heroSpring) * 24}px) scale(${
              0.94 + heroSpring * 0.06
            })`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
            }}
          >
            <span
              style={{
                fontFamily: SO27_MONO,
                fontWeight: 700,
                fontSize: 56,
                color: C.cyan,
                transform: `translateX(${bracketExpand}px)`,
                textShadow: `0 0 22px ${C.cyan}`,
              }}
            >
              {"{"}
            </span>
            <Title size={50} delay={16}>
              Structured Outputs
            </Title>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontWeight: 700,
                fontSize: 56,
                color: C.cyan,
                transform: `translateX(${-bracketExpand}px)`,
                textShadow: `0 0 22px ${C.cyan}`,
              }}
            >
              {"}"}
            </span>
          </div>
          <div
            style={{
              fontFamily: SO27_BANGLA,
              fontSize: 25,
              fontWeight: 600,
              color: C.amber,
            }}
          >
            LLM-কে নির্দিষ্ট Data Structure অনুসরণে নির্দেশ দেওয়ার পদ্ধতি
          </div>
        </div>

        {/* Architecture Flow: LLM + Data Structure Blueprint */}
        <Card
          accent={C.violet}
          delay={125}
          style={{
            padding: "22px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: llmSpring,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1.2fr",
              alignItems: "center",
              gap: 14,
            }}
          >
            {/* Orbiting LLM Core */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 148,
                  height: 148,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: `3px dashed ${C.violet}99`,
                    transform: `rotate(${orbit}deg)`,
                  }}
                />
                <div
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: "50%",
                    background:
                      "radial-gradient(circle, rgba(167,139,250,0.34), rgba(13,21,46,0.96))",
                    border: `2px solid ${C.violet}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 0 28px ${C.violet}44`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: SO27_DISPLAY,
                      fontWeight: 800,
                      fontSize: 30,
                      color: C.text,
                    }}
                  >
                    LLM
                  </span>
                  <span
                    style={{
                      fontFamily: SO27_MONO,
                      fontSize: 13,
                      color: C.violet,
                      letterSpacing: 1.4,
                    }}
                  >
                    ENGINE
                  </span>
                </div>
              </div>
              <span
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 15,
                  color: C.muted,
                  fontWeight: 700,
                }}
              >
                LARGE LANGUAGE MODEL
              </span>
            </div>

            {/* Horizontal Connector */}
            <div
              style={{
                fontFamily: SO27_MONO,
                fontSize: 34,
                fontWeight: 800,
                color: C.cyan,
                opacity: blueprintSpring,
              }}
            >
              +
            </div>

            {/* Data Structure Blueprint Stencil */}
            <div
              style={{
                padding: "16px 18px",
                borderRadius: 18,
                background: "rgba(34,211,238,0.11)",
                border: `1.5px solid ${C.cyan}88`,
                opacity: blueprintSpring,
                transform: `translateX(${(1 - blueprintSpring) * 26}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: C.cyan,
                  letterSpacing: 1.5,
                }}
              >
                DATA STRUCTURE BLUEPRINT
              </span>
              {[
                ["field_1", "string"],
                ["field_2", "number"],
                ["status", "boolean"],
              ].map(([key, type]) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: SO27_MONO,
                    fontSize: 18,
                    padding: "6px 10px",
                    borderRadius: 10,
                    background: "rgba(6,10,24,0.7)",
                  }}
                >
                  <span style={{ color: C.text }}>&quot;{key}&quot;</span>
                  <span style={{ color: C.amber, fontWeight: 700 }}>{type}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <FlowConnector
          height={44}
          color={C.green}
          fromFrame={276}
          label="SCHEMA-GUIDED GENERATION"
        />

        {/* Guaranteed Structured Response */}
        <div
          style={{
            padding: "20px 24px",
            borderRadius: 22,
            background: "rgba(52,211,153,0.11)",
            border: `2px solid ${C.green}88`,
            boxShadow: `0 0 36px rgba(52,211,153,0.20)`,
            opacity: responseSpring,
            transform: `translateY(${(1 - responseSpring) * 24}px) scale(${
              0.95 + responseSpring * 0.05
            })`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: C.green,
                letterSpacing: 1.5,
              }}
            >
              STRUCTURED RESPONSE
            </span>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 15,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.green}26`,
                color: C.green,
              }}
            >
              100% SCHEMA MATCH ✓
            </span>
          </div>
          <div
            style={{
              fontFamily: SO27_MONO,
              fontSize: 20,
              lineHeight: 1.5,
              color: C.text,
              background: C.editor,
              padding: "14px 18px",
              borderRadius: 14,
              border: `1px solid ${C.green}44`,
              whiteSpace: "pre",
            }}
          >
            <span style={{ color: C.muted }}>{"{"}</span>
            <br />
            {"  "}
            <span style={{ color: C.cyan }}>&quot;intent&quot;</span>:{" "}
            <span style={{ color: C.green }}>&quot;product_search&quot;</span>,
            <br />
            {"  "}
            <span style={{ color: C.cyan }}>&quot;confidence&quot;</span>:{" "}
            <span style={{ color: C.amber }}>0.98</span>,
            <br />
            {"  "}
            <span style={{ color: C.cyan }}>&quot;valid&quot;</span>:{" "}
            <span style={{ color: C.violet }}>true</span>
            <br />
            <span style={{ color: C.muted }}>{"}"}</span>
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

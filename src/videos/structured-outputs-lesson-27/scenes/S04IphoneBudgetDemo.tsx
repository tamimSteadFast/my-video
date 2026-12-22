import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SO27_BANGLA, SO27_DISPLAY, SO27_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  CodeWindow,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

const EXTRACTED_FIELDS = [
  {
    key: "Product",
    val: "iPhone",
    color: C.cyan,
    delay: 356,
  },
  {
    key: "Category",
    val: "Smartphone",
    color: C.violet,
    delay: 386,
  },
  {
    key: "Max Budget",
    val: "$1,200",
    color: C.green,
    delay: 415,
  },
];

export const S04IphoneBudgetDemo: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(4);

  // Beats aligned to WAV pauses (16.03s = 481 frames):
  // 0.0-4.9s (f 0-147): User says "I want to buy an iPhone within $1200"
  // 4.9-9.85s (f 147-295): Plain text return -> extra backend processing
  // 9.85-16.03s (f 295-481): JSON return -> extract Product (11.9s/f356), Category (12.9s/f386), Max Budget (13.8s/f415)
  const plainSpring = springAt(frame, fps, 148, SNAPPY);
  const jsonSpring = springAt(frame, fps, 296, SNAPPY);
  const plainDim = interpolate(jsonSpring, [0, 1], [1, 0.45]);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={35} enabled={sfx} />
      <Sfx name="click" at={148} enabled={sfx} />
      <Sfx name="chime" at={296} enabled={sfx} />
      <Sfx name="pop" at={356} enabled={sfx} />
      <Sfx name="pop" at={386} enabled={sfx} />
      <Sfx name="pop" at={415} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Badge color={C.cyan} delay={2}>
          REAL-WORLD EXAMPLE
        </Badge>

        <Title size={48} delay={6}>
          Plain Text <span style={{ color: C.muted }}>vs</span>{" "}
          <span style={{ color: C.green }}>Structured JSON</span>
        </Title>

        {/* User Message Bubble */}
        <Card
          accent={C.blue}
          delay={22}
          style={{
            padding: "16px 20px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <span
            style={{
              fontFamily: SO27_MONO,
              fontSize: 16,
              fontWeight: 700,
              color: C.blue,
              letterSpacing: 1.5,
            }}
          >
            USER QUERY
          </span>
          <div
            style={{
              fontFamily: SO27_BANGLA,
              fontSize: 28,
              fontWeight: 700,
              color: C.text,
              lineHeight: 1.38,
            }}
          >
            &quot;আমি{" "}
            <span
              style={{
                color: C.green,
                background: `${C.green}22`,
                padding: "2px 10px",
                borderRadius: 10,
              }}
            >
              $1,200
            </span>
            -এর মধ্যে একটি{" "}
            <span
              style={{
                color: C.cyan,
                background: `${C.cyan}22`,
                padding: "2px 10px",
                borderRadius: 10,
              }}
            >
              iPhone
            </span>{" "}
            কিনতে চাই।&quot;
          </div>
        </Card>

        {/* Comparison 1: Plain Text Return (Red Warning) */}
        <div
          style={{
            padding: "16px 20px",
            borderRadius: 20,
            background: "rgba(251,113,133,0.10)",
            border: `1.5px solid ${C.red}66`,
            opacity: plainSpring * plainDim,
            transform: `translateY(${(1 - plainSpring) * 20}px)`,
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
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: C.red,
              }}
            >
              ✕ PLAIN TEXT RETURN
            </span>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 15,
                fontWeight: 700,
                padding: "3px 10px",
                borderRadius: 999,
                background: `${C.red}24`,
                color: C.red,
              }}
            >
              EXTRA REGEX / PARSING ⚠
            </span>
          </div>
          <div
            style={{
              fontFamily: SO27_MONO,
              fontSize: 18,
              color: C.muted,
              lineHeight: 1.4,
            }}
          >
            &quot;You can consider an iPhone 16 Pro which usually costs under
            twelve hundred dollars in the smartphone segment...&quot;
          </div>
        </div>

        {/* Comparison 2: JSON Return (Emerald) */}
        <CodeWindow
          filename="structured_output.json"
          statusLabel="DIRECT PARSE ✓"
          statusColor={C.green}
          accent={C.green}
          delay={296}
          style={{
            padding: "16px 20px",
            borderColor: `${C.green}99`,
            boxShadow: `0 0 36px rgba(52,211,153,0.20)`,
            opacity: jsonSpring,
            transform: `translateY(${(1 - jsonSpring) * 24}px)`,
          }}
        >
          <div
            style={{
              fontFamily: SO27_MONO,
              fontSize: 21,
              lineHeight: 1.55,
              color: C.text,
              whiteSpace: "pre",
            }}
          >
            <div style={{ color: C.muted }}>{"{"}</div>
            <div
              style={{
                padding: "2px 10px",
                borderRadius: 8,
                background:
                  frame >= 356 ? "rgba(34,211,238,0.16)" : "transparent",
              }}
            >
              {"  "}
              <span style={{ color: C.cyan }}>&quot;product&quot;</span>:{" "}
              <span style={{ color: C.green }}>&quot;iPhone&quot;</span>,
            </div>
            <div
              style={{
                padding: "2px 10px",
                borderRadius: 8,
                background:
                  frame >= 386 ? "rgba(167,139,250,0.16)" : "transparent",
              }}
            >
              {"  "}
              <span style={{ color: C.violet }}>&quot;category&quot;</span>:{" "}
              <span style={{ color: C.green }}>&quot;Smartphone&quot;</span>,
            </div>
            <div
              style={{
                padding: "2px 10px",
                borderRadius: 8,
                background:
                  frame >= 415 ? "rgba(52,211,153,0.16)" : "transparent",
              }}
            >
              {"  "}
              <span style={{ color: C.green }}>&quot;max_budget&quot;</span>:{" "}
              <span style={{ color: C.amber }}>1200</span>
            </div>
            <div style={{ color: C.muted }}>{"}"}</div>
          </div>
        </CodeWindow>

        {/* Extracted Fields Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 12,
          }}
        >
          {EXTRACTED_FIELDS.map((item) => {
            const s = springAt(frame, fps, item.delay, SNAPPY);
            return (
              <div
                key={item.key}
                style={{
                  padding: "14px 12px",
                  borderRadius: 18,
                  background: `${item.color}18`,
                  border: `1.5px solid ${item.color}88`,
                  textAlign: "center",
                  opacity: s,
                  transform: `translateY(${(1 - s) * 20}px) scale(${
                    0.9 + s * 0.1
                  })`,
                  boxShadow: `0 0 24px ${item.color}22`,
                }}
              >
                <div
                  style={{
                    fontFamily: SO27_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    color: item.color,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                  }}
                >
                  {item.key}
                </div>
                <div
                  style={{
                    fontFamily: SO27_DISPLAY,
                    fontWeight: 800,
                    fontSize: 25,
                    color: C.text,
                    marginTop: 4,
                  }}
                >
                  {item.val}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};

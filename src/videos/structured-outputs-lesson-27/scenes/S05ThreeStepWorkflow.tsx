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

export const S05ThreeStepWorkflow: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(5);

  // Beats aligned to WAV pauses (14.23s = 427 frames):
  // 0.0-5.85s (f 0-175): Step 1 — Define Expected Data Structure
  // 5.85-11.20s (f 175-336): Step 2 — System Prompt or JSON Schema
  // 11.20-14.23s (f 336-427): Step 3 — Validate Output in Backend
  const step1 = springAt(frame, fps, 28, SNAPPY);
  const step2 = springAt(frame, fps, 178, SNAPPY);
  const step3 = springAt(frame, fps, 332, SNAPPY);

  const activeStep = frame >= 332 ? 3 : frame >= 178 ? 2 : 1;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={28} enabled={sfx} />
      <Sfx name="pop" at={178} enabled={sfx} />
      <Sfx name="chime" at={332} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.violet} delay={2}>
          HOW IT WORKS • 3 STEPS
        </Badge>

        <Title size={48} delay={6}>
          Building{" "}
          <span style={{ color: C.cyan }}>Structured Outputs</span> Pipeline
        </Title>

        {/* STEP 01: Define Expected Data Structure */}
        <div
          style={{
            marginTop: 8,
            padding: "20px 22px",
            borderRadius: 22,
            background:
              activeStep === 1
                ? "rgba(34,211,238,0.14)"
                : "rgba(13,21,46,0.90)",
            border: `2px solid ${
              activeStep === 1 ? C.cyan : "rgba(34,211,238,0.45)"
            }`,
            boxShadow:
              activeStep === 1 ? `0 0 34px ${C.cyan}2A` : "none",
            opacity: step1,
            transform: `translateY(${(1 - step1) * 24}px)`,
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
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: `${C.cyan}26`,
                  border: `1.5px solid ${C.cyan}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: SO27_MONO,
                  fontWeight: 700,
                  fontSize: 20,
                  color: C.cyan,
                }}
              >
                01
              </span>
              <span
                style={{
                  fontFamily: SO27_DISPLAY,
                  fontWeight: 800,
                  fontSize: 28,
                  color: C.text,
                }}
              >
                Define Expected Data Structure
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              paddingLeft: 54,
            }}
          >
            {[
              "product: string",
              "category: string",
              "max_budget: number",
            ].map((field) => (
              <span
                key={field}
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "6px 12px",
                  borderRadius: 10,
                  background: "rgba(6,10,24,0.8)",
                  border: `1px solid ${C.cyan}55`,
                  color: C.cyan,
                }}
              >
                {field}
              </span>
            ))}
          </div>
        </div>

        <FlowConnector height={36} color={C.violet} fromFrame={158} />

        {/* STEP 02: Instruct AI via System Prompt or JSON Schema */}
        <div
          style={{
            padding: "20px 22px",
            borderRadius: 22,
            background:
              activeStep === 2
                ? "rgba(167,139,250,0.16)"
                : "rgba(13,21,46,0.90)",
            border: `2px solid ${
              activeStep === 2 ? C.violet : "rgba(167,139,250,0.45)"
            }`,
            boxShadow:
              activeStep === 2 ? `0 0 34px ${C.violet}2C` : "none",
            opacity: step2,
            transform: `translateY(${(1 - step2) * 24}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: `${C.violet}26`,
                border: `1.5px solid ${C.violet}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: SO27_MONO,
                fontWeight: 700,
                fontSize: 20,
                color: C.violet,
              }}
            >
              02
            </span>
            <span
              style={{
                fontFamily: SO27_DISPLAY,
                fontWeight: 800,
                fontSize: 28,
                color: C.text,
              }}
            >
              Instruct the AI Model
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: 10,
              paddingLeft: 54,
            }}
          >
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                background: `${C.amber}1A`,
                border: `1.5px solid ${C.amber}77`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.amber,
                }}
              >
                System Prompt
              </div>
              <div
                style={{
                  fontFamily: SO27_BANGLA,
                  fontSize: 17,
                  color: C.muted,
                  marginTop: 2,
                }}
              >
                Format নির্দেশনা
              </div>
            </div>

            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: C.muted,
              }}
            >
              OR
            </span>

            <div
              style={{
                padding: "12px 14px",
                borderRadius: 14,
                background: `${C.violet}1E`,
                border: `1.5px solid ${C.violet}88`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 18,
                  fontWeight: 700,
                  color: C.violet,
                }}
              >
                JSON Schema
              </div>
              <div
                style={{
                  fontFamily: SO27_BANGLA,
                  fontSize: 17,
                  color: C.muted,
                  marginTop: 2,
                }}
              >
                Strict Contract
              </div>
            </div>
          </div>
        </div>

        <FlowConnector height={36} color={C.green} fromFrame={312} />

        {/* STEP 03: Validate Output in Backend */}
        <div
          style={{
            padding: "20px 22px",
            borderRadius: 22,
            background:
              activeStep === 3
                ? "rgba(52,211,153,0.16)"
                : "rgba(13,21,46,0.90)",
            border: `2px solid ${
              activeStep === 3 ? C.green : "rgba(52,211,153,0.45)"
            }`,
            boxShadow:
              activeStep === 3 ? `0 0 36px ${C.green}2E` : "none",
            opacity: step3,
            transform: `translateY(${(1 - step3) * 24}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: `${C.green}26`,
                border: `1.5px solid ${C.green}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: SO27_MONO,
                fontWeight: 700,
                fontSize: 20,
                color: C.green,
              }}
            >
              03
            </span>
            <span
              style={{
                fontFamily: SO27_DISPLAY,
                fontWeight: 800,
                fontSize: 28,
                color: C.text,
              }}
            >
              Validate Output in Backend
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
              paddingLeft: 54,
            }}
          >
            {["Types ✓", "Required Keys ✓", "Safe Data ✓"].map((check, i) => {
              const s = springAt(frame, fps, 348 + i * 16, SNAPPY);
              return (
                <div
                  key={check}
                  style={{
                    padding: "10px 10px",
                    borderRadius: 12,
                    background: `${C.green}22`,
                    border: `1px solid ${C.green}88`,
                    fontFamily: SO27_MONO,
                    fontSize: 16,
                    fontWeight: 700,
                    color: C.green,
                    textAlign: "center",
                    opacity: s,
                    transform: `scale(${0.9 + s * 0.1})`,
                  }}
                >
                  {check}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

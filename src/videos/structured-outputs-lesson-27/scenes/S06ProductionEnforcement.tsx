import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, SO27_BANGLA, SO27_DISPLAY, SO27_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  CodeWindow,
  FlowConnector,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

export const S06ProductionEnforcement: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(6);

  // Beats aligned to WAV pauses (13.65s = 409 frames):
  // 0.0-4.35s (f 0-130): Don't rely on prompts alone in production
  // 4.35-9.85s (f 130-295): Native Structured Output & JSON Schema Enforcement
  // 9.85-13.65s (f 295-409): Pydantic or Zod Data Validation
  const warnSpring = springAt(frame, fps, 24, SNAPPY);
  const nativeSpring = springAt(frame, fps, 134, SNAPPY);
  const schemaSpring = springAt(frame, fps, 198, SNAPPY);
  const pydanticSpring = springAt(frame, fps, 298, SNAPPY);
  const zodSpring = springAt(frame, fps, 330, SNAPPY);

  const pulse = 0.55 + Math.sin(frame / 7) * 0.45;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={24} enabled={sfx} />
      <Sfx name="pop" at={134} enabled={sfx} />
      <Sfx name="pop" at={198} enabled={sfx} />
      <Sfx name="chime" at={298} enabled={sfx} />
      <Sfx name="pop" at={330} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        <Badge color={C.amber} delay={2}>
          PRODUCTION ARCHITECTURE
        </Badge>

        <Title size={48} delay={6}>
          Beyond <span style={{ color: C.red }}>Prompt-Only</span> Reliability
        </Title>

        {/* Warning Banner: Don't rely only on prompt */}
        <div
          style={{
            padding: "16px 20px",
            borderRadius: 20,
            background: "rgba(251,113,133,0.12)",
            border: `2px solid rgba(251,113,133,${0.45 + pulse * 0.4})`,
            opacity: warnSpring,
            transform: `translateY(${(1 - warnSpring) * 18}px)`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: C.red,
                letterSpacing: 1.5,
              }}
            >
              ⚠ PRODUCTION WARNING
            </span>
            <span
              style={{
                fontFamily: SO27_BANGLA,
                fontSize: 24,
                fontWeight: 700,
                color: C.text,
              }}
            >
              শুধু Prompt-এর উপর নির্ভর করা নিরাপদ নয়
            </span>
          </div>
          <span
            style={{
              fontFamily: SO27_MONO,
              fontSize: 16,
              fontWeight: 700,
              color: C.red,
              textDecoration: "line-through",
              padding: "6px 12px",
              borderRadius: 10,
              background: "rgba(6,10,24,0.7)",
              whiteSpace: "nowrap",
            }}
          >
            &quot;Please return JSON&quot;
          </span>
        </div>

        {/* Layer 1: Model-Level Enforcement */}
        <Card
          accent={C.cyan}
          delay={128}
          style={{
            padding: "18px 20px",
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
                fontSize: 16,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 1.5,
              }}
            >
              LAYER 1 • MODEL-LEVEL ENFORCEMENT
            </span>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 14,
                fontWeight: 700,
                padding: "3px 10px",
                borderRadius: 999,
                background: `${C.cyan}22`,
                color: C.cyan,
              }}
            >
              strict: true
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            <div
              style={{
                padding: "16px 16px",
                borderRadius: 16,
                background: `${C.cyan}16`,
                border: `1.5px solid ${C.cyan}88`,
                opacity: nativeSpring,
                transform: `translateY(${(1 - nativeSpring) * 18}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: SO27_DISPLAY,
                  fontWeight: 800,
                  fontSize: 23,
                  color: C.cyan,
                }}
              >
                Native Structured Output
              </span>
              <span
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 15,
                  color: C.muted,
                  lineHeight: 1.4,
                }}
              >
                API-level constrained decoding
              </span>
            </div>

            <div
              style={{
                padding: "16px 16px",
                borderRadius: 16,
                background: `${C.violet}18`,
                border: `1.5px solid ${C.violet}88`,
                opacity: schemaSpring,
                transform: `translateY(${(1 - schemaSpring) * 18}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: SO27_DISPLAY,
                  fontWeight: 800,
                  fontSize: 23,
                  color: C.violet,
                }}
              >
                JSON Schema Enforcement
              </span>
              <span
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 15,
                  color: C.muted,
                  lineHeight: 1.4,
                }}
              >
                Enforces exact keys &amp; types
              </span>
            </div>
          </div>
        </Card>

        <FlowConnector
          height={36}
          color={C.green}
          fromFrame={278}
          label="LAYER 2 • RUNTIME VALIDATION"
        />

        {/* Layer 2: Pydantic & Zod Code Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          <CodeWindow
            filename="schema.py"
            statusLabel="Pydantic"
            statusColor={C.green}
            accent={C.green}
            delay={298}
            style={{
              padding: "14px 16px",
              opacity: pydanticSpring,
              transform: `translateY(${(1 - pydanticSpring) * 22}px)`,
            }}
          >
            <div
              style={{
                fontFamily: SO27_MONO,
                fontSize: 16,
                lineHeight: 1.55,
                color: C.text,
                whiteSpace: "pre",
              }}
            >
              <span style={{ color: C.violet }}>class</span>{" "}
              <span style={{ color: C.amber }}>Query</span>(BaseModel):
              <br />
              {"  "}product: <span style={{ color: C.cyan }}>str</span>
              <br />
              {"  "}category: <span style={{ color: C.cyan }}>str</span>
              <br />
              {"  "}max_budget: <span style={{ color: C.green }}>int</span>
            </div>
          </CodeWindow>

          <CodeWindow
            filename="schema.ts"
            statusLabel="Zod"
            statusColor={C.blue}
            accent={C.blue}
            delay={330}
            style={{
              padding: "14px 16px",
              opacity: zodSpring,
              transform: `translateY(${(1 - zodSpring) * 22}px)`,
            }}
          >
            <div
              style={{
                fontFamily: SO27_MONO,
                fontSize: 16,
                lineHeight: 1.55,
                color: C.text,
                whiteSpace: "pre",
              }}
            >
              <span style={{ color: C.violet }}>const</span> Query = z.object(
              {"{"}
              <br />
              {"  "}product: z.<span style={{ color: C.cyan }}>string</span>(),
              <br />
              {"  "}max_budget: z.<span style={{ color: C.green }}>number</span>
              (),
              <br />
              {"}"});
            </div>
          </CodeWindow>
        </div>
      </div>
    </SceneShell>
  );
};

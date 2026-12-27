import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, FC31_BANGLA, FC31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  CodeWindow,
  DevBadge,
  FlowConnector,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S03SelectFunction: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(3); // 171 frames (5.70s)

  // Audio sync beats:
  // 0.00s - 2.80s (f0..84): "ধরো, তুমি বললে ঢাকার আবহাওয়া জানাও।"
  // 2.80s - 5.70s (f84..171): "AI তখন get_weather Function নির্বাচন করবে।"
  const promptS = springAt(frame, fps, 6, PUNCH);
  const locS = springAt(frame, fps, 32, SNAPPY);
  const listS = springAt(frame, fps, 82, SNAPPY);
  const lockWeather = frame >= 114;
  const lockS = springAt(frame, fps, 114, PUNCH);

  const tools = [
    { name: "send_email()", tag: "MAIL", selected: false },
    { name: "get_weather()", tag: "WEATHER", selected: true },
    { name: "search_docs()", tag: "DOCS", selected: false },
  ];

  return (
    <SceneShell duration={dur} direction="up">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={10} enabled={sfx} />
      <Sfx name="click" at={84} enabled={sfx} />
      <Sfx name="chime" at={115} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <DevBadge label="STEP 1 • SELECT FUNCTION" accent={C.purple} delay={2} />

        {/* Beat 1: User Prompt ("ঢাকার আবহাওয়া জানাও") */}
        <Card
          accent={C.purple}
          delay={6}
          style={{
            opacity: promptS,
            padding: "20px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: FC31_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.purple,
                letterSpacing: 1.5,
              }}
            >
              USER PROMPT
            </span>
            <span
              style={{
                opacity: locS,
                transform: `scale(${0.88 + locS * 0.12})`,
                fontFamily: FC31_MONO,
                fontSize: 20,
                fontWeight: 700,
                padding: "4px 14px",
                borderRadius: 999,
                background: `${C.cyan}20`,
                border: `1.5px solid ${C.cyan}88`,
                color: C.cyan,
              }}
            >
              📍 Dhaka
            </span>
          </div>
          <div
            style={{
              fontFamily: FC31_BANGLA,
              fontSize: 42,
              fontWeight: 700,
              lineHeight: 1.25,
              color: C.text,
            }}
          >
            &ldquo;ঢাকার <span style={{ color: C.cyan }}>আবহাওয়া</span> জানাও&rdquo;
          </div>
        </Card>

        <FlowConnector
          height={44}
          color={C.cyan}
          fromFrame={74}
          label="AI PICKS FUNCTION"
        />

        {/* Beat 2 & 3: AI scans available functions & selects get_weather */}
        <div
          style={{
            opacity: listS,
            transform: `translateY(${(1 - listS) * 18}px)`,
          }}
        >
          <CodeWindow
            filename="available_tools.ts"
            statusLabel={lockWeather ? "FUNCTION SELECTED" : "SCANNING..."}
            statusColor={lockWeather ? C.green : C.cyan}
            accent={C.cyan}
            delay={82}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {tools.map((tool, idx) => {
                const isTarget = tool.selected;
                const active = lockWeather && isTarget;
                const dimmed = lockWeather && !isTarget;
                const rowS = springAt(frame, fps, 86 + idx * 8, SNAPPY);

                return (
                  <div
                    key={tool.name}
                    style={{
                      opacity: rowS * (dimmed ? 0.36 : 1),
                      transform: `scale(${
                        active ? 1 + lockS * 0.03 : 0.98
                      }) translateX(${(1 - rowS) * 20}px)`,
                      padding: "14px 18px",
                      borderRadius: 18,
                      background: active
                        ? "linear-gradient(90deg, rgba(34,211,238,0.22), rgba(52,211,153,0.14))"
                        : "rgba(5, 9, 22, 0.86)",
                      border: active
                        ? `2.5px solid ${C.cyan}`
                        : "1.5px solid rgba(255,255,255,0.14)",
                      boxShadow: active ? `0 0 30px ${C.cyan}44` : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FC31_MONO,
                        fontSize: 35,
                        fontWeight: 800,
                        color: active ? C.cyan : C.text,
                      }}
                    >
                      {active ? "✓ " : "  "}
                      {tool.name.replace("()", "")}
                      <span style={{ color: C.muted }}>()</span>
                    </span>

                    <span
                      style={{
                        fontFamily: FC31_MONO,
                        fontSize: 19,
                        fontWeight: 700,
                        padding: "5px 12px",
                        borderRadius: 999,
                        background: active
                          ? `${C.green}26`
                          : "rgba(255,255,255,0.06)",
                        border: active
                          ? `1.5px solid ${C.green}`
                          : "1px solid rgba(255,255,255,0.14)",
                        color: active ? C.green : C.muted,
                      }}
                    >
                      {active ? "Function ✓" : tool.tag}
                    </span>
                  </div>
                );
              })}
            </div>
          </CodeWindow>
        </div>
      </div>
    </SceneShell>
  );
};

import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, FC31_BANGLA, FC31_DISPLAY, FC31_MONO, sceneDur } from "../config";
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

export const S02ToolsBridge: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(2); // 166 frames (5.56s)

  // Audio sync beats:
  // 0.00s - 1.25s (f0..38): "এটি LLM-কে" -> LLM Core lights up
  // 1.25s - 2.60s (f38..78): "External Tools এবং APIs" -> External Tools + APIs nodes pop in
  // 2.60s - 5.56s (f78..166): "ব্যবহারের নির্দেশনা তৈরি করতে সাহায্য করে।" -> Structured JSON instruction forms
  const llmS = springAt(frame, fps, 6, PUNCH);
  const toolsS = springAt(frame, fps, 34, SNAPPY);
  const apisS = springAt(frame, fps, 52, SNAPPY);
  const instrS = springAt(frame, fps, 82, PUNCH);
  const pulse = 0.5 + 0.5 * Math.sin(frame / 7);

  return (
    <SceneShell duration={dur} direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={34} enabled={sfx} />
      <Sfx name="click" at={52} enabled={sfx} />
      <Sfx name="chime" at={84} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <DevBadge label="HOW FUNCTION CALLING WORKS" accent={C.cyan} delay={2} />

        {/* Beat 1: LLM Brain Card */}
        <Card
          accent={C.cyan}
          delay={6}
          highlighted={frame < 78}
          style={{
            opacity: llmS,
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 18,
                background: `linear-gradient(135deg, ${C.cyan}33, ${C.purple}33)`,
                border: `2px solid ${C.cyan}`,
                boxShadow: `0 0 ${18 + pulse * 12}px ${C.cyan}66`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FC31_MONO,
                fontSize: 28,
                fontWeight: 800,
                color: C.cyan,
              }}
            >
              AI
            </div>
            <div>
              <div
                style={{
                  fontFamily: FC31_DISPLAY,
                  fontSize: 40,
                  fontWeight: 800,
                  color: C.text,
                }}
              >
                LLM
              </div>
              <div
                style={{
                  fontFamily: FC31_MONO,
                  fontSize: 20,
                  fontWeight: 600,
                  color: C.muted,
                }}
              >
                Large Language Model
              </div>
            </div>
          </div>
          <span
            style={{
              fontFamily: FC31_MONO,
              fontSize: 20,
              fontWeight: 700,
              padding: "6px 14px",
              borderRadius: 999,
              background: `${C.cyan}1E`,
              border: `1.5px solid ${C.cyan}88`,
              color: C.cyan,
            }}
          >
            BRAIN
          </span>
        </Card>

        {/* Beat 2: External Tools + APIs */}
        <div style={{ display: "flex", gap: 14 }}>
          <div
            style={{
              flex: 1,
              opacity: toolsS,
              transform: `translateY(${(1 - toolsS) * 18}px) scale(${
                0.93 + toolsS * 0.07
              })`,
              padding: "18px 16px",
              borderRadius: 22,
              background: "rgba(10, 18, 40, 0.92)",
              border: `2px solid ${C.purple}`,
              boxShadow: `0 0 28px ${C.purple}33`,
            }}
          >
            <div
              style={{
                fontFamily: FC31_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.purple,
                marginBottom: 6,
              }}
            >
              ⚡ CONNECT
            </div>
            <div
              style={{
                fontFamily: FC31_DISPLAY,
                fontSize: 34,
                fontWeight: 800,
                lineHeight: 1.15,
                color: C.text,
              }}
            >
              External Tools
            </div>
          </div>

          <div
            style={{
              flex: 1,
              opacity: apisS,
              transform: `translateY(${(1 - apisS) * 18}px) scale(${
                0.93 + apisS * 0.07
              })`,
              padding: "18px 16px",
              borderRadius: 22,
              background: "rgba(10, 18, 40, 0.92)",
              border: `2px solid ${C.cyan}`,
              boxShadow: `0 0 28px ${C.cyan}33`,
            }}
          >
            <div
              style={{
                fontFamily: FC31_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.cyan,
                marginBottom: 6,
              }}
            >
              🌐 LIVE DATA
            </div>
            <div
              style={{
                fontFamily: FC31_DISPLAY,
                fontSize: 34,
                fontWeight: 800,
                lineHeight: 1.15,
                color: C.text,
              }}
            >
              APIs
            </div>
          </div>
        </div>

        <FlowConnector
          height={44}
          color={C.cyan}
          fromFrame={74}
          label="INSTRUCTION OUTPUT"
        />

        {/* Beat 3: Structured Instruction CodeWindow */}
        <div
          style={{
            opacity: instrS,
            transform: `translateY(${(1 - instrS) * 18}px) scale(${
              0.96 + instrS * 0.04
            })`,
          }}
        >
          <CodeWindow
            filename="tool_instruction.json"
            statusLabel="নির্দেশনা (JSON)"
            statusColor={C.green}
            accent={C.cyan}
            delay={82}
          >
            <div
              style={{
                fontFamily: FC31_MONO,
                fontSize: 34,
                lineHeight: 1.42,
                color: C.text,
              }}
            >
              {"{"}
              <br />
              &nbsp;&nbsp;<span style={{ color: C.cyan }}>&quot;tool&quot;</span>
              : <span style={{ color: C.purple }}>&quot;api_fn&quot;</span>,
              <br />
              &nbsp;&nbsp;<span style={{ color: C.cyan }}>&quot;args&quot;</span>
              : <span style={{ color: C.green }}>{"{ ... }"}</span>
              <br />
              {"}"}
            </div>
            <div
              style={{
                padding: "10px 16px",
                borderRadius: 14,
                background: `${C.cyan}18`,
                border: `1.5px solid ${C.cyan}66`,
                fontFamily: FC31_BANGLA,
                fontSize: 28,
                fontWeight: 700,
                color: C.cyan,
                textAlign: "center",
              }}
            >
              ✓ LLM ব্যবহারের সঠিক নির্দেশনা তৈরি করে
            </div>
          </CodeWindow>
        </div>
      </div>
    </SceneShell>
  );
};

import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, FC31_DISPLAY, FC31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  DevBadge,
  FlowConnector,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S05ExecuteAndReturn: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(5); // 180 frames (6.00s)

  // Audio sync beats:
  // 0.00s - 2.00s (f0..60): "তোমার Application Function Execute করে"
  // 2.00s - 4.05s (f60..121): "API থেকে Data আনবে।"
  // 4.05s - 6.00s (f121..180): "Result আবার LLM-কে পাঠাবে।"
  const appS = springAt(frame, fps, 6, PUNCH);
  const apiS = springAt(frame, fps, 56, SNAPPY);
  const llmReturnS = springAt(frame, fps, 121, PUNCH);

  return (
    <SceneShell duration={dur} direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={18} enabled={sfx} />
      <Sfx name="pop" at={58} enabled={sfx} />
      <Sfx name="chime" at={122} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <DevBadge label="STEP 3 • EXECUTE & RETURN" accent={C.cyan} delay={2} />

        {/* Stage 1: Your Application Executes Function */}
        <Card
          accent={C.cyan}
          delay={6}
          highlighted={frame < 58}
          style={{
            opacity: appS,
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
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
                fontFamily: FC31_DISPLAY,
                fontSize: 32,
                fontWeight: 800,
                color: C.text,
              }}
            >
              Your <span style={{ color: C.cyan }}>Application</span>
            </span>
            <span
              style={{
                fontFamily: FC31_MONO,
                fontSize: 19,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.cyan}22`,
                border: `1.5px solid ${C.cyan}`,
                color: C.cyan,
              }}
            >
              Function Execute ⚡
            </span>
          </div>
          <div
            style={{
              fontFamily: FC31_MONO,
              fontSize: 34,
              fontWeight: 700,
              color: C.text,
              padding: "10px 14px",
              borderRadius: 14,
              background: "rgba(5, 9, 22, 0.88)",
            }}
          >
            get_weather({"{"} <span style={{ color: C.cyan }}>city</span>:{" "}
            <span style={{ color: C.green }}>&quot;Dhaka&quot;</span> {"}"})
          </div>
        </Card>

        <FlowConnector
          height={38}
          color={C.cyan}
          fromFrame={46}
          label="FETCH API DATA"
        />

        {/* Stage 2: API returns real Data */}
        <Card
          accent={C.green}
          delay={56}
          highlighted={frame >= 58 && frame < 121}
          style={{
            opacity: apiS,
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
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
                fontFamily: FC31_DISPLAY,
                fontSize: 30,
                fontWeight: 800,
                color: C.text,
              }}
            >
              Weather <span style={{ color: C.green }}>API</span> →{" "}
              <span style={{ color: C.cyan }}>Data</span>
            </span>
            <span
              style={{
                fontFamily: FC31_MONO,
                fontSize: 19,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.green}22`,
                border: `1.5px solid ${C.green}`,
                color: C.green,
              }}
            >
              200 OK
            </span>
          </div>
          <div
            style={{
              fontFamily: FC31_MONO,
              fontSize: 34,
              fontWeight: 700,
              color: C.green,
              padding: "10px 14px",
              borderRadius: 14,
              background: "rgba(5, 9, 22, 0.88)",
            }}
          >
            {"{"} &quot;temp&quot;: &quot;31°C&quot;, &quot;sky&quot;: &quot;Clear&quot; {"}"}
          </div>
        </Card>

        <FlowConnector
          height={38}
          color={C.purple}
          fromFrame={112}
          label="SEND RESULT → LLM"
        />

        {/* Stage 3 (4.05s - 6.00s): Result sent back to LLM */}
        <Card
          accent={C.purple}
          delay={121}
          highlighted={frame >= 121}
          style={{
            opacity: llmReturnS,
            padding: "18px 22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: FC31_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.purple,
              }}
            >
              RETURN TO MODEL
            </span>
            <span
              style={{
                fontFamily: FC31_MONO,
                fontSize: 34,
                fontWeight: 800,
                color: C.text,
              }}
            >
              Result ──▶ <span style={{ color: C.cyan }}>LLM</span>
            </span>
          </div>
          <span
            style={{
              fontFamily: FC31_MONO,
              fontSize: 22,
              fontWeight: 800,
              padding: "8px 16px",
              borderRadius: 16,
              background: `${C.purple}26`,
              border: `2px solid ${C.purple}`,
              color: C.text,
            }}
          >
            ✓ DELIVERED
          </span>
        </Card>
      </div>
    </SceneShell>
  );
};

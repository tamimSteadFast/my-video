import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, FC31_BANGLA, FC31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  CodeWindow,
  DevBadge,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S04BuildArguments: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(4); // 202 frames (6.73s)

  // Audio sync beats:
  // 0.00s - 2.90s (f0..87): "এরপর Model প্রয়োজনীয় Arguments তৈরি করে।"
  // 2.90s - 5.00s (f87..150): "যেমন city Dhaka।"
  // 5.00s - 6.73s (f150..202): "কিন্তু এখানেই কাজ শেষ নয়!" (Open-loop warning!)
  const argsBlockS = springAt(frame, fps, 24, SNAPPY);
  const showCityDhaka = frame >= 84;
  const cityS = springAt(frame, fps, 85, PUNCH);
  const showOpenLoop = frame >= 148;
  const cliffS = springAt(frame, fps, 149, PUNCH);
  const shakeX =
    frame >= 150 && frame < 162 ? Math.sin((frame - 150) * 2.5) * 6 : 0;

  return (
    <SceneShell duration={dur} direction="zoom">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={24} enabled={sfx} />
      <Sfx name="pop" at={86} enabled={sfx} />
      <Sfx name="pop" at={149} enabled={sfx} />
      <Sfx name="riser" at={168} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge label="STEP 2 • MODEL ARGUMENTS" accent={C.cyan} delay={2} />

        {/* Beat 1 & 2: Model generates Arguments JSON: { "city": "Dhaka" } */}
        <CodeWindow
          filename="model_tool_call.json"
          statusLabel={showCityDhaka ? "ARGUMENTS READY" : "BUILDING ARGS"}
          statusColor={showCityDhaka ? C.cyan : C.purple}
          accent={C.purple}
          delay={6}
        >
          <div
            style={{
              fontFamily: FC31_MONO,
              fontSize: 35,
              lineHeight: 1.44,
              color: C.text,
            }}
          >
            <div>
              <span style={{ color: C.muted }}>&quot;name&quot;:</span>{" "}
              <span style={{ color: C.cyan }}>&quot;get_weather&quot;</span>,
            </div>

            <div
              style={{
                marginTop: 10,
                opacity: argsBlockS,
                transform: `translateX(${(1 - argsBlockS) * 18}px)`,
                padding: "16px 18px",
                borderRadius: 18,
                background: "rgba(168, 85, 247, 0.12)",
                border: `2px solid ${showCityDhaka ? C.cyan : C.purple}`,
                boxShadow: showCityDhaka
                  ? `0 0 28px ${C.cyan}38`
                  : `0 0 20px ${C.purple}28`,
              }}
            >
              <div style={{ color: C.purple, fontWeight: 700 }}>
                &quot;Arguments&quot;: {"{"}
              </div>

              {showCityDhaka ? (
                <div
                  style={{
                    opacity: cityS,
                    transform: `scale(${0.9 + cityS * 0.1})`,
                    margin: "10px 0",
                    padding: "10px 16px",
                    borderRadius: 14,
                    background: "rgba(34, 211, 238, 0.18)",
                    border: `2px solid ${C.cyan}`,
                    fontSize: 38,
                    fontWeight: 800,
                  }}
                >
                  <span style={{ color: C.cyan }}>&quot;city&quot;</span>:{" "}
                  <span style={{ color: C.green }}>&quot;Dhaka&quot;</span>
                </div>
              ) : (
                <div
                  style={{
                    margin: "10px 0",
                    color: C.muted,
                    fontSize: 34,
                  }}
                >
                  &nbsp;&nbsp;...generating...
                </div>
              )}

              <div style={{ color: C.purple, fontWeight: 700 }}>{"}"}</div>
            </div>
          </div>
        </CodeWindow>

        {/* Beat 3 (5.00s): Open-loop warning cliffhanger ("কিন্তু এখানেই কাজ শেষ নয়!") */}
        {showOpenLoop ? (
          <div
            style={{
              opacity: cliffS,
              transform: `translate3d(${shakeX}px, ${(1 - cliffS) * 18}px, 0) scale(${
                0.92 + cliffS * 0.08
              })`,
              padding: "20px 22px",
              borderRadius: 24,
              background: "rgba(250, 204, 21, 0.14)",
              border: `2.5px solid ${C.yellow}`,
              boxShadow: `0 0 36px ${C.yellow}33, 0 16px 40px rgba(0,0,0,0.6)`,
              display: "flex",
              flexDirection: "column",
              gap: 10,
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
                  fontSize: 22,
                  fontWeight: 800,
                  color: C.yellow,
                  letterSpacing: 1.5,
                }}
              >
                ⚠ WAIT — OPEN LOOP!
              </span>
              <span
                style={{
                  fontFamily: FC31_MONO,
                  fontSize: 20,
                  fontWeight: 700,
                  color: C.text,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: "rgba(5,9,22,0.8)",
                  border: `1.5px solid ${C.yellow}88`,
                }}
              >
                Model ≠ Executor
              </span>
            </div>

            <div
              style={{
                fontFamily: FC31_BANGLA,
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.3,
                color: C.text,
              }}
            >
              <span style={{ color: C.yellow }}>কিন্তু এখানেই কাজ শেষ নয়!</span>{" "}
              Model নিজে API চালায় না →
            </div>
          </div>
        ) : null}
      </div>
    </SceneShell>
  );
};

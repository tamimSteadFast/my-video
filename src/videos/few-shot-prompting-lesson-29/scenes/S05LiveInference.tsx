import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FS29_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { CodeWindow, DevBadge, PUNCH, SceneShell, springAt } from "../ui";

export const S05LiveInference: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(5);

  // Exact audio beats:
  // 0.00 - 1.52s (f0..46): "এখন নতুন feedback দিলে"
  // 1.52 - 3.85s (f46..115): "AI আগের examples অনুসরণ করে"
  // 3.85 - 6.32s (f115..190): "Positive অথবা Negative output দিতে পারে।"
  const isScanning = frame >= 46 && frame < 115;
  const outputReady = frame >= 115;

  const newInputS = springAt(frame, fps, 4, PUNCH);
  const outS = springAt(frame, fps, 115, PUNCH);

  const scanY = interpolate(frame, [46, 112], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell duration={dur} direction="zoom">
      <Sfx name="click" at={4} enabled={sfx} />
      <Sfx name="whoosh" at={46} enabled={sfx} />
      <Sfx name="chime" at={115} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge
          label={
            outputReady
              ? "OUTPUT READY ✓"
              : isScanning
                ? "MATCHING EXAMPLES..."
                : "NEW FEEDBACK"
          }
          accent={outputReady ? C.cyan : C.purple}
          delay={0}
        />

        {/* Match-cut prompt window */}
        <CodeWindow
          filename="few_shot_prompt.txt"
          statusLabel={outputReady ? "CLASSIFIED" : "RUNNING"}
          statusColor={outputReady ? C.cyan : C.purple}
          accent={outputReady ? C.cyan : C.purple}
          delay={0}
        >
          {/* Prior examples context box with animated scan beam */}
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              padding: "16px 18px",
              borderRadius: 16,
              background: isScanning
                ? "rgba(168, 85, 247, 0.14)"
                : "rgba(255,255,255,0.04)",
              border: `2px solid ${isScanning ? C.purple : "rgba(255,255,255,0.12)"}`,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            {isScanning ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: `${scanY}%`,
                  height: 6,
                  background: `linear-gradient(90deg, transparent, ${C.cyan}, ${C.purple}, transparent)`,
                  boxShadow: `0 0 22px ${C.cyan}`,
                }}
              />
            ) : null}
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: isScanning ? C.purple : C.muted,
                letterSpacing: 1.4,
              }}
            >
              PREVIOUS EXAMPLES {isScanning ? "• SCANNING" : ""}
            </div>
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.text,
              }}
            >
              Amazing service → <span style={{ color: C.cyan }}>Positive</span>
            </div>
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.text,
              }}
            >
              Bad product → <span style={{ color: C.purple }}>Negative</span>
            </div>
          </div>

          {/* New feedback input */}
          <div
            style={{
              opacity: newInputS,
              transform: `translateY(${(1 - newInputS) * 20}px)`,
              padding: "18px 20px",
              borderRadius: 18,
              background: "rgba(34, 211, 238, 0.10)",
              border: `2px solid ${C.cyan}`,
            }}
          >
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.cyan,
                marginBottom: 8,
              }}
            >
              NEW FEEDBACK
            </div>
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 36,
                fontWeight: 700,
                color: C.text,
              }}
            >
              &quot;Fast delivery, loved it!&quot;
            </div>
          </div>

          {/* Output decision: Positive OR Negative */}
          <div
            style={{
              display: "flex",
              gap: 16,
              marginTop: 4,
              opacity: outputReady ? outS : 0.32,
              transform: `scale(${outputReady ? 0.94 + outS * 0.06 : 0.98})`,
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "20px 16px",
                borderRadius: 18,
                background: outputReady ? C.cyan : "rgba(34, 211, 238, 0.12)",
                border: `2px solid ${C.cyan}`,
                boxShadow: outputReady ? `0 0 34px ${C.cyan}66` : "none",
                textAlign: "center",
                fontFamily: FS29_MONO,
                fontSize: 36,
                fontWeight: 800,
                color: outputReady ? C.bg : C.cyan,
              }}
            >
              Positive ✓
            </div>
            <div
              style={{
                flex: 1,
                padding: "20px 16px",
                borderRadius: 18,
                background: "rgba(168, 85, 247, 0.12)",
                border: `2px solid ${C.purple}77`,
                textAlign: "center",
                fontFamily: FS29_MONO,
                fontSize: 36,
                fontWeight: 800,
                color: C.purple,
                opacity: outputReady ? 0.55 : 0.9,
              }}
            >
              Negative
            </div>
          </div>
        </CodeWindow>
      </div>
    </SceneShell>
  );
};

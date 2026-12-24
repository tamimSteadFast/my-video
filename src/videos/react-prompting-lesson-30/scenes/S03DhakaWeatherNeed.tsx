import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RA30_BANGLA, RA30_MONO, sceneDur } from "../config";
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

export const S03DhakaWeatherNeed: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(3); // 156 frames (5.21s)

  // Exact audio beats:
  // 0.00 - 2.02s (f0..61): "ধরুন, ঢাকার Weather জানতে চান।"
  // 2.02 - 5.21s (f61..156): "AI প্রথমে বুঝবে, তার Live Weather Data প্রয়োজন।"
  const showThought = frame >= 58;
  const needLock = frame >= 102; // 3.40s -> "Live Weather Data প্রয়োজন"
  const needS = springAt(frame, fps, 102, PUNCH);
  const staleS = springAt(frame, fps, 62, SNAPPY);

  const radarPulse = interpolate(frame % 24, [0, 12, 23], [0.55, 1, 0.55]);

  return (
    <SceneShell duration={dur} direction="up">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={10} enabled={sfx} />
      <Sfx name="click" at={60} enabled={sfx} />
      <Sfx name="chime" at={102} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge label="REAL EXAMPLE" accent={C.cyan} delay={0} />

        {/* User Query UI Mockup */}
        <CodeWindow
          filename="prompt.chat"
          statusLabel="DHAKA, BD"
          statusColor={C.cyan}
          accent={C.cyan}
          delay={4}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: RA30_BANGLA,
                fontSize: 40,
                fontWeight: 700,
                color: C.text,
                lineHeight: 1.3,
              }}
            >
              &ldquo;ঢাকার <span style={{ color: C.cyan }}>Weather</span>{" "}
              কেমন?&rdquo;
            </div>
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 18,
                background: `${C.cyan}20`,
                border: `2px solid ${C.cyan}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 34,
                flexShrink: 0,
                boxShadow: `0 0 ${16 * radarPulse}px ${C.cyan}88`,
              }}
            >
              ⛅
            </div>
          </div>
        </CodeWindow>

        <FlowConnector
          height={54}
          color={needLock ? C.cyan : C.purple}
          fromFrame={50}
          label="STEP 1: REASON"
        />

        {/* AI Reasoning Log */}
        {showThought && (
          <CodeWindow
            filename="agent_thought.log"
            statusLabel={needLock ? "NEED LIVE DATA" : "CHECKING"}
            statusColor={needLock ? C.cyan : C.purple}
            accent={needLock ? C.cyan : C.purple}
            delay={58}
          >
            <div
              style={{
                opacity: staleS,
                transform: `translateY(${(1 - staleS) * 14}px)`,
                padding: "14px 18px",
                borderRadius: 16,
                background: "rgba(251, 113, 133, 0.12)",
                border: `1.5px solid ${C.red}66`,
                fontFamily: RA30_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.red,
                lineHeight: 1.35,
              }}
            >
              ✕ Training data = Outdated
            </div>

            {needLock && (
              <div
                style={{
                  opacity: needS,
                  transform: `scale(${0.92 + needS * 0.08})`,
                  padding: "16px 20px",
                  borderRadius: 18,
                  background: `${C.cyan}1E`,
                  border: `2px solid ${C.cyan}`,
                  boxShadow: `0 0 28px ${C.cyan}40`,
                  fontFamily: RA30_MONO,
                  fontSize: 35,
                  fontWeight: 700,
                  color: C.text,
                  lineHeight: 1.38,
                }}
              >
                <span style={{ color: C.cyan }}>✓ Need:</span> Live Weather
                Data
              </div>
            )}
          </CodeWindow>
        )}

        {/* Next-step radar callout */}
        {needLock && (
          <Card accent={C.purple} delay={116} highlighted>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: RA30_MONO,
                fontSize: 30,
                fontWeight: 700,
                color: C.text,
              }}
            >
              <span>Next → Call Weather API</span>
              <span style={{ color: C.purple }}>⚡</span>
            </div>
          </Card>
        )}
      </div>
    </SceneShell>
  );
};

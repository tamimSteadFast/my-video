import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, FS29_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  CodeWindow,
  DevBadge,
  PUNCH,
  SceneShell,
  SectionTitle,
  springAt,
} from "../ui";

export const S04FeedbackExamples: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(4);

  // Exact audio beats:
  // 0.00 - 2.83s (f0..85): "ধরো, customer feedback classify করবে।"
  // 2.83 - 5.35s (f85..160): "Amazing service মানে Positive,"
  // 5.35 - 7.62s (f160..228): "আর Bad product মানে Negative।"
  const taskFocus = frame < 85;
  const ex1Focus = frame >= 85 && frame < 160;
  const ex2Focus = frame >= 160;

  const ex1S = springAt(frame, fps, 84, PUNCH);
  const ex2S = springAt(frame, fps, 159, PUNCH);

  return (
    <SceneShell duration={dur} direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={85} enabled={sfx} />
      <Sfx name="pop" at={160} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge label="LIVE PROMPT EXAMPLE" accent={C.cyan} delay={0} />
        <SectionTitle size={48} delay={2}>
          Customer Feedback{" "}
          <span style={{ color: C.cyan }}>Classifier</span>
        </SectionTitle>

        {/* Zoomed phone-readable prompt editor (>= 34px mono) */}
        <CodeWindow
          filename="few_shot_prompt.txt"
          statusLabel="2-SHOT"
          statusColor={C.purple}
          accent={ex2Focus ? C.purple : C.cyan}
          delay={6}
          style={{ marginTop: 6 }}
        >
          {/* Task Line */}
          <div
            style={{
              padding: "16px 18px",
              borderRadius: 16,
              background: taskFocus
                ? "rgba(34, 211, 238, 0.14)"
                : "rgba(255,255,255,0.03)",
              border: `2px solid ${taskFocus ? C.cyan : "rgba(255,255,255,0.08)"}`,
              transition: "all 0.2s",
            }}
          >
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.cyan,
                marginBottom: 6,
              }}
            >
              INSTRUCTION
            </div>
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 35,
                fontWeight: 700,
                color: C.text,
                lineHeight: 1.35,
              }}
            >
              Classify customer feedback:
            </div>
          </div>

          {/* Example 1: Amazing service -> Positive */}
          <div
            style={{
              opacity: ex1S,
              transform: `translateY(${(1 - ex1S) * 24}px) scale(${
                ex1Focus ? 1.02 : 0.99
              })`,
              padding: "18px 20px",
              borderRadius: 18,
              background: ex1Focus
                ? "rgba(34, 211, 238, 0.16)"
                : "rgba(34, 211, 238, 0.06)",
              border: `2px solid ${ex1Focus ? C.cyan : `${C.cyan}44`}`,
              boxShadow: ex1Focus ? `0 0 30px ${C.cyan}30` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 36,
                fontWeight: 700,
                color: C.text,
              }}
            >
              &quot;Amazing service&quot;
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  fontFamily: FS29_MONO,
                  fontSize: 34,
                  color: C.cyan,
                  fontWeight: 700,
                }}
              >
                →
              </span>
              <span
                style={{
                  fontFamily: FS29_MONO,
                  fontSize: 36,
                  fontWeight: 800,
                  color: C.bg,
                  background: C.cyan,
                  padding: "6px 20px",
                  borderRadius: 12,
                  boxShadow: `0 0 22px ${C.cyan}66`,
                }}
              >
                Positive
              </span>
            </div>
          </div>

          {/* Example 2: Bad product -> Negative */}
          <div
            style={{
              opacity: ex2S,
              transform: `translateY(${(1 - ex2S) * 24}px) scale(${
                ex2Focus ? 1.02 : 0.99
              })`,
              padding: "18px 20px",
              borderRadius: 18,
              background: ex2Focus
                ? "rgba(168, 85, 247, 0.18)"
                : "rgba(168, 85, 247, 0.06)",
              border: `2px solid ${ex2Focus ? C.purple : `${C.purple}44`}`,
              boxShadow: ex2Focus ? `0 0 30px ${C.purple}38` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 36,
                fontWeight: 700,
                color: C.text,
              }}
            >
              &quot;Bad product&quot;
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  fontFamily: FS29_MONO,
                  fontSize: 34,
                  color: C.purple,
                  fontWeight: 700,
                }}
              >
                →
              </span>
              <span
                style={{
                  fontFamily: FS29_MONO,
                  fontSize: 36,
                  fontWeight: 800,
                  color: C.text,
                  background: C.purple,
                  padding: "6px 20px",
                  borderRadius: 12,
                  boxShadow: `0 0 22px ${C.purple}66`,
                }}
              >
                Negative
              </span>
            </div>
          </div>
        </CodeWindow>
      </div>
    </SceneShell>
  );
};

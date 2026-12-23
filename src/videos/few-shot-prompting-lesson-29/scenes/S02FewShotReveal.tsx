import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FS29_DISPLAY, FS29_MONO, sceneDur } from "../config";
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

export const S02FewShotReveal: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(2);

  // Beat 1 (0.0 - 1.77s): "এর নাম Few-Shot Prompting।"
  const heroS = springAt(frame, fps, 2, PUNCH);
  const barWidth = interpolate(frame, [8, 28], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (1.77s = f53): "এখানে AI-কে instruction দেওয়ার পাশাপাশি"
  const step1Active = frame >= 52 && frame < 142;
  // Beat 3 (4.78s = f143): "কয়েকটি সঠিক example দেখানো হয়।"
  const step2Active = frame >= 142;

  const ex1 = springAt(frame, fps, 150, SNAPPY);
  const ex2 = springAt(frame, fps, 166, SNAPPY);

  return (
    <SceneShell duration={dur} direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={52} enabled={sfx} />
      <Sfx name="chime" at={142} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge label="THE TECHNIQUE" accent={C.cyan} delay={0} />

        {/* Big kinetic title reveal */}
        <div
          style={{
            opacity: heroS,
            transform: `translateY(${(1 - heroS) * 26}px) scale(${0.92 + heroS * 0.08})`,
          }}
        >
          <div
            style={{
              fontFamily: FS29_DISPLAY,
              fontWeight: 800,
              fontSize: 68,
              lineHeight: 1.06,
              letterSpacing: -1.5,
              background: `linear-gradient(95deg, ${C.text} 15%, ${C.cyan} 60%, ${C.purple} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Few-Shot
            <br />
            Prompting
          </div>
          <div
            style={{
              marginTop: 12,
              height: 6,
              width: `${barWidth}%`,
              maxWidth: 420,
              borderRadius: 999,
              background: `linear-gradient(90deg, ${C.cyan}, ${C.purple})`,
              boxShadow: `0 0 18px ${C.cyan}88`,
            }}
          />
        </div>

        {/* Step 1: Instruction */}
        <Card
          accent={C.cyan}
          delay={50}
          highlighted={step1Active}
          style={{ marginTop: 10 }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <span
              style={{
                fontFamily: FS29_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 1.5,
              }}
            >
              STEP 01 • INSTRUCTION
            </span>
            <span
              style={{
                fontFamily: FS29_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.text,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.cyan}26`,
              }}
            >
              TASK
            </span>
          </div>
          <div
            style={{
              fontFamily: FS29_MONO,
              fontSize: 36,
              fontWeight: 700,
              color: C.text,
              lineHeight: 1.35,
            }}
          >
            &quot;Classify the feedback&quot;
          </div>
        </Card>

        {/* Animated + connector */}
        <FlowConnector
          height={54}
          color={C.purple}
          fromFrame={136}
          label="+ EXAMPLES"
        />

        {/* Step 2: Correct Examples */}
        <Card accent={C.purple} delay={140} highlighted={step2Active}>
          <div
            style={{
              fontFamily: FS29_MONO,
              fontSize: 22,
              fontWeight: 700,
              color: C.purple,
              letterSpacing: 1.5,
              marginBottom: 14,
            }}
          >
            STEP 02 • CORRECT EXAMPLES
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                opacity: ex1,
                transform: `translateX(${(1 - ex1) * 28}px)`,
                padding: "12px 16px",
                borderRadius: 14,
                background: "rgba(34, 211, 238, 0.12)",
                border: `1.5px solid ${C.cyan}66`,
                fontFamily: FS29_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.text,
              }}
            >
              <span style={{ color: C.cyan }}>✓</span> Example 1: Input → Output
            </div>
            <div
              style={{
                opacity: ex2,
                transform: `translateX(${(1 - ex2) * 28}px)`,
                padding: "12px 16px",
                borderRadius: 14,
                background: "rgba(168, 85, 247, 0.14)",
                border: `1.5px solid ${C.purple}77`,
                fontFamily: FS29_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.text,
              }}
            >
              <span style={{ color: C.purple }}>✓</span> Example 2: Input → Output
            </div>
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

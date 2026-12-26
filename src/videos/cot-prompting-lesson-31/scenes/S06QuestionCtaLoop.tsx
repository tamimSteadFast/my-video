import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, COT31_BANGLA, COT31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { DevBadge, PUNCH, SceneShell, SNAPPY, springAt } from "../ui";

export const S06QuestionCtaLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(6); // 250 frames (8.31s)

  // Exact audio beats:
  // 0.00 - 4.50s (f0..135): "তুমিও কি AI-কে শুধু উত্তর নয়, ধাপে ধাপে সমাধান করতে বলো?"
  // 4.50 - 5.75s (f135..172): "কমেন্টে জানাও।"
  // 5.75 - 8.31s (f172..250): "এমন AI Engineering শিখতে Follow করো।"
  const qCardS = springAt(frame, fps, 4, PUNCH);
  const opt1S = springAt(frame, fps, 46, SNAPPY);
  const opt2S = springAt(frame, fps, 76, PUNCH);
  const commentS = springAt(frame, fps, 135, PUNCH);
  const followS = springAt(frame, fps, 174, PUNCH);

  // Seamless visual loop back to Frame 0 during final 0.65s (frames 230..250)
  const loopFade = interpolate(frame, [dur - 20, dur - 2], [1, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loopLift = interpolate(frame, [dur - 20, dur - 2], [0, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell duration={dur} seamlessLoopExit direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={8} enabled={sfx} />
      <Sfx name="click" at={76} enabled={sfx} />
      <Sfx name="pop" at={135} enabled={sfx} />
      <Sfx name="chime" at={174} enabled={sfx} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          opacity: loopFade,
          transform: `translateY(${loopLift}px)`,
        }}
      >
        <DevBadge label="YOUR TURN" accent={C.purple} delay={2} />

        {/* On-Screen Question directly from narration */}
        <div
          style={{
            opacity: qCardS,
            transform: `scale(${0.9 + qCardS * 0.1})`,
            padding: "28px 24px",
            borderRadius: 28,
            background:
              "linear-gradient(145deg, rgba(10, 18, 42, 0.94), rgba(24, 12, 52, 0.94))",
            border: `2.5px solid ${C.cyan}`,
            boxShadow: `0 0 42px ${C.cyan}33, 0 20px 50px rgba(0,0,0,0.65)`,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              fontFamily: COT31_BANGLA,
              fontWeight: 700,
              fontSize: 44,
              lineHeight: 1.32,
              color: C.text,
            }}
          >
            তুমিও কি AI-কে শুধু উত্তর নয়,{" "}
            <span style={{ color: C.cyan }}>ধাপে ধাপে</span> সমাধান করতে বলো?
          </div>

          {/* Two animated choice chips */}
          <div style={{ display: "flex", gap: 14 }}>
            <div
              style={{
                flex: 1,
                opacity: opt1S * (frame >= 76 ? 0.55 : 1),
                transform: `translateY(${(1 - opt1S) * 14}px)`,
                padding: "16px 14px",
                borderRadius: 18,
                background: "rgba(5, 9, 22, 0.85)",
                border: `1.5px solid ${C.red}88`,
                fontFamily: COT31_BANGLA,
                fontSize: 30,
                fontWeight: 700,
                color: C.red,
              }}
            >
              ✕ শুধু উত্তর
            </div>

            <div
              style={{
                flex: 1,
                opacity: opt2S,
                transform: `scale(${0.92 + opt2S * 0.08})`,
                padding: "16px 14px",
                borderRadius: 18,
                background: `${C.cyan}22`,
                border: `2px solid ${C.cyan}`,
                boxShadow: `0 0 26px ${C.cyan}44`,
                fontFamily: COT31_BANGLA,
                fontSize: 30,
                fontWeight: 700,
                color: C.cyan,
              }}
            >
              ✓ ধাপে ধাপে (CoT)
            </div>
          </div>
        </div>

        {/* Comment CTA pill (4.50s) */}
        <div
          style={{
            alignSelf: "center",
            opacity: commentS,
            transform: `scale(${0.86 + commentS * 0.14})`,
            padding: "14px 32px",
            borderRadius: 999,
            background: "rgba(10, 18, 40, 0.92)",
            border: `2px solid ${C.purple}`,
            boxShadow: `0 0 28px ${C.purple}55`,
            fontFamily: COT31_BANGLA,
            fontWeight: 700,
            fontSize: 34,
            color: C.text,
          }}
        >
          কমেন্টে জানাও 💬
        </div>

        {/* Follow CTA pill (5.75s) */}
        <div
          style={{
            alignSelf: "center",
            opacity: followS,
            transform: `scale(${0.86 + followS * 0.14})`,
            padding: "16px 38px",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${C.cyan}, ${C.purple})`,
            boxShadow: `0 0 36px ${C.cyan}66`,
            fontFamily: COT31_BANGLA,
            fontWeight: 700,
            fontSize: 36,
            color: C.bg,
          }}
        >
          Follow করো AI শিখি →
        </div>

        {/* Subtle topic tag for AI Engineering */}
        <div
          style={{
            textAlign: "center",
            opacity: followS,
            fontFamily: COT31_MONO,
            fontSize: 22,
            fontWeight: 700,
            color: C.muted,
            letterSpacing: 1.5,
          }}
        >
          AI ENGINEERING • CHAIN-OF-THOUGHT
        </div>
      </div>
    </SceneShell>
  );
};

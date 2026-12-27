import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FC31_BANGLA, FC31_DISPLAY, FC31_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, DevBadge, PUNCH, SceneShell, SNAPPY, springAt } from "../ui";

export const S06FinalAnswerCtaLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(6); // 213 frames (7.09s)

  // Exact audio beats:
  // 0.00s - 1.50s (f0..45): "LLM এবার উত্তর দেবে।" -> Verified final answer card
  // 1.50s - 2.25s (f45..68): "বুঝলে?" -> Narration question card pops & stays prominent through last 3s!
  // 2.25s - 5.05s (f68..151): "এমন AI Engineering শিখতে Follow করো।" -> Follow CTA button
  // 5.05s - 7.09s (f151..213, Last 3s = f123..213): "তোমার AI-ও শুধু কথা বলবে না!" -> Action badge + seamless loop to Frame 0
  const ansS = springAt(frame, fps, 5, PUNCH);
  const questionS = springAt(frame, fps, 45, PUNCH);
  const followS = springAt(frame, fps, 68, PUNCH);
  const punchlineS = springAt(frame, fps, 150, SNAPPY);

  // Seamless visual loop back to Frame 0 during final 0.53s (frames 197..212)
  const loopFade = interpolate(frame, [dur - 16, dur - 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loopLift = interpolate(frame, [dur - 17, dur - 2], [0, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell duration={dur} seamlessLoopExit direction="up">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="chime" at={10} enabled={sfx} />
      <Sfx name="pop" at={45} enabled={sfx} />
      <Sfx name="pop" at={68} enabled={sfx} />
      <Sfx name="chime" at={151} enabled={sfx} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          opacity: loopFade,
          transform: `translateY(${loopLift}px)`,
        }}
      >
        <DevBadge label="STEP 4 • FINAL LLM ANSWER" accent={C.green} delay={2} />

        {/* Beat 1: LLM Final Grounded Answer */}
        <Card
          accent={C.green}
          delay={5}
          highlighted={frame < 45}
          style={{
            opacity: ansS,
            padding: "20px 22px",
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
                fontSize: 20,
                fontWeight: 800,
                color: C.green,
                letterSpacing: 1.4,
              }}
            >
              ✓ LLM VERIFIED RESPONSE
            </span>
            <span
              style={{
                fontFamily: FC31_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: C.cyan,
              }}
            >
              31°C • Clear
            </span>
          </div>
          <div
            style={{
              fontFamily: FC31_BANGLA,
              fontSize: 36,
              fontWeight: 700,
              lineHeight: 1.28,
              color: C.text,
            }}
          >
            &ldquo;ঢাকায় এখন <span style={{ color: C.cyan }}>৩১°C</span>, আকাশ
            পরিষ্কার ☀️&rdquo;
          </div>
        </Card>

        {/* Beat 2 & Last 3s: On-screen Question directly from narration ("বুঝলে?") */}
        <div
          style={{
            opacity: questionS,
            transform: `scale(${0.9 + questionS * 0.1})`,
            padding: "22px 24px",
            borderRadius: 26,
            background:
              "linear-gradient(145deg, rgba(10, 18, 42, 0.94), rgba(24, 12, 52, 0.94))",
            border: `2.5px solid ${C.cyan}`,
            boxShadow: `0 0 38px ${C.cyan}33, 0 18px 46px rgba(0,0,0,0.65)`,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              fontFamily: FC31_BANGLA,
              fontWeight: 700,
              fontSize: 52,
              lineHeight: 1.15,
              color: C.cyan,
              textShadow: `0 0 24px ${C.cyan}66`,
            }}
          >
            বুঝলে?
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <div
              style={{
                flex: 1,
                padding: "12px 10px",
                borderRadius: 16,
                background: "rgba(5, 9, 22, 0.85)",
                border: `1.5px solid ${C.red}88`,
                fontFamily: FC31_BANGLA,
                fontSize: 27,
                fontWeight: 700,
                color: C.red,
              }}
            >
              ✕ শুধু কথা
            </div>
            <div
              style={{
                flex: 1.25,
                padding: "12px 10px",
                borderRadius: 16,
                background: `${C.cyan}22`,
                border: `2px solid ${C.cyan}`,
                fontFamily: FC31_DISPLAY,
                fontSize: 27,
                fontWeight: 800,
                color: C.cyan,
              }}
            >
              ✓ Function Calling
            </div>
          </div>
        </div>

        {/* Beat 3: Follow CTA ("এমন AI Engineering শিখতে Follow করো।") */}
        <div
          style={{
            alignSelf: "center",
            opacity: followS,
            transform: `scale(${0.86 + followS * 0.14})`,
            padding: "15px 36px",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${C.cyan}, ${C.purple})`,
            boxShadow: `0 0 36px ${C.cyan}66`,
            fontFamily: FC31_BANGLA,
            fontWeight: 700,
            fontSize: 35,
            color: C.bg,
          }}
        >
          Follow করো AI শিখি →
        </div>

        {/* Beat 4 (Last 2s): "তোমার AI-ও শুধু কথা বলবে না!" */}
        <div
          style={{
            opacity: punchlineS,
            transform: `translateY(${(1 - punchlineS) * 14}px)`,
            padding: "14px 20px",
            borderRadius: 20,
            background: "rgba(10, 18, 40, 0.92)",
            border: `2px solid ${C.purple}`,
            boxShadow: `0 0 26px ${C.purple}44`,
            textAlign: "center",
            fontFamily: FC31_BANGLA,
            fontWeight: 700,
            fontSize: 32,
            color: C.text,
          }}
        >
          ⚡ তোমার <span style={{ color: C.cyan }}>AI</span>-ও শুধু কথা বলবে না!
        </div>
      </div>
    </SceneShell>
  );
};

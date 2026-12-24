import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  RA30_BANGLA,
  RA30_DISPLAY,
  RA30_MONO,
  sceneDur,
} from "../config";
import { Sfx } from "../Sfx";
import { Card, DevBadge, PUNCH, SceneShell, SNAPPY, springAt } from "../ui";

export const S06PayoffQuestionLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(6); // 150 frames (5.00s)

  // Exact audio beats:
  // 0.00 - 1.40s (f0..42): "এটাই ReAct Prompting!"
  // 1.40 - 5.00s (f42..150): "এমন আরও AI Engineering শিখতে Follow করুন AI শিখি।"
  // Last ~3 seconds (f42..150): On-screen question from narration + Follow CTA + seamless loop to Frame 0!
  const showQuestion = frame >= 42;

  const payoffS = springAt(frame, fps, 2, PUNCH);
  const qSpring = springAt(frame, fps, 43, PUNCH);
  const pill1 = springAt(frame, fps, 58, SNAPPY);
  const pill2 = springAt(frame, fps, 68, SNAPPY);
  const pill3 = springAt(frame, fps, 78, SNAPPY);
  const followS = springAt(frame, fps, 94, PUNCH);

  // Seamless visual loop back to Frame 0 during final 0.55s (frames 132..150)
  const loopFade = interpolate(frame, [dur - 18, dur - 2], [1, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loopLift = interpolate(frame, [dur - 18, dur - 2], [0, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneShell duration={dur} seamlessLoopExit direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="chime" at={6} enabled={sfx} />
      <Sfx name="pop" at={43} enabled={sfx} />
      <Sfx name="chime" at={94} enabled={sfx} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 20,
          opacity: loopFade,
          transform: `translateY(${loopLift}px)`,
        }}
      >
        {!showQuestion ? (
          /* Beat 1 (0.00s - 1.40s): Bold "ReAct Prompting!" Payoff */
          <div
            style={{
              marginTop: 40,
              opacity: payoffS,
              transform: `scale(${0.88 + payoffS * 0.12})`,
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
          >
            <DevBadge label="KEY TAKEAWAY" accent={C.cyan} delay={0} />
            <Card accent={C.cyan} delay={2} highlighted>
              <div
                style={{
                  textAlign: "center",
                  padding: "16px 8px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    fontFamily: RA30_DISPLAY,
                    fontWeight: 800,
                    fontSize: 64,
                    lineHeight: 1.08,
                    color: C.text,
                  }}
                >
                  <span style={{ color: C.cyan }}>ReAct</span> Prompting
                </div>
                <div
                  style={{
                    fontFamily: RA30_MONO,
                    fontSize: 28,
                    fontWeight: 700,
                    color: C.purple,
                  }}
                >
                  Reason → Action → Observation
                </div>
              </div>
            </Card>
          </div>
        ) : (
          /* Beat 2-3 (Last ~3.5s): On-Screen Question from Narration + Follow CTA */
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              marginTop: 18,
              opacity: qSpring,
              transform: `scale(${0.9 + qSpring * 0.1})`,
            }}
          >
            <DevBadge label="AI ENGINEERING" accent={C.purple} delay={42} />

            <div
              style={{
                padding: "30px 26px",
                borderRadius: 28,
                background:
                  "linear-gradient(145deg, rgba(10, 18, 42, 0.94), rgba(24, 12, 52, 0.94))",
                border: `2.5px solid ${C.cyan}`,
                boxShadow: `0 0 42px ${C.cyan}33, 0 20px 50px rgba(0,0,0,0.65)`,
                textAlign: "center",
              }}
            >
              {/* On-screen question directly echoing Scene 1 narration */}
              <div
                style={{
                  fontFamily: RA30_BANGLA,
                  fontWeight: 700,
                  fontSize: 48,
                  lineHeight: 1.3,
                  color: C.text,
                }}
              >
                AI শুধু উত্তর দেয়{" "}
                <span style={{ color: C.yellow }}>কেন?</span>
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: RA30_BANGLA,
                  fontWeight: 700,
                  fontSize: 34,
                  color: C.cyan,
                }}
              >
                ReAct + Tools দিয়ে কাজ করান!
              </div>

              {/* 3 fast capability chips */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: 12,
                  marginTop: 22,
                }}
              >
                {[
                  { label: "Reason", s: pill1, color: C.cyan },
                  { label: "External Tools", s: pill2, color: C.purple },
                  { label: "Real Results", s: pill3, color: C.cyan },
                ].map((item) => (
                  <span
                    key={item.label}
                    style={{
                      opacity: item.s,
                      transform: `translateY(${(1 - item.s) * 14}px)`,
                      fontFamily: RA30_MONO,
                      fontSize: 24,
                      fontWeight: 700,
                      color: item.color,
                      padding: "8px 18px",
                      borderRadius: 999,
                      background: `${item.color}1E`,
                      border: `1.5px solid ${item.color}77`,
                    }}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Follow CTA pill */}
            <div
              style={{
                alignSelf: "center",
                opacity: followS,
                transform: `scale(${0.86 + followS * 0.14})`,
                padding: "16px 36px",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${C.cyan}, ${C.purple})`,
                boxShadow: `0 0 36px ${C.cyan}66`,
                fontFamily: RA30_BANGLA,
                fontWeight: 700,
                fontSize: 36,
                color: C.bg,
              }}
            >
              Follow করুন AI শিখি →
            </div>
          </div>
        )}
      </div>
    </SceneShell>
  );
};

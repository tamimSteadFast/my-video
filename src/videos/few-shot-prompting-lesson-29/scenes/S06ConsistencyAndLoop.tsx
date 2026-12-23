import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FS29_BANGLA, FS29_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, DevBadge, PUNCH, SceneShell, SNAPPY, springAt } from "../ui";

export const S06ConsistencyAndLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(6); // 237 frames (7.89s)

  // Exact audio beats:
  // 0.00 - 2.80s (f0..84): "মনে রেখো, examples হতে হবে consistent।"
  // 2.80 - 6.22s (f84..186): "এবার বলো, তোমার application-এ কোথায় এটি ব্যবহার করবে?"
  // 6.22 - 7.89s (f186..237): "এমন আরও শিখতে Follow করো।"
  const showQuestion = frame >= 82;

  const qSpring = springAt(frame, fps, 84, PUNCH);
  const pill1 = springAt(frame, fps, 102, SNAPPY);
  const pill2 = springAt(frame, fps, 114, SNAPPY);
  const pill3 = springAt(frame, fps, 126, SNAPPY);
  const followS = springAt(frame, fps, 184, PUNCH);

  // Seamless visual loop back to Frame 0 during final 0.55s (frames 220..237)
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
      <Sfx name="pop" at={84} enabled={sfx} />
      <Sfx name="chime" at={184} enabled={sfx} />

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
          <>
            <DevBadge label="GOLDEN RULE" accent={C.cyan} delay={0} />

            {/* Consistent Format Card */}
            <Card accent={C.cyan} delay={4} highlighted>
              <div
                style={{
                  fontFamily: FS29_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: C.cyan,
                  letterSpacing: 1.5,
                  marginBottom: 14,
                }}
              >
                ✓ CONSISTENT EXAMPLES
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  fontFamily: FS29_MONO,
                  fontSize: 35,
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    background: `${C.cyan}1A`,
                    border: `1.5px solid ${C.cyan}66`,
                  }}
                >
                  Text → Positive
                </div>
                <div
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    background: `${C.cyan}1A`,
                    border: `1.5px solid ${C.cyan}66`,
                  }}
                >
                  Text → Negative
                </div>
              </div>
            </Card>

            {/* Crossed-out inconsistent format */}
            <Card accent={C.purple} delay={24} style={{ opacity: 0.72 }}>
              <div
                style={{
                  fontFamily: FS29_MONO,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.muted,
                  textDecoration: "line-through",
                }}
              >
                ✕ Mixed / Random Format
              </div>
            </Card>
          </>
        ) : (
          /* On-screen Question + Follow CTA (last ~5s into last 3s) */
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
            <DevBadge label="YOUR TURN" accent={C.purple} delay={84} />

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
              <div
                style={{
                  fontFamily: FS29_BANGLA,
                  fontWeight: 700,
                  fontSize: 48,
                  lineHeight: 1.32,
                  color: C.text,
                }}
              >
                তোমার{" "}
                <span style={{ color: C.cyan }}>application</span>-এ
                <br />
                কোথায় এটি ব্যবহার করবে?
              </div>

              {/* 3 fast use-case chips */}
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
                  { label: "Code Review", s: pill1, color: C.cyan },
                  { label: "Support Triage", s: pill2, color: C.purple },
                  { label: "Data Tagging", s: pill3, color: C.cyan },
                ].map((item) => (
                  <span
                    key={item.label}
                    style={{
                      opacity: item.s,
                      transform: `translateY(${(1 - item.s) * 14}px)`,
                      fontFamily: FS29_MONO,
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
                fontFamily: FS29_BANGLA,
                fontWeight: 700,
                fontSize: 36,
                color: C.bg,
              }}
            >
              আরও শিখতে Follow করো →
            </div>
          </div>
        )}
      </div>
    </SceneShell>
  );
};

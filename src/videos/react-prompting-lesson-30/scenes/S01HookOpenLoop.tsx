import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  HOOK_TEXT,
  RA30_BANGLA,
  RA30_MONO,
  sceneDur,
} from "../config";
import { Sfx } from "../Sfx";
import { CodeWindow, PUNCH, SceneShell, SNAPPY, springAt } from "../ui";

export const S01HookOpenLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(1); // 149 frames (4.98s)

  // Instant pattern interrupt: fast scale-in within first 0.43s (f0..13), NO slow fade-in
  const hookScale = interpolate(frame, [0, 9, 13], [0.84, 1.04, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (0.40s - 1.75s): Wrong code fix without tools + subtle error shake
  const shakeX =
    frame >= 22 && frame < 32 ? Math.sin((frame - 22) * 2.5) * 7 : 0;

  // Beat 3 (1.75s = f52): Pivot to "এবার তাকে দিয়ে বাইরের Tools ব্যবহার করে কাজ করিয়ে নিন!"
  const showToolsPivot = frame >= 52;
  const pivotS = springAt(frame, fps, 53, PUNCH);
  const tool1 = springAt(frame, fps, 60, SNAPPY);
  const tool2 = springAt(frame, fps, 70, SNAPPY);
  const tool3 = springAt(frame, fps, 80, SNAPPY);

  // Beat 4 (3.45s = f104): Open-loop teaser bar ("HOW? -> ???")
  const loopS = springAt(frame, fps, 104, PUNCH);

  // Split HOOK_TEXT ("ChatGPT-কে code দিলে ভুল fix করে?") so "ভুল" is warning yellow
  const parts = HOOK_TEXT.split("ভুল");

  return (
    <SceneShell duration={dur} instantEnter direction="left">
      <Sfx name="pop" at={2} enabled={sfx} />
      <Sfx name="click" at={20} enabled={sfx} />
      <Sfx name="pop" at={53} enabled={sfx} />
      <Sfx name="click" at={70} enabled={sfx} />
      <Sfx name="riser" at={102} enabled={sfx} />

      {/* HOOK TEXT — top safe zone, huge, instant pattern interrupt */}
      <div
        style={{
          transform: `scale(${hookScale})`,
          transformOrigin: "center top",
          textAlign: "center",
          marginBottom: 24,
          padding: "16px 18px",
          borderRadius: 24,
          background: "rgba(5, 9, 22, 0.80)",
          border: "2px solid rgba(250, 204, 21, 0.48)",
          boxShadow: "0 18px 46px rgba(0,0,0,0.68)",
        }}
      >
        <div
          style={{
            fontFamily: RA30_BANGLA,
            fontWeight: 700,
            fontSize: 58,
            lineHeight: 1.22,
            color: C.text,
            textShadow: "0 6px 24px rgba(0,0,0,0.85)",
          }}
        >
          {parts[0]}
          <span
            style={{
              color: C.yellow,
              textShadow: `0 0 26px ${C.yellow}88, 0 4px 16px rgba(0,0,0,0.9)`,
            }}
          >
            ভুল
          </span>
          {parts[1]}
        </div>
      </div>

      {!showToolsPivot ? (
        /* Beat 1-2 (0.00s - 1.75s): Blind text-only AI guessing wrong fix */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            transform: `translateX(${shakeX}px)`,
          }}
        >
          <CodeWindow
            filename="debug.ts"
            statusLabel="TEXT ONLY"
            statusColor={C.yellow}
            accent={C.red}
            delay={10}
          >
            <div
              style={{
                fontFamily: RA30_MONO,
                fontSize: 34,
                lineHeight: 1.42,
                color: C.muted,
              }}
            >
              <span style={{ color: C.cyan }}>AI:</span>{" "}
              <span style={{ color: C.text }}>&quot;Try changing line 42&quot;</span>
            </div>
            <div
              style={{
                padding: "14px 18px",
                borderRadius: 16,
                background: "rgba(251, 113, 133, 0.14)",
                border: `1.5px solid ${C.red}88`,
                fontFamily: RA30_MONO,
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.38,
                color: C.yellow,
              }}
            >
              ✕ Guessed Fix — No Tools!
            </div>
          </CodeWindow>
        </div>
      ) : (
        /* Beat 3-4 (1.75s - 4.98s): External Tools Unlock + Open Loop */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: pivotS,
            transform: `translateY(${(1 - pivotS) * 20}px)`,
          }}
        >
          <div
            style={{
              padding: "24px 22px",
              borderRadius: 26,
              background:
                "linear-gradient(145deg, rgba(10, 20, 48, 0.94), rgba(22, 12, 48, 0.94))",
              border: `2px solid ${C.cyan}`,
              boxShadow: `0 0 40px ${C.cyan}33, 0 18px 46px rgba(0,0,0,0.65)`,
              display: "flex",
              flexDirection: "column",
              gap: 18,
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
                  fontFamily: RA30_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: C.cyan,
                }}
              >
                AI + EXTERNAL TOOLS
              </span>
              <span
                style={{
                  fontFamily: RA30_MONO,
                  fontSize: 20,
                  fontWeight: 700,
                  color: C.green,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: `${C.green}22`,
                  border: `1.5px solid ${C.green}88`,
                }}
              >
                ACTIVE
              </span>
            </div>

            {/* 3 External Tool chips popping in rhythmically */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                {
                  name: "Weather API",
                  tag: "LIVE DATA",
                  s: tool1,
                  color: C.cyan,
                },
                {
                  name: "Code Runner",
                  tag: "EXECUTE",
                  s: tool2,
                  color: C.purple,
                },
                {
                  name: "Web Search",
                  tag: "VERIFY",
                  s: tool3,
                  color: C.cyan,
                },
              ].map((t) => (
                <div
                  key={t.name}
                  style={{
                    opacity: t.s,
                    transform: `translateX(${(1 - t.s) * 28}px)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 20px",
                    borderRadius: 18,
                    background: "rgba(5, 9, 22, 0.85)",
                    border: `1.5px solid ${t.color}77`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: RA30_MONO,
                      fontSize: 34,
                      fontWeight: 700,
                      color: C.text,
                    }}
                  >
                    ⚡ {t.name}
                  </span>
                  <span
                    style={{
                      fontFamily: RA30_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: t.color,
                    }}
                  >
                    {t.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Open-loop teaser bar */}
          <div
            style={{
              opacity: loopS,
              transform: `scale(${0.9 + loopS * 0.1})`,
              padding: "18px 24px",
              borderRadius: 22,
              background: "rgba(10, 18, 40, 0.92)",
              border: `2px solid ${C.purple}`,
              boxShadow: `0 0 32px ${C.purple}44`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: RA30_BANGLA,
                fontSize: 32,
                fontWeight: 700,
                color: C.text,
              }}
            >
              কোন technique দিয়ে?
            </span>
            <span
              style={{
                fontFamily: RA30_MONO,
                fontSize: 40,
                fontWeight: 800,
                color: C.cyan,
                letterSpacing: 3,
              }}
            >
              ??? →
            </span>
          </div>
        </div>
      )}
    </SceneShell>
  );
};

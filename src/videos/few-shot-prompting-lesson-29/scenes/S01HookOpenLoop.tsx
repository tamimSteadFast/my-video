import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FS29_BANGLA, FS29_MONO, HOOK_TEXT, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { CodeWindow, PUNCH, SceneShell, SNAPPY, springAt } from "../ui";

export const S01HookOpenLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(1);

  // Fast scale-in within first 0.4s (frames 0..12) — NO slow fade-in
  const hookScale = interpolate(frame, [0, 9, 13], [0.84, 1.04, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 2 (0.53s): Wrong code fix card pops in
  const showOpenLoop = frame >= 115; // 3.83s -> "তাহলে একটা technique তোমার কাজে আসবে।"
  const loopSpring = springAt(frame, fps, 117, PUNCH);

  // Beat 3 (2.1s): Repeated instruction retries escalate
  const retry2 = springAt(frame, fps, 60, SNAPPY);
  const retry3 = springAt(frame, fps, 86, SNAPPY);

  // Subtle warning shake on error hit
  const shakeX =
    frame >= 24 && frame < 34 ? Math.sin((frame - 24) * 2.4) * 7 : 0;

  // Split HOOK_TEXT ("ChatGPT-কে code দিলে ভুল fix করে?") so "ভুল" is highlighted in warning yellow
  const parts = HOOK_TEXT.split("ভুল");

  return (
    <SceneShell duration={dur} instantEnter direction="left">
      <Sfx name="pop" at={2} enabled={sfx} />
      <Sfx name="click" at={22} enabled={sfx} />
      <Sfx name="click" at={60} enabled={sfx} />
      <Sfx name="riser" at={112} enabled={sfx} />

      {/* HOOK TEXT — top safe zone, huge, instant pattern interrupt */}
      <div
        style={{
          transform: `scale(${hookScale})`,
          transformOrigin: "center top",
          textAlign: "center",
          marginBottom: 28,
          padding: "16px 18px",
          borderRadius: 24,
          background: "rgba(5, 9, 22, 0.78)",
          border: `2px solid rgba(250, 204, 21, 0.45)`,
          boxShadow: "0 18px 46px rgba(0,0,0,0.65)",
        }}
      >
        <div
          style={{
            fontFamily: FS29_BANGLA,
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

      {/* Main dynamic visual stage */}
      {!showOpenLoop ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            transform: `translateX(${shakeX}px)`,
          }}
        >
          {/* Zoomed phone-readable code fix failure (35px mono) */}
          <CodeWindow
            filename="fix_bug.ts"
            statusLabel="WRONG FIX"
            statusColor={C.yellow}
            accent={C.red}
            delay={12}
          >
            <div
              style={{
                fontFamily: FS29_MONO,
                fontSize: 34,
                lineHeight: 1.45,
                color: C.muted,
              }}
            >
              <span style={{ color: C.cyan }}>Prompt:</span>{" "}
              <span style={{ color: C.text }}>&quot;Fix auth bug&quot;</span>
            </div>
            <div
              style={{
                padding: "14px 18px",
                borderRadius: 16,
                background: "rgba(251, 113, 133, 0.14)",
                border: `1.5px solid ${C.red}88`,
                fontFamily: FS29_MONO,
                fontSize: 34,
                fontWeight: 700,
                lineHeight: 1.4,
                color: C.yellow,
              }}
            >
              ✕ Output: Broke login logic!
            </div>
          </CodeWindow>

          {/* Escalating repeated instructions (2.0s - 3.8s) */}
          <div style={{ display: "flex", gap: 16 }}>
            <div
              style={{
                flex: 1,
                opacity: retry2,
                transform: `translateY(${(1 - retry2) * 20}px)`,
                padding: "16px 18px",
                borderRadius: 20,
                background: C.card,
                border: `1.5px solid ${C.purple}66`,
                fontFamily: FS29_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.text,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 20, color: C.purple, marginBottom: 6 }}>
                RETRY #2
              </div>
              Instruction ✕
            </div>
            <div
              style={{
                flex: 1,
                opacity: retry3,
                transform: `translateY(${(1 - retry3) * 20}px)`,
                padding: "16px 18px",
                borderRadius: 20,
                background: C.card,
                border: `1.5px solid ${C.red}77`,
                fontFamily: FS29_MONO,
                fontSize: 34,
                fontWeight: 700,
                color: C.red,
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 20, color: C.muted, marginBottom: 6 }}>
                RETRY #3
              </div>
              Still Wrong!
            </div>
          </div>
        </div>
      ) : (
        /* Beat 4 (3.9s - 6.28s): Open Loop Reveal Card */
        <div
          style={{
            marginTop: 26,
            opacity: loopSpring,
            transform: `scale(${0.86 + loopSpring * 0.14})`,
            padding: "36px 28px",
            borderRadius: 28,
            background:
              "linear-gradient(145deg, rgba(11, 22, 54, 0.94), rgba(22, 12, 48, 0.94))",
            border: `2.5px solid ${C.cyan}`,
            boxShadow: `0 0 48px ${C.cyan}40, 0 22px 54px rgba(0,0,0,0.65)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: FS29_MONO,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3,
              color: C.cyan,
              padding: "6px 18px",
              borderRadius: 999,
              background: `${C.cyan}20`,
              border: `1.5px solid ${C.cyan}77`,
            }}
          >
            1 TECHNIQUE FIXES THIS
          </span>
          <div
            style={{
              fontFamily: FS29_MONO,
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: 4,
              background: `linear-gradient(90deg, ${C.cyan}, ${C.purple})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ???
          </div>
          <div
            style={{
              fontFamily: FS29_BANGLA,
              fontSize: 32,
              fontWeight: 700,
              color: C.text,
            }}
          >
            Expected Output পাওয়ার স্মার্ট উপায় →
          </div>
        </div>
      )}
    </SceneShell>
  );
};

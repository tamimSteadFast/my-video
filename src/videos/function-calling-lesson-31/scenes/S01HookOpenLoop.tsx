import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  FC31_BANGLA,
  FC31_DISPLAY,
  FC31_MONO,
  HOOK_TEXT,
  sceneDur,
} from "../config";
import { Sfx } from "../Sfx";
import {
  CodeWindow,
  FlowConnector,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S01HookOpenLoop: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(1); // 175 frames (5.82s)

  // Instant pattern interrupt: fast scale-in within first 0.43s (f0..13), NO slow fade-in
  const hookScale = interpolate(frame, [0, 9, 13], [0.84, 1.04, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 1 (0.00s - 1.30s, f0..39): Blind text-only AI guessing code fix
  // Beat 2 (1.30s - 3.60s, f39..108): Error shake + exposes why ("কাজ করতে পারে না কেন?")
  const showNoActionError = frame >= 39;
  const errReveal = springAt(frame, fps, 39, PUNCH);
  const shakeX =
    frame >= 40 && frame < 52 ? Math.sin((frame - 40) * 2.6) * 8 : 0;

  // Beat 3 (3.60s - 5.82s, f108..175): "এর সমাধান হলো Function Calling!"
  const showSolution = frame >= 108;
  const solS = springAt(frame, fps, 109, PUNCH);
  const node1 = springAt(frame, fps, 114, SNAPPY);
  const node2 = springAt(frame, fps, 124, SNAPPY);
  const node3 = springAt(frame, fps, 134, SNAPPY);
  const fcBanner = springAt(frame, fps, 138, PUNCH);

  // Split exact HOOK_TEXT ("ChatGPT-কে code দিলে ভুল fix করে?") so ONLY warning word "ভুল" is yellow
  const parts = HOOK_TEXT.split("ভুল");

  return (
    <SceneShell duration={dur} instantEnter direction="left">
      <Sfx name="pop" at={2} enabled={sfx} />
      <Sfx name="click" at={39} enabled={sfx} />
      <Sfx name="pop" at={109} enabled={sfx} />
      <Sfx name="chime" at={126} enabled={sfx} />
      <Sfx name="riser" at={148} enabled={sfx} />

      {/* HOOK TEXT — top safe zone, huge, instant pattern interrupt (<0.5s) */}
      <div
        style={{
          transform: `scale(${hookScale})`,
          transformOrigin: "center top",
          textAlign: "center",
          marginBottom: 22,
          padding: "16px 18px",
          borderRadius: 24,
          background: "rgba(5, 9, 22, 0.84)",
          border: "2px solid rgba(250, 204, 21, 0.52)",
          boxShadow: "0 18px 46px rgba(0,0,0,0.68)",
        }}
      >
        <div
          style={{
            fontFamily: FC31_BANGLA,
            fontWeight: 700,
            fontSize: 56,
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

      {!showSolution ? (
        /* Beat 1-2 (0.00s - 3.60s): Text-only AI talks & guesses, cannot run tools/actions */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            transform: `translateX(${shakeX}px)`,
          }}
        >
          <CodeWindow
            filename="chat_only_ai.ts"
            statusLabel={showNoActionError ? "NO TOOLS" : "TEXT ONLY"}
            statusColor={showNoActionError ? C.yellow : C.cyan}
            accent={showNoActionError ? C.red : C.cyan}
            delay={7}
          >
            <div
              style={{
                fontFamily: FC31_MONO,
                fontSize: 34,
                lineHeight: 1.4,
                color: C.text,
              }}
            >
              <span style={{ color: C.cyan }}>AI:</span>{" "}
              <span style={{ color: C.muted }}>
                &quot;Try fixing line 18...&quot;
              </span>
            </div>

            <div
              style={{
                fontFamily: FC31_MONO,
                fontSize: 34,
                lineHeight: 1.4,
                color: C.text,
              }}
            >
              <span style={{ color: C.purple }}>runTool</span>(){" "}
              <span style={{ color: C.red }}>→ blocked ✕</span>
            </div>

            {showNoActionError ? (
              <div
                style={{
                  opacity: errReveal,
                  transform: `translateY(${(1 - errReveal) * 16}px) scale(${
                    0.95 + errReveal * 0.05
                  })`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    padding: "14px 18px",
                    borderRadius: 16,
                    background: "rgba(251, 113, 133, 0.14)",
                    border: `2px solid ${C.red}`,
                    fontFamily: FC31_MONO,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.35,
                    color: C.text,
                  }}
                >
                  ✕ Talk Only —{" "}
                  <span style={{ color: C.yellow }}>0 Actions!</span>
                </div>

                <div
                  style={{
                    padding: "12px 18px",
                    borderRadius: 14,
                    background: "rgba(250, 204, 21, 0.14)",
                    border: `1.5px solid ${C.yellow}99`,
                    fontFamily: FC31_BANGLA,
                    fontSize: 30,
                    fontWeight: 700,
                    color: C.yellow,
                    textAlign: "center",
                  }}
                >
                  ⚠ শুধু কথা বলে — কোড বা API চালাতে পারে না!
                </div>
              </div>
            ) : null}
          </CodeWindow>
        </div>
      ) : (
        /* Beat 3 (3.60s - 5.82s): Solution Unlocked -> Function Calling */
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: solS,
            transform: `translateY(${(1 - solS) * 20}px)`,
          }}
        >
          <div
            style={{
              padding: "20px 22px",
              borderRadius: 26,
              background:
                "linear-gradient(145deg, rgba(10, 20, 48, 0.94), rgba(22, 12, 48, 0.94))",
              border: `2px solid ${C.cyan}`,
              boxShadow: `0 0 38px ${C.cyan}33, 0 18px 46px rgba(0,0,0,0.65)`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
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
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: C.cyan,
                }}
              >
                SOLUTION UNLOCKED
              </span>
              <span
                style={{
                  fontFamily: FC31_MONO,
                  fontSize: 20,
                  fontWeight: 700,
                  color: C.green,
                  padding: "4px 12px",
                  borderRadius: 999,
                  background: `${C.green}22`,
                  border: `1.5px solid ${C.green}88`,
                }}
              >
                ACTION READY
              </span>
            </div>

            {/* 3 action nodes lighting up sequentially */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
              }}
            >
              {[
                { label: "AI", sub: "Selects", s: node1, color: C.cyan },
                { label: "fn()", sub: "Calls Tool", s: node2, color: C.purple },
                { label: "API", sub: "Real Work", s: node3, color: C.green },
              ].map((n, i) => (
                <React.Fragment key={n.label}>
                  <div
                    style={{
                      flex: 1,
                      opacity: n.s,
                      transform: `scale(${0.86 + n.s * 0.14})`,
                      padding: "14px 8px",
                      borderRadius: 18,
                      background: "rgba(5, 9, 22, 0.90)",
                      border: `2px solid ${n.color}`,
                      boxShadow: `0 0 22px ${n.color}33`,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FC31_MONO,
                        fontSize: 34,
                        fontWeight: 800,
                        color: n.color,
                      }}
                    >
                      {n.label}
                    </div>
                    <div
                      style={{
                        fontFamily: FC31_MONO,
                        fontSize: 18,
                        fontWeight: 600,
                        color: C.text,
                        marginTop: 4,
                      }}
                    >
                      {n.sub}
                    </div>
                  </div>
                  {i < 2 ? (
                    <span
                      style={{
                        fontFamily: FC31_MONO,
                        fontSize: 28,
                        fontWeight: 800,
                        color: C.cyan,
                        opacity: i === 0 ? node2 : node3,
                      }}
                    >
                      →
                    </span>
                  ) : null}
                </React.Fragment>
              ))}
            </div>
          </div>

          <FlowConnector
            height={40}
            color={C.purple}
            fromFrame={124}
            label="CORE CONCEPT"
          />

          {/* Big kinetic reveal of Function Calling */}
          <div
            style={{
              opacity: fcBanner,
              transform: `scale(${0.86 + fcBanner * 0.14})`,
              padding: "20px 24px",
              borderRadius: 24,
              background:
                "linear-gradient(135deg, rgba(34,211,238,0.18), rgba(168,85,247,0.24))",
              border: `2.5px solid ${C.cyan}`,
              boxShadow: `0 0 42px ${C.cyan}44`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FC31_DISPLAY,
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1.12,
                color: C.text,
              }}
            >
              ⚡ <span style={{ color: C.cyan }}>Function Calling</span>
            </div>
          </div>
        </div>
      )}
    </SceneShell>
  );
};

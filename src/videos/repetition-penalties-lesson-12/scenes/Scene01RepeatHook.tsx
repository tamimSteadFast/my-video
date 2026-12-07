import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useRepVoice,
} from "../components/RepetitionPrimitives3D";
import { REP_C, REP_DISPLAY, REP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 2.2, type: "click", volume: 0.24 },
  { atSec: 3.6, type: "click", volume: 0.26 },
  { atSec: 5.5, type: "pop", volume: 0.25 },
  { atSec: 8.8, type: "chime", volume: 0.3 },
];

const CHAT_TOKENS = [
  { text: "AI", repeated: false },
  { text: "is", repeated: false },
  { text: "very powerful,", repeated: true, echoIdx: 1 },
  { text: "very powerful,", repeated: true, echoIdx: 2 },
  { text: "very powerful,", repeated: true, echoIdx: 3 },
  { text: "very powerful...", repeated: true, echoIdx: 4 },
] as const;

export const Scene01RepeatHook: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useRepVoice("scene1");

  const consoleEnter = spring({
    frame: Math.max(0, frame - Math.round(0.45 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  // Tokens stream in progressively from 0.8s to 5.0s
  const visibleTokens = Math.min(
    CHAT_TOKENS.length,
    Math.floor(Math.max(0, voiceSec - 0.7) / 0.65) + 1,
  );

  const isLoopAlert = voiceSec >= 2.6 && voiceSec < 8.6;
  const alertPulse = 0.6 + 0.4 * Math.sin(frame * 0.28);

  const q1Enter = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const q2Enter = spring({
    frame: Math.max(0, frame - Math.round(6.9 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const revealEnter = spring({
    frame: Math.max(0, frame - Math.round(8.7 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isRevealed = voiceSec >= 8.7;
  const cursorBlink = Math.sin(frame * 0.35) > 0 ? 1 : 0;

  return (
    <SceneFrame
      sceneId="scene1"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.985, 1.022]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 0",
        }}
      >
        <SceneTitleBlock
          badge="LESSON 12 · LLM DECODING"
          title="WHY AI REPEATS WORDS"
          subtitle="BREAKING THE CHATGPT ECHO LOOP"
          accent={isRevealed ? REP_C.amber : REP_C.crimson}
        />

        {/* ChatGPT Echo Loop Console */}
        <HoloPanel3D
          accent={isLoopAlert ? REP_C.crimson : REP_C.cyan}
          glow={isLoopAlert}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(consoleEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(consoleEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: isLoopAlert ? REP_C.crimson : REP_C.emerald,
                  boxShadow: `0 0 14px ${isLoopAlert ? REP_C.crimson : REP_C.emerald}`,
                }}
              />
              <span
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: REP_C.textMuted,
                }}
              >
                CHATGPT RESPONSE
              </span>
            </div>

            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                background: isLoopAlert
                  ? `rgba(244, 63, 94, ${(0.18 + alertPulse * 0.14).toFixed(2)})`
                  : `${REP_C.emerald}22`,
                border: `1.5px solid ${isLoopAlert ? REP_C.crimson : REP_C.emerald}`,
                fontFamily: REP_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: isLoopAlert ? REP_C.crimsonBright : REP_C.emeraldBright,
              }}
            >
              {isLoopAlert ? "⚠ ECHO LOOP DETECTED" : isRevealed ? "DAMPING READY" : "STREAMING..."}
            </span>
          </div>

          {/* Token stream area */}
          <div
            style={{
              padding: "22px 22px",
              borderRadius: 18,
              background: "rgba(4, 7, 18, 0.82)",
              border: `1px solid ${isLoopAlert ? `${REP_C.crimson}55` : REP_C.borderSubtle}`,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 10,
              minHeight: 168,
            }}
          >
            {CHAT_TOKENS.slice(0, visibleTokens).map((tok, i) => {
              const isEcho = tok.repeated && i >= 3;
              return (
                <span
                  key={i}
                  style={{
                    padding: tok.repeated ? "7px 14px" : "6px 8px",
                    borderRadius: 12,
                    background: isEcho
                      ? `rgba(244, 63, 94, ${(0.18 + alertPulse * 0.12).toFixed(2)})`
                      : tok.repeated
                        ? "rgba(245, 158, 11, 0.16)"
                        : "transparent",
                    border: isEcho
                      ? `1.5px solid ${REP_C.crimson}`
                      : tok.repeated
                        ? `1px solid ${REP_C.amber}66`
                        : "1px solid transparent",
                    fontFamily: REP_DISPLAY,
                    fontSize: 30,
                    fontWeight: 700,
                    color: isEcho
                      ? REP_C.crimsonBright
                      : tok.repeated
                        ? REP_C.amberBright
                        : REP_C.text,
                    boxShadow: isEcho ? `0 0 18px ${REP_C.crimsonGlow}` : "none",
                  }}
                >
                  {tok.text}
                  {tok.repeated && i >= 3 ? (
                    <span
                      style={{
                        marginLeft: 8,
                        fontFamily: REP_MONO,
                        fontSize: 15,
                        color: REP_C.crimson,
                      }}
                    >
                      ×{tok.echoIdx}
                    </span>
                  ) : null}
                </span>
              );
            })}
            <span
              style={{
                width: 4,
                height: 30,
                borderRadius: 2,
                background: isLoopAlert ? REP_C.crimson : REP_C.cyan,
                opacity: cursorBlink,
              }}
            />
          </div>
        </HoloPanel3D>

        {/* Two Diagnostic Question Chips */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          <HoloPanel3D
            accent={REP_C.amber}
            glow={voiceSec >= 5.4 && voiceSec < 6.9}
            style={{
              padding: "20px 20px",
              textAlign: "center",
              opacity: interpolate(q1Enter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(q1Enter, [0, 1], [22, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: REP_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: REP_C.amberBright,
                marginBottom: 6,
              }}
            >
              DIAGNOSIS 01
            </div>
            <div
              style={{
                fontFamily: REP_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: REP_C.text,
              }}
            >
              WHY DOES IT HAPPEN?
            </div>
          </HoloPanel3D>

          <HoloPanel3D
            accent={REP_C.cyan}
            glow={voiceSec >= 6.9 && voiceSec < 8.7}
            style={{
              padding: "20px 20px",
              textAlign: "center",
              opacity: interpolate(q2Enter, [0, 1], [0, 1]),
              transform: `translateY(${interpolate(q2Enter, [0, 1], [22, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: REP_MONO,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: REP_C.cyanBright,
                marginBottom: 6,
              }}
            >
              DIAGNOSIS 02
            </div>
            <div
              style={{
                fontFamily: REP_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: REP_C.text,
              }}
            >
              HOW DO WE FIX IT?
            </div>
          </HoloPanel3D>
        </div>

        {/* Hero Technique Reveal */}
        <HoloPanel3D
          accent={REP_C.amber}
          glow={isRevealed}
          style={{
            width: "100%",
            padding: "28px 26px",
            textAlign: "center",
            opacity: interpolate(revealEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(revealEnter, [0, 1], [28, 0])}px) scale(${interpolate(revealEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: REP_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: REP_C.amberBright,
              marginBottom: 8,
            }}
          >
            TODAY&apos;S AI ENGINEERING TOPIC
          </div>
          <div
            style={{
              fontFamily: REP_DISPLAY,
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              background: `linear-gradient(90deg, ${REP_C.amberBright}, ${REP_C.text}, ${REP_C.cyanBright})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.08,
            }}
          >
            REPETITION PENALTIES
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

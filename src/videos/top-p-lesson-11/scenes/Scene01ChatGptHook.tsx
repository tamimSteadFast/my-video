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
  useTopPVoice,
} from "../components/TopPPrimitives3D";
import { TOPP_C, TOPP_DISPLAY, TOPP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 3.4, type: "click", volume: 0.26 },
  { atSec: 6.2, type: "pop", volume: 0.24 },
  { atSec: 9.2, type: "chime", volume: 0.28 },
];

const PROMPT_TEXT = "What is the future of";

const FLOATING_TOKENS = [
  { word: "AI", prob: "40%", accent: TOPP_C.emerald },
  { word: "Technology", prob: "25%", accent: TOPP_C.cyan },
  { word: "Machine", prob: "15%", accent: TOPP_C.violet },
  { word: "Computer", prob: "10%", accent: TOPP_C.magenta },
  { word: "Robotics", prob: "6%", accent: TOPP_C.textDim },
  { word: "Systems", prob: "4%", accent: TOPP_C.textDim },
] as const;

export const Scene01ChatGptHook: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene1");

  const chatEnter = spring({
    frame: Math.max(0, frame - Math.round(0.7 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const typedChars = Math.min(
    PROMPT_TEXT.length,
    Math.floor(Math.max(0, voiceSec - 0.6) * 14),
  );
  const cursorBlink = Math.sin(frame * 0.35) > 0 ? 1 : 0;

  const decisionEnter = spring({
    frame: Math.max(0, frame - Math.round(3.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const revealEnter = spring({
    frame: Math.max(0, frame - Math.round(9.0 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isRevealed = voiceSec >= 8.9;
  const activeScanIndex = Math.floor(frame / 14) % FLOATING_TOKENS.length;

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
          badge="LESSON 11 · LLM DECODING"
          title="NEXT TOKEN DECISION"
          subtitle="HOW CHATGPT CHOOSES ITS NEXT WORD"
          accent={TOPP_C.violet}
        />

        {/* ChatGPT Prompt Console */}
        <HoloPanel3D
          accent={TOPP_C.cyan}
          glow={!isRevealed}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(chatEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(chatEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: TOPP_C.emerald,
                  boxShadow: `0 0 12px ${TOPP_C.emerald}`,
                }}
              />
              <span
                style={{
                  fontFamily: TOPP_MONO,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TOPP_C.cyanBright,
                }}
              >
                CHATGPT PROMPT
              </span>
            </div>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                background: `${TOPP_C.cyan}1E`,
                border: `1px solid ${TOPP_C.cyan}55`,
                fontFamily: TOPP_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: TOPP_C.cyanBright,
              }}
            >
              GENERATING...
            </span>
          </div>

          <div
            style={{
              padding: "18px 20px",
              borderRadius: 16,
              background: "rgba(3, 6, 22, 0.78)",
              border: `1px solid ${TOPP_C.borderSubtle}`,
              fontFamily: TOPP_DISPLAY,
              fontSize: 32,
              fontWeight: 600,
              color: TOPP_C.text,
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <span>{PROMPT_TEXT.slice(0, typedChars)}</span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 14px",
                borderRadius: 10,
                background: `${TOPP_C.violet}28`,
                border: `1.5px dashed ${TOPP_C.violet}`,
                fontFamily: TOPP_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: TOPP_C.violetBright,
              }}
            >
              [ NEXT TOKEN ? ]
              <span
                style={{
                  width: 3,
                  height: 24,
                  background: TOPP_C.cyan,
                  opacity: cursorBlink,
                }}
              />
            </span>
          </div>
        </HoloPanel3D>

        {/* Candidate Token Decision Scanner */}
        <HoloPanel3D
          accent={TOPP_C.violet}
          glow={voiceSec >= 3.6 && !isRevealed}
          style={{
            width: "100%",
            padding: "22px 24px",
            opacity: interpolate(decisionEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(decisionEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOPP_C.violetBright,
              }}
            >
              NEXT-WORD CANDIDATES
            </span>
            <span
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 15,
                fontWeight: 600,
                color: TOPP_C.textMuted,
              }}
            >
              WHICH WORD NEXT?
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            {FLOATING_TOKENS.map((tok, idx) => {
              const isScanned = idx === activeScanIndex;
              return (
                <div
                  key={tok.word}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 14,
                    background: isScanned ? `${tok.accent}24` : "rgba(15, 23, 42, 0.72)",
                    border: `1.5px solid ${isScanned ? tok.accent : `${tok.accent}40`}`,
                    boxShadow: isScanned ? `0 0 22px ${tok.accent}3A` : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOPP_DISPLAY,
                      fontSize: 23,
                      fontWeight: 700,
                      color: TOPP_C.text,
                    }}
                  >
                    {tok.word}
                  </span>
                  <span
                    style={{
                      fontFamily: TOPP_MONO,
                      fontSize: 18,
                      fontWeight: 700,
                      color: tok.accent,
                    }}
                  >
                    {tok.prob}
                  </span>
                </div>
              );
            })}
          </div>
        </HoloPanel3D>

        {/* Hero Technique Reveal */}
        <HoloPanel3D
          accent={TOPP_C.magenta}
          glow={isRevealed}
          style={{
            width: "100%",
            padding: "26px 28px",
            textAlign: "center",
            opacity: interpolate(revealEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(revealEnter, [0, 1], [28, 0])}px) scale(${interpolate(revealEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: TOPP_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: TOPP_C.magentaBright,
              marginBottom: 8,
            }}
          >
            KEY DECODING TECHNIQUE
          </div>
          <div
            style={{
              fontFamily: TOPP_DISPLAY,
              fontSize: 58,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              background: `linear-gradient(90deg, ${TOPP_C.violetBright}, ${TOPP_C.magentaBright}, ${TOPP_C.cyanBright})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.08,
            }}
          >
            TOP-P SAMPLING
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

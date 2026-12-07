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
  VectorChip,
  useEmbVoice,
} from "../components/EmbeddingsPrimitives3D";
import { EMB_C, EMB_DISPLAY, EMB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.2, type: "whoosh", volume: 0.22 },
  { atSec: 1.4, type: "click", volume: 0.22 },
  { atSec: 3.6, type: "pop", volume: 0.25 },
  { atSec: 7.7, type: "chime", volume: 0.32 },
];

const PROMPT_TEXT = "I love programming";

export const Scene01MeaningHook: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene1");

  const promptEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  // Type out "I love programming" from 0.8s to 2.9s
  const typedChars = Math.min(
    PROMPT_TEXT.length,
    Math.floor(Math.max(0, voiceSec - 0.8) * 11),
  );
  const visiblePrompt = PROMPT_TEXT.slice(0, typedChars);
  const cursorBlink = Math.sin(frame * 0.35) > 0 ? 1 : 0;

  const mysteryEnter = spring({
    frame: Math.max(0, frame - Math.round(3.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const revealEnter = spring({
    frame: Math.max(0, frame - Math.round(7.6 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isMystery = voiceSec >= 3.4 && voiceSec < 7.6;
  const isRevealed = voiceSec >= 7.6;
  const pulse = 0.6 + 0.4 * Math.sin(frame * 0.25);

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
          badge="LESSON 13 · AI REPRESENTATION"
          title="HOW AI READS MEANING"
          subtitle="FROM HUMAN WORDS TO MACHINE UNDERSTANDING"
          accent={isRevealed ? EMB_C.violet : isMystery ? EMB_C.gold : EMB_C.cyan}
        />

        {/* User Prompt Input Card */}
        <HoloPanel3D
          accent={EMB_C.cyan}
          glow={voiceSec >= 0.8 && voiceSec < 3.4}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(promptEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(promptEnter, [0, 1], [24, 0])}px)`,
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
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  background: EMB_C.cyan,
                  boxShadow: `0 0 12px ${EMB_C.cyan}`,
                }}
              />
              <span
                style={{
                  fontFamily: EMB_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: EMB_C.textMuted,
                }}
              >
                USER PROMPT
              </span>
            </div>
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: EMB_C.cyanBright,
                letterSpacing: "0.1em",
              }}
            >
              INPUT TEXT
            </span>
          </div>

          <div
            style={{
              padding: "24px 24px",
              borderRadius: 18,
              background: "rgba(3, 6, 20, 0.86)",
              border: `1px solid ${EMB_C.cyan}44`,
              display: "flex",
              alignItems: "center",
              gap: 8,
              minHeight: 92,
            }}
          >
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 28,
                fontWeight: 700,
                color: EMB_C.cyan,
              }}
            >
              &gt;
            </span>
            <span
              style={{
                fontFamily: EMB_DISPLAY,
                fontSize: 40,
                fontWeight: 700,
                color: EMB_C.text,
                letterSpacing: "-0.01em",
              }}
            >
              &ldquo;{visiblePrompt}
              {typedChars === PROMPT_TEXT.length ? "\u201D" : ""}
            </span>
            <span
              style={{
                width: 4,
                height: 36,
                borderRadius: 2,
                background: EMB_C.cyan,
                opacity: cursorBlink,
              }}
            />
          </div>
        </HoloPanel3D>

        {/* Computer Meaning Mystery Panel */}
        <HoloPanel3D
          accent={isMystery ? EMB_C.gold : EMB_C.violet}
          glow={isMystery}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(mysteryEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(mysteryEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: EMB_C.textMuted,
              }}
            >
              WHAT A COMPUTER SEES
            </span>
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                background: isRevealed
                  ? `${EMB_C.emerald}22`
                  : `rgba(245, 158, 11, ${(0.16 + pulse * 0.14).toFixed(2)})`,
                border: `1.5px solid ${isRevealed ? EMB_C.emerald : EMB_C.gold}`,
                fontFamily: EMB_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: isRevealed ? EMB_C.emeraldBright : EMB_C.goldBright,
              }}
            >
              {isRevealed ? "DECODED TO VECTOR" : "MEANING = ???"}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              padding: "18px 20px",
              borderRadius: 18,
              background: "rgba(3, 6, 20, 0.82)",
              border: `1px solid ${EMB_C.borderSubtle}`,
            }}
          >
            <div
              style={{
                fontFamily: EMB_MONO,
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: isRevealed ? EMB_C.textDim : EMB_C.goldBright,
                textDecoration: isRevealed ? "line-through" : "none",
              }}
            >
              01001001 00100000 01101100 01101111 01110110 01100101
            </div>
            <div
              style={{
                fontFamily: EMB_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: EMB_C.text,
                textAlign: "center",
              }}
            >
              Computers only understand{" "}
              <span style={{ color: EMB_C.cyanBright }}>Numbers</span> — not raw
              meaning.
            </div>
          </div>
        </HoloPanel3D>

        {/* Hero Concept Reveal: EMBEDDINGS */}
        <HoloPanel3D
          accent={EMB_C.violet}
          glow={isRevealed}
          style={{
            width: "100%",
            padding: "28px 26px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            opacity: interpolate(revealEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(revealEnter, [0, 1], [28, 0])}px) scale(${interpolate(revealEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: EMB_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: EMB_C.violetBright,
            }}
          >
            TODAY&apos;S AI ENGINEERING CONCEPT
          </div>
          <div
            style={{
              fontFamily: EMB_DISPLAY,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              background: `linear-gradient(90deg, ${EMB_C.violetBright}, ${EMB_C.text}, ${EMB_C.cyanBright})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.05,
            }}
          >
            EMBEDDINGS
          </div>
          <VectorChip
            values={["0.82", "0.21", "0.65", "..."]}
            accent={EMB_C.violet}
            fontSize={20}
          />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

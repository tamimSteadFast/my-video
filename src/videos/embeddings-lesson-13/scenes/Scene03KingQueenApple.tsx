import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  PillTag,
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
  { atSec: 0.25, type: "whoosh", volume: 0.2 },
  { atSec: 1.5, type: "pop", volume: 0.24 },
  { atSec: 2.5, type: "pop", volume: 0.24 },
  { atSec: 3.5, type: "pop", volume: 0.24 },
  { atSec: 6.2, type: "click", volume: 0.26 },
  { atSec: 10.6, type: "chime", volume: 0.3 },
];

const WORDS = [
  {
    word: "KING",
    tag: "ROYALTY · M",
    vec: ["0.82", "0.21", "0.65"],
    accent: EMB_C.gold,
    delay: 1.4,
    vecDelay: 6.4,
  },
  {
    word: "QUEEN",
    tag: "ROYALTY · F",
    vec: ["0.79", "0.25", "0.61"],
    accent: EMB_C.violet,
    delay: 2.4,
    vecDelay: 7.4,
  },
  {
    word: "APPLE",
    tag: "FRUIT · OBJ",
    vec: ["0.12", "0.91", "0.18"],
    accent: EMB_C.rose,
    delay: 3.4,
    vecDelay: 8.4,
  },
] as const;

export const Scene03KingQueenApple: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useEmbVoice("scene3");

  const spotlightEnter = spring({
    frame: Math.max(0, frame - Math.round(10.4 * fps)),
    fps,
    config: SPRING_LASER,
  });

  // Highlight each narrated number: 0.82 -> 0.21 -> 0.65
  const activeDigit =
    voiceSec >= 13.6
      ? 2
      : voiceSec >= 12.1
        ? 1
        : voiceSec >= 10.6
          ? 0
          : -1;

  const isExampleNote = voiceSec >= 14.8;

  return (
    <SceneFrame
      sceneId="scene3"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[14, 0]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 0",
        }}
      >
        <SceneTitleBlock
          badge="CONCRETE EXAMPLE · TOKEN -> VECTOR"
          title="WORDS AS NUMBERS"
          subtitle="EACH WORD GETS ITS OWN NUMERICAL FINGERPRINT"
          accent={EMB_C.gold}
        />

        {/* 3 Word-to-Vector Rows */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {WORDS.map((item) => {
            const cardEnter = spring({
              frame: Math.max(0, frame - Math.round(item.delay * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const vecEnter = spring({
              frame: Math.max(0, frame - Math.round(item.vecDelay * fps)),
              fps,
              config: SPRING_CINEMATIC,
            });

            return (
              <HoloPanel3D
                key={item.word}
                accent={item.accent}
                glow={voiceSec >= item.vecDelay && voiceSec < 10.4}
                style={{
                  width: "100%",
                  padding: "20px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: interpolate(cardEnter, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(cardEnter, [0, 1], [-28, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span
                    style={{
                      fontFamily: EMB_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: item.accent,
                    }}
                  >
                    {item.tag}
                  </span>
                  <span
                    style={{
                      fontFamily: EMB_DISPLAY,
                      fontSize: 40,
                      fontWeight: 700,
                      color: EMB_C.text,
                      lineHeight: 1.05,
                    }}
                  >
                    {item.word}
                  </span>
                </div>

                {/* Arrow */}
                <div
                  style={{
                    fontFamily: EMB_MONO,
                    fontSize: 24,
                    fontWeight: 700,
                    color: item.accent,
                    opacity: interpolate(vecEnter, [0, 1], [0.15, 1]),
                  }}
                >
                  ---&gt;
                </div>

                {/* Vector Output */}
                <div
                  style={{
                    opacity: interpolate(vecEnter, [0, 1], [0, 1]),
                    transform: `scale(${interpolate(vecEnter, [0, 1], [0.88, 1])})`,
                  }}
                >
                  <VectorChip
                    values={item.vec}
                    accent={item.accent}
                    fontSize={21}
                  />
                </div>
              </HoloPanel3D>
            );
          })}
        </div>

        {/* Narrated Vector Spotlight: [0.82, 0.21, 0.65] */}
        <HoloPanel3D
          accent={EMB_C.cyan}
          glow={voiceSec >= 10.4}
          style={{
            width: "100%",
            padding: "24px 26px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            opacity: interpolate(spotlightEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(spotlightEnter, [0, 1], [28, 0])}px) scale(${interpolate(spotlightEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: EMB_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: EMB_C.cyanBright,
              }}
            >
              SAMPLE VECTOR · &ldquo;KING&rdquo;
            </span>
            <PillTag
              text="ILLUSTRATIVE EXAMPLE"
              accent={isExampleNote ? EMB_C.gold : EMB_C.cyan}
              active={isExampleNote}
            />
          </div>

          <VectorChip
            values={["0.82", "0.21", "0.65"]}
            accent={EMB_C.gold}
            highlightIndex={activeDigit}
            fontSize={34}
          />

          <div
            style={{
              fontFamily: EMB_DISPLAY,
              fontSize: 22,
              fontWeight: 600,
              color: EMB_C.textMuted,
              textAlign: "center",
            }}
          >
            Each coordinate captures a hidden{" "}
            <span style={{ color: EMB_C.violetBright }}>semantic feature</span>.
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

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
  useRepVoice,
} from "../components/RepetitionPrimitives3D";
import { REP_C, REP_DISPLAY, REP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.5, type: "click", volume: 0.24 },
  { atSec: 8.6, type: "pop", volume: 0.28 },
  { atSec: 12.2, type: "chime", volume: 0.32 },
];

const CONFIG_PARAMS = [
  { key: "temperature", val: "0.7", accent: REP_C.indigoBright },
  { key: "top_p", val: "0.9", accent: REP_C.cyanBright },
  { key: "frequency_penalty", val: "0.5", accent: REP_C.amberBright },
  { key: "presence_penalty", val: "0.3", accent: REP_C.emeraldBright },
] as const;

export const Scene08EngineerOutro: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useRepVoice("scene8");

  const deckEnter = spring({
    frame: Math.max(0, frame - Math.round(0.55 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const statusEnter = spring({
    frame: Math.max(0, frame - Math.round(8.2 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const outroEnter = spring({
    frame: Math.max(0, frame - Math.round(12.0 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isProductionReady = voiceSec >= 8.2;
  const isOutroActive = voiceSec >= 12.0;

  return (
    <SceneFrame
      sceneId="scene8"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.988, 1.02]}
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
          badge="AI ENGINEER MINDSET"
          title="CONFIGURE WITH PRECISION"
          subtitle="BEYOND JUST CALLING AN LLM API"
          accent={REP_C.emerald}
        />

        {/* LLM API Config Deck */}
        <HoloPanel3D
          accent={isProductionReady ? REP_C.emerald : REP_C.cyan}
          glow={isProductionReady && !isOutroActive}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(deckEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(deckEnter, [0, 1], [24, 0])}px)`,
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
                fontFamily: REP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: REP_C.cyanBright,
              }}
            >
              llm.generate(config)
            </span>
            <PillTag
              text={isProductionReady ? "✓ PRODUCTION READY" : "TUNING..."}
              accent={isProductionReady ? REP_C.emerald : REP_C.amber}
            />
          </div>

          <div
            style={{
              padding: "18px 20px",
              borderRadius: 18,
              background: "rgba(4, 7, 18, 0.85)",
              border: `1px solid ${REP_C.borderSubtle}`,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {CONFIG_PARAMS.map((param, idx) => {
              const rowEnter = spring({
                frame: Math.max(0, frame - Math.round((2.2 + idx * 0.7) * fps)),
                fps,
                config: SPRING_SNAPPY,
              });
              return (
                <div
                  key={param.key}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: 12,
                    background: "rgba(15, 23, 42, 0.72)",
                    border: `1px solid ${param.accent}44`,
                    opacity: interpolate(rowEnter, [0, 1], [0.25, 1]),
                    transform: `translateX(${interpolate(rowEnter, [0, 1], [-18, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: REP_MONO,
                      fontSize: 20,
                      fontWeight: 600,
                      color: REP_C.text,
                    }}
                  >
                    &quot;{param.key}&quot;
                  </span>
                  <span
                    style={{
                      fontFamily: REP_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: param.accent,
                    }}
                  >
                    {param.val}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 16,
              padding: "12px 16px",
              borderRadius: 14,
              background: `${REP_C.emerald}1E`,
              border: `1.5px solid ${REP_C.emerald}`,
              textAlign: "center",
              fontFamily: REP_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: REP_C.emeraldBright,
              opacity: interpolate(statusEnter, [0, 1], [0, 1]),
              transform: `scale(${interpolate(statusEnter, [0, 1], [0.94, 1])})`,
            }}
          >
            RELIABLE AI APPLICATION · VERIFIED
          </div>
        </HoloPanel3D>

        {/* Next Lesson Teaser Card */}
        <HoloPanel3D
          accent={REP_C.amber}
          glow={isOutroActive}
          style={{
            width: "100%",
            padding: "26px 26px",
            textAlign: "center",
            opacity: interpolate(outroEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(outroEnter, [0, 1], [28, 0])}px) scale(${interpolate(outroEnter, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: REP_MONO,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: REP_C.amberBright,
              marginBottom: 8,
            }}
          >
            AI ENGINEERING SERIES · LESSON 12 COMPLETE
          </div>
          <div
            style={{
              fontFamily: REP_DISPLAY,
              fontSize: 42,
              fontWeight: 700,
              background: `linear-gradient(90deg, ${REP_C.amberBright}, ${REP_C.text}, ${REP_C.cyanBright})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.12,
            }}
          >
            NEXT LESSON COMING UP →
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

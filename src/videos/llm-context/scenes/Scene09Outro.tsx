import React from "react";
import { interpolate, spring } from "remotion";
import {
  CTX_ASSETS,
  CTX_C,
  CTX_DISPLAY,
  CTX_MONO,
  type LlmContextProps,
} from "../config";
import {
  CinematicShell,
  useCtxVoice,
  useIsVertical,
} from "../components/CinematicShell";
import { EngineerPlate } from "../components/EngineerPlate";
import {
  GlassPanel,
  GlowingBadge,
  SPRING_CINEMATIC,
  TokenChip,
} from "../components/GlassPrimitives";

const DEMO_TOKENS = [
  { text: "AI", id: 15836, accent: CTX_C.electric },
  { text: " Eng", id: 5120, accent: CTX_C.blueSoft },
  { text: "ineer", id: 2948, accent: CTX_C.indigo },
  { text: "ing", id: 287, accent: CTX_C.emerald },
] as const;

export const Scene09Outro: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps } = useCtxVoice("scene9");
  const isVertical = useIsVertical();

  const heroEnter = spring({ frame, fps, config: SPRING_CINEMATIC });
  const teaserEnter = spring({
    frame: Math.max(0, frame - Math.round(2.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });
  const ctaEnter = spring({
    frame: Math.max(0, frame - Math.round(7.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const pulse = 1 + Math.sin(frame / 14) * 0.025;

  return (
    <CinematicShell
      sceneId="scene9"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={[
        { atSec: 0.25, type: "whoosh", volume: 0.2 },
        { atSec: 2.5, type: "pop", volume: 0.24 },
        { atSec: 4.4, type: "click", volume: 0.22 },
        { atSec: 7.5, type: "chime", volume: 0.28 },
      ]}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: isVertical ? 34 : 22,
          justifyContent: "center",
        }}
      >
        {/* Confident Bangladeshi Engineer Portrait */}
        <div
          style={{
            opacity: interpolate(heroEnter, [0, 1], [0, 1]),
            translate: `0px ${interpolate(heroEnter, [0, 1], [22, 0])}px`,
          }}
        >
          <EngineerPlate
            src={CTX_ASSETS.engineerConfident}
            height={isVertical ? 470 : 310}
            badge="LESSON 07 COMPLETE ✓"
            sublabel="STAY TUNED FOR LESSON 08"
            zoomFrom={1.04}
            zoomTo={1.12}
            panXFrom={-4}
            panXTo={6}
            accent={CTX_C.electric}
          />
        </div>

        {/* Next Lesson Teaser Card: Tokenization */}
        <GlassPanel
          glow
          accent={CTX_C.electric}
          style={{
            padding: "28px 30px",
            opacity: interpolate(teaserEnter, [0, 1], [0, 1]),
            scale: interpolate(teaserEnter, [0, 1], [0.94, 1]),
            translate: `0px ${interpolate(teaserEnter, [0, 1], [20, 0])}px`,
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
            <GlowingBadge label="UP NEXT · LESSON 08" />
            <span
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                color: CTX_C.textDim,
              }}
            >
              TEXT → TOKENS
            </span>
          </div>

          <div
            style={{
              fontFamily: CTX_DISPLAY,
              fontSize: 52,
              fontWeight: 700,
              color: CTX_C.text,
              marginBottom: 18,
              textShadow: `0 0 28px ${CTX_C.cyanGlow}`,
            }}
          >
            What is Tokenization?
          </div>

          {/* Live Text → Token Split Demo */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 16,
              background: "rgba(2, 6, 23, 0.85)",
              border: `1px solid ${CTX_C.borderElectric}`,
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
                fontFamily: CTX_MONO,
                fontSize: 20,
                color: CTX_C.textMuted,
              }}
            >
              <span>Input: &quot;AI Engineering&quot;</span>
              <span style={{ color: CTX_C.electric, fontWeight: 700 }}>
                4 Tokens ↓
              </span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {DEMO_TOKENS.map((t, idx) => (
                <TokenChip
                  key={t.id}
                  text={t.text}
                  tokenId={t.id}
                  accent={t.accent}
                  delayFrames={Math.round((4.0 + idx * 0.45) * fps)}
                />
              ))}
            </div>
          </div>
        </GlassPanel>

        {/* Journey Call-To-Action */}
        <GlassPanel
          glow
          accent={CTX_C.emerald}
          borderRadius={22}
          style={{
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(ctaEnter, [0, 1], [0, 1]),
            scale: `${interpolate(ctaEnter, [0, 1], [0.94, 1]) * pulse}`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: CTX_C.emerald,
                marginBottom: 4,
              }}
            >
              FOLLOW THE SERIES
            </div>
            <div
              style={{
                fontFamily: CTX_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: CTX_C.text,
              }}
            >
              AI Engineering Journey
            </div>
          </div>
          <div
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${CTX_C.blue}, ${CTX_C.electric})`,
              fontFamily: CTX_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: "#020617",
              boxShadow: `0 0 24px ${CTX_C.cyanGlow}`,
            }}
          >
            NEXT →
          </div>
        </GlassPanel>
      </div>
    </CinematicShell>
  );
};

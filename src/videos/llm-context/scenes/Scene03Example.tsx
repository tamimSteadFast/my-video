import React from "react";
import { interpolate, spring } from "remotion";
import {
  CTX_C,
  CTX_DISPLAY,
  CTX_FONT,
  CTX_MONO,
  type LlmContextProps,
} from "../config";
import {
  CinematicShell,
  useCtxVoice,
  useIsVertical,
} from "../components/CinematicShell";
import {
  DataPulseSvg,
  GlassPanel,
  GlowingBadge,
  SectionHeader,
  SPRING_CINEMATIC,
  SPRING_SNAP,
} from "../components/GlassPrimitives";

const RAG_STEPS = [
  { label: "Query", desc: "User question" },
  { label: "Vector DB", desc: "Semantic search" },
  { label: "Chunks", desc: "Top-K docs" },
  { label: "LLM Answer", desc: "Grounded reply" },
] as const;

export const Scene03Example: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps, voiceSec } = useCtxVoice("scene3");
  const isVertical = useIsVertical();

  const phase2Start = 8.0;
  const isPhase2 = voiceSec >= phase2Start;

  const ambiguousEnter = spring({
    frame: Math.max(0, frame - Math.round(1.0 * fps)),
    fps,
    config: SPRING_SNAP,
  });
  const contextInject = spring({
    frame: Math.max(0, frame - Math.round(phase2Start * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });
  const ragEnter = spring({
    frame: Math.max(0, frame - Math.round(12.2 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const radarAngle = (frame * 6) % 360;

  return (
    <CinematicShell
      sceneId="scene3"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      accent={isPhase2 ? CTX_C.emerald : CTX_C.amber}
      sfx={[
        { atSec: 0.25, type: "whoosh", volume: 0.2 },
        { atSec: 2.2, type: "click", volume: 0.24 },
        { atSec: 8.1, type: "riser", volume: 0.26 },
        { atSec: 12.4, type: "chime", volume: 0.28 },
      ]}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: isVertical ? 32 : 22,
          justifyContent: "center",
        }}
      >
        <SectionHeader
          eyebrow={isPhase2 ? "PHASE 02 · WITH CONTEXT" : "PHASE 01 · NO CONTEXT"}
          title={
            isPhase2
              ? "Context Unlocks Exact Meaning"
              : "Without Context, Prompts Fail"
          }
          accentWord={isPhase2 ? "Exact Meaning" : "Prompts Fail"}
          accent={isPhase2 ? CTX_C.emerald : CTX_C.amber}
        />

        {/* Act 1 Card: Ambiguous Prompt */}
        <GlassPanel
          accent={isPhase2 ? CTX_C.borderSubtle : CTX_C.rose}
          glow={!isPhase2}
          style={{
            padding: "24px 28px",
            opacity: isPhase2
              ? interpolate(contextInject, [0, 1], [1, 0.48])
              : interpolate(ambiguousEnter, [0, 1], [0, 1]),
            scale: isPhase2
              ? interpolate(contextInject, [0, 1], [1, 0.96])
              : interpolate(ambiguousEnter, [0, 1], [0.94, 1]),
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
            <GlowingBadge
              label="CASE A · ISOLATED PROMPT"
              accent={CTX_C.rose}
              style={{ fontSize: 15, padding: "6px 14px" }}
            />
            <span
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: CTX_C.rose,
              }}
            >
              AMBIGUOUS ?
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: CTX_FONT,
                  fontSize: 34,
                  fontWeight: 700,
                  color: CTX_C.text,
                  marginBottom: 8,
                }}
              >
                &quot;এটা কীভাবে কাজ করে?&quot;
              </div>
              <div
                style={{
                  fontFamily: CTX_MONO,
                  fontSize: 18,
                  color: CTX_C.textMuted,
                }}
              >
                Missing subject → Database? API? Docker? RAG?
              </div>
            </div>

            {/* Ambiguity Radar */}
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: "50%",
                border: `2px solid ${CTX_C.rose}88`,
                background:
                  "radial-gradient(circle, rgba(244,63,94,0.22) 0%, transparent 72%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 4,
                  borderRadius: "50%",
                  borderTop: `3px solid ${CTX_C.rose}`,
                  rotate: `${radarAngle}deg`,
                }}
              />
              <span
                style={{
                  fontFamily: CTX_DISPLAY,
                  fontSize: 38,
                  fontWeight: 700,
                  color: CTX_C.rose,
                }}
              >
                ?
              </span>
            </div>
          </div>
        </GlassPanel>

        {/* Act 2 Card: Injected Context + Same Question */}
        <GlassPanel
          accent={CTX_C.electric}
          glow={isPhase2}
          style={{
            padding: "26px 28px",
            opacity: interpolate(contextInject, [0, 1], [0.15, 1]),
            scale: interpolate(contextInject, [0, 1], [0.92, 1]),
            translate: `0px ${interpolate(contextInject, [0, 1], [24, 0])}px`,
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
            <GlowingBadge
              label="CASE B · CONTEXT INJECTED"
              accent={CTX_C.electric}
              style={{ fontSize: 15, padding: "6px 14px" }}
            />
            <span
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: CTX_C.emerald,
              }}
            >
              ✓ RESOLVED
            </span>
          </div>

          {/* Prior Context Box */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 16,
              background: "rgba(0, 212, 255, 0.14)",
              border: `1.5px solid ${CTX_C.electric}88`,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: CTX_C.electric,
                letterSpacing: "0.1em",
                marginBottom: 6,
              }}
            >
              PRIOR CONTEXT
            </div>
            <div
              style={{
                fontFamily: CTX_FONT,
                fontSize: 28,
                fontWeight: 700,
                color: CTX_C.text,
              }}
            >
              &quot;আমি একটি RAG-based Chatbot তৈরি করছি।&quot;
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              paddingLeft: 18,
              marginBottom: 12,
            }}
          >
            <DataPulseSvg
              width={36}
              height={38}
              pathD="M 18 0 L 18 38"
              accent={CTX_C.emerald}
              active={isPhase2}
            />
            <span
              style={{
                fontFamily: CTX_FONT,
                fontSize: 24,
                fontWeight: 600,
                color: CTX_C.textMuted,
              }}
            >
              + &quot;এটা কীভাবে কাজ করে?&quot;
            </span>
          </div>

          {/* Resolved RAG Pipeline Visual */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 12,
              marginTop: 18,
              opacity: interpolate(ragEnter, [0, 1], [0, 1]),
              translate: `0px ${interpolate(ragEnter, [0, 1], [16, 0])}px`,
            }}
          >
            {RAG_STEPS.map((step, i) => (
              <div
                key={step.label}
                style={{
                  padding: "14px 12px",
                  borderRadius: 14,
                  background: "rgba(16, 185, 129, 0.12)",
                  border: `1px solid ${CTX_C.emerald}66`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: CTX_MONO,
                    fontSize: 13,
                    fontWeight: 700,
                    color: CTX_C.emerald,
                    marginBottom: 4,
                  }}
                >
                  0{i + 1}
                </div>
                <div
                  style={{
                    fontFamily: CTX_DISPLAY,
                    fontSize: 20,
                    fontWeight: 700,
                    color: CTX_C.text,
                  }}
                >
                  {step.label}
                </div>
                <div
                  style={{
                    fontFamily: CTX_MONO,
                    fontSize: 13,
                    color: CTX_C.textMuted,
                    marginTop: 4,
                  }}
                >
                  {step.desc}
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* Key Takeaway Strip */}
        <div
          style={{
            padding: "18px 24px",
            borderRadius: 18,
            background: "rgba(7, 17, 43, 0.88)",
            border: `1px solid ${CTX_C.borderElectric}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(ragEnter, [0, 1], [0, 1]),
          }}
        >
          <span
            style={{
              fontFamily: CTX_MONO,
              fontSize: 18,
              fontWeight: 700,
              color: CTX_C.electric,
            }}
          >
            KEY INSIGHT
          </span>
          <span
            style={{
              fontFamily: CTX_DISPLAY,
              fontSize: 24,
              fontWeight: 600,
              color: CTX_C.text,
            }}
          >
            Previous Information = Active Context
          </span>
        </div>
      </div>
    </CinematicShell>
  );
};

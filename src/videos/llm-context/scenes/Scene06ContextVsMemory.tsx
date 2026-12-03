import React from "react";
import { interpolate, spring } from "remotion";
import {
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
import {
  DataPulseSvg,
  GlassPanel,
  GlowingBadge,
  SectionHeader,
  SPRING_CINEMATIC,
  SPRING_SNAP,
} from "../components/GlassPrimitives";

export const Scene06ContextVsMemory: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps, voiceSec } = useCtxVoice("scene6");
  const isVertical = useIsVertical();

  const ctxEnter = spring({
    frame: Math.max(0, frame - Math.round(3.1 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });
  const memEnter = spring({
    frame: Math.max(0, frame - Math.round(7.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });
  const transferProgress = interpolate(voiceSec, [11.0, 13.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const transferPop = spring({
    frame: Math.max(0, frame - Math.round(11.1 * fps)),
    fps,
    config: SPRING_SNAP,
  });

  return (
    <CinematicShell
      sceneId="scene6"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={[
        { atSec: 0.25, type: "whoosh", volume: 0.2 },
        { atSec: 3.3, type: "pop", volume: 0.24 },
        { atSec: 7.5, type: "pop", volume: 0.24 },
        { atSec: 11.2, type: "chime", volume: 0.28 },
      ]}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: isVertical ? 28 : 20,
          justifyContent: "center",
        }}
      >
        <SectionHeader
          eyebrow="KEY DISTINCTION"
          title="Context ≠ Memory"
          accentWord="≠"
        />

        {/* Top Chamber: CONTEXT (Active Request Buffer) */}
        <GlassPanel
          glow={voiceSec >= 3.1}
          accent={CTX_C.electric}
          style={{
            padding: "28px 30px",
            opacity: interpolate(ctxEnter, [0, 1], [0.25, 1]),
            translate: `0px ${interpolate(ctxEnter, [0, 1], [20, 0])}px`,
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
              label="ACTIVE REQUEST BUFFER"
              accent={CTX_C.electric}
              style={{ fontSize: 15, padding: "6px 14px" }}
            />
            <span
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: CTX_C.electric,
              }}
            >
              EPHEMERAL · PER CALL
            </span>
          </div>

          <div
            style={{
              fontFamily: CTX_DISPLAY,
              fontSize: 44,
              fontWeight: 700,
              color: CTX_C.text,
              marginBottom: 10,
            }}
          >
            CONTEXT
          </div>
          <div
            style={{
              fontFamily: CTX_MONO,
              fontSize: 19,
              color: CTX_C.textMuted,
              lineHeight: 1.45,
              marginBottom: 18,
            }}
          >
            Information passed directly with the current LLM request.
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["Current Prompt", "Active Thread", "Injected Facts"].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: CTX_MONO,
                  fontSize: 16,
                  fontWeight: 600,
                  color: CTX_C.text,
                  padding: "8px 14px",
                  borderRadius: 10,
                  background: "rgba(0, 212, 255, 0.14)",
                  border: `1px solid ${CTX_C.borderElectric}`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </GlassPanel>

        {/* Upward Animated Retrieval Link: MEMORY → CONTEXT */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            margin: "-8px 0",
          }}
        >
          <DataPulseSvg
            width={64}
            height={88}
            pathD="M 32 88 L 32 0"
            accent={CTX_C.emerald}
            progress={Math.max(0.2, transferProgress)}
            active={voiceSec >= 10.6}
          />
          <div
            style={{
              padding: "12px 22px",
              borderRadius: 14,
              background: "rgba(16, 185, 129, 0.14)",
              border: `1.5px solid ${CTX_C.emerald}77`,
              boxShadow:
                voiceSec >= 11.0 ? `0 0 24px ${CTX_C.emeraldGlow}` : "none",
              opacity: interpolate(transferPop, [0, 1], [0.25, 1]),
              scale: interpolate(transferPop, [0, 1], [0.92, 1]),
            }}
          >
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: CTX_C.emerald,
                letterSpacing: "0.08em",
              }}
            >
              ↑ RETRIEVE & INJECT ON DEMAND
            </div>
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 14,
                color: CTX_C.textMuted,
                marginTop: 4,
              }}
            >
              Stored Memory becomes part of Context when needed
            </div>
          </div>
        </div>

        {/* Bottom Chamber: MEMORY (Persistent Storage Vault) */}
        <GlassPanel
          glow={voiceSec >= 7.4}
          accent={CTX_C.indigo}
          style={{
            padding: "28px 30px",
            opacity: interpolate(memEnter, [0, 1], [0.25, 1]),
            translate: `0px ${interpolate(memEnter, [0, 1], [20, 0])}px`,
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
              label="PERSISTENT STORAGE VAULT"
              accent={CTX_C.indigo}
              style={{ fontSize: 15, padding: "6px 14px" }}
            />
            <span
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: CTX_C.indigo,
              }}
            >
              LONG-TERM · SAVED
            </span>
          </div>

          <div
            style={{
              fontFamily: CTX_DISPLAY,
              fontSize: 44,
              fontWeight: 700,
              color: CTX_C.text,
              marginBottom: 10,
            }}
          >
            MEMORY
          </div>
          <div
            style={{
              fontFamily: CTX_MONO,
              fontSize: 19,
              color: CTX_C.textMuted,
              lineHeight: 1.45,
              marginBottom: 18,
            }}
          >
            Information saved in a database for future sessions &amp; recall.
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["User Preferences", "Past Sessions", "Vector Store"].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: CTX_MONO,
                  fontSize: 16,
                  fontWeight: 600,
                  color: CTX_C.text,
                  padding: "8px 14px",
                  borderRadius: 10,
                  background: "rgba(99, 102, 241, 0.16)",
                  border: `1px solid ${CTX_C.indigo}66`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </GlassPanel>
      </div>
    </CinematicShell>
  );
};

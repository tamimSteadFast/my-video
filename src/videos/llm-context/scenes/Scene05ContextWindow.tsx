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
  GlassPanel,
  GlowingBadge,
  SectionHeader,
  SPRING_CINEMATIC,
  SPRING_SNAP,
  TokenChip,
} from "../components/GlassPrimitives";

const WINDOW_TOKENS = [
  { text: "System", id: 101, accent: CTX_C.indigo },
  { text: "History", id: 248, accent: CTX_C.blueSoft },
  { text: "RAG_Doc", id: 519, accent: CTX_C.emerald },
  { text: "User_Q", id: 742, accent: CTX_C.electric },
  { text: "Output", id: 904, accent: CTX_C.electricBright },
] as const;

const MODEL_CAPACITIES = [
  { label: "Compact Models", tokens: "8K", pct: 18, accent: CTX_C.blueSoft, atSec: 11.2 },
  { label: "Standard LLMs", tokens: "32K", pct: 38, accent: CTX_C.indigo, atSec: 11.7 },
  { label: "Frontier Models", tokens: "128K", pct: 68, accent: CTX_C.electric, atSec: 12.2 },
  { label: "Long-Context LLMs", tokens: "1M+", pct: 100, accent: CTX_C.emerald, atSec: 12.7 },
] as const;

export const Scene05ContextWindow: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps, voiceSec } = useCtxVoice("scene5");
  const isVertical = useIsVertical();

  const vaultEnter = spring({
    frame: Math.max(0, frame - Math.round(1.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const fillRatio = interpolate(voiceSec, [3.0, 9.8], [0.12, 0.84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const usedTokens = Math.round(fillRatio * 128000);

  return (
    <CinematicShell
      sceneId="scene5"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={[
        { atSec: 0.25, type: "whoosh", volume: 0.2 },
        { atSec: 3.2, type: "pop", volume: 0.24 },
        { atSec: 7.5, type: "click", volume: 0.24 },
        { atSec: 11.3, type: "chime", volume: 0.26 },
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
        <SectionHeader
          eyebrow="TOKEN CAPACITY LIMIT"
          title="Understanding Context Window"
          accentWord="Context Window"
        />

        {/* 3D Calibrated Context Window Glass Vault */}
        <GlassPanel
          glow
          accent={CTX_C.electric}
          style={{
            padding: "28px 30px",
            opacity: interpolate(vaultEnter, [0, 1], [0, 1]),
            scale: interpolate(vaultEnter, [0, 1], [0.94, 1]),
            transform: "perspective(1000px) rotateX(3deg)",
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
            <GlowingBadge
              label="ACTIVE TOKEN WINDOW"
              style={{ fontSize: 15, padding: "6px 14px" }}
            />
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: CTX_C.electric,
              }}
            >
              {usedTokens.toLocaleString()} / 128,000 TOKENS
            </div>
          </div>

          {/* Token Stream Inside Window Frame */}
          <div
            style={{
              padding: "22px 20px",
              borderRadius: 18,
              background: "rgba(2, 6, 23, 0.85)",
              border: `2px dashed ${CTX_C.electric}66`,
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              justifyContent: "center",
              marginBottom: 22,
            }}
          >
            {WINDOW_TOKENS.map((tok, i) => (
              <TokenChip
                key={tok.text}
                text={tok.text}
                tokenId={tok.id}
                accent={tok.accent}
                delayFrames={Math.round((3.0 + i * 1.1) * fps)}
              />
            ))}
          </div>

          {/* Segmented Capacity Gauge */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: CTX_MONO,
                fontSize: 15,
                color: CTX_C.textMuted,
              }}
            >
              <span>INPUT TOKENS + GENERATION TOKENS</span>
              <span style={{ color: CTX_C.electric, fontWeight: 700 }}>
                {Math.round(fillRatio * 100)}% CAPACITY
              </span>
            </div>
            <div
              style={{
                height: 22,
                borderRadius: 999,
                background: "rgba(15, 23, 42, 0.9)",
                border: `1px solid ${CTX_C.borderElectric}`,
                overflow: "hidden",
                padding: 3,
              }}
            >
              <div
                style={{
                  width: `${fillRatio * 100}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${CTX_C.blue}, ${CTX_C.electric}, ${CTX_C.emerald})`,
                  boxShadow: `0 0 20px ${CTX_C.cyanGlow}`,
                }}
              />
            </div>
          </div>
        </GlassPanel>

        {/* Model Capacity Comparison Bars */}
        <GlassPanel
          accent={CTX_C.blueSoft}
          style={{
            padding: "26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontFamily: CTX_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: CTX_C.text,
              }}
            >
              Capacity Varies by Model
            </div>
            <span
              style={{
                fontFamily: CTX_MONO,
                fontSize: 15,
                color: CTX_C.textDim,
              }}
            >
              MAX WINDOW SIZE
            </span>
          </div>

          {MODEL_CAPACITIES.map((row) => {
            const barSpring = spring({
              frame: Math.max(0, frame - Math.round(row.atSec * fps)),
              fps,
              config: SPRING_SNAP,
            });
            const widthPct = interpolate(barSpring, [0, 1], [0, row.pct]);

            return (
              <div
                key={row.label}
                style={{ display: "flex", flexDirection: "column", gap: 8 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: CTX_DISPLAY,
                      fontSize: 22,
                      fontWeight: 600,
                      color: CTX_C.textMuted,
                    }}
                  >
                    {row.label}
                  </span>
                  <span
                    style={{
                      fontFamily: CTX_MONO,
                      fontSize: 22,
                      fontWeight: 700,
                      color: row.accent,
                    }}
                  >
                    {row.tokens} Tokens
                  </span>
                </div>
                <div
                  style={{
                    height: 14,
                    borderRadius: 999,
                    background: "rgba(15, 23, 42, 0.85)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${widthPct}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${row.accent}88, ${row.accent})`,
                      boxShadow: `0 0 14px ${row.accent}66`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </GlassPanel>
      </div>
    </CinematicShell>
  );
};

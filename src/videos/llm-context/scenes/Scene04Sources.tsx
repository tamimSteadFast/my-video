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
  DataPulseSvg,
  GlassPanel,
  SectionHeader,
  SPRING_CINEMATIC,
  SPRING_SNAP,
} from "../components/GlassPrimitives";

const SOURCES = [
  {
    id: "prompt",
    num: "01",
    label: "User Prompt",
    detail: "Live request & parameters",
    atSec: 4.2,
    accent: CTX_C.electric,
  },
  {
    id: "history",
    num: "02",
    label: "Conversation History",
    detail: "Multi-turn chat state",
    atSec: 5.5,
    accent: CTX_C.blueSoft,
  },
  {
    id: "system",
    num: "03",
    label: "System Instructions",
    detail: "Persona, guardrails & schema",
    atSec: 7.0,
    accent: CTX_C.indigo,
  },
  {
    id: "db",
    num: "04",
    label: "Database (SQL / Vector)",
    detail: "User records & embeddings",
    atSec: 8.5,
    accent: CTX_C.emerald,
  },
  {
    id: "docs",
    num: "05",
    label: "External Documents",
    detail: "PDFs, APIs & knowledge base",
    atSec: 9.9,
    accent: CTX_C.electricBright,
  },
] as const;

export const Scene04Sources: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps, voiceSec } = useCtxVoice("scene4");
  const isVertical = useIsVertical();

  const engineerHighlight = spring({
    frame: Math.max(0, frame - Math.round(11.3 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <CinematicShell
      sceneId="scene4"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={[
        { atSec: 0.25, type: "whoosh", volume: 0.2 },
        { atSec: 4.3, type: "pop", volume: 0.22 },
        { atSec: 5.6, type: "pop", volume: 0.22 },
        { atSec: 7.1, type: "pop", volume: 0.22 },
        { atSec: 8.6, type: "pop", volume: 0.22 },
        { atSec: 10.0, type: "pop", volume: 0.22 },
        { atSec: 11.5, type: "chime", volume: 0.26 },
      ]}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: isVertical ? 22 : 18,
          justifyContent: "space-between",
        }}
      >
        <SectionHeader
          eyebrow="AI APPLICATION ARCHITECTURE"
          title="5 Sources of LLM Context"
          accentWord="5 Sources"
        />

        {/* 5 Context Source Nodes */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 13,
          }}
        >
          {SOURCES.map((src) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(src.atSec * fps)),
              fps,
              config: SPRING_SNAP,
            });
            const lit = voiceSec >= src.atSec;

            return (
              <GlassPanel
                key={src.id}
                accent={src.accent}
                glow={lit}
                borderRadius={18}
                style={{
                  padding: "16px 22px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: interpolate(enter, [0, 1], [0.24, 1]),
                  translate: `${interpolate(enter, [0, 1], [-22, 0])}px 0px`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: `${src.accent}22`,
                      border: `1.5px solid ${src.accent}77`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: CTX_MONO,
                      fontSize: 19,
                      fontWeight: 700,
                      color: src.accent,
                      flexShrink: 0,
                    }}
                  >
                    {src.num}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: CTX_DISPLAY,
                        fontSize: 27,
                        fontWeight: 700,
                        color: CTX_C.text,
                      }}
                    >
                      {src.label}
                    </div>
                    <div
                      style={{
                        fontFamily: CTX_MONO,
                        fontSize: 16,
                        color: CTX_C.textMuted,
                      }}
                    >
                      {src.detail}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: CTX_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    color: lit ? src.accent : CTX_C.textDim,
                    padding: "6px 12px",
                    borderRadius: 999,
                    background: lit ? `${src.accent}1C` : "rgba(15,23,42,0.5)",
                    border: `1px solid ${lit ? `${src.accent}66` : CTX_C.borderSubtle}`,
                  }}
                >
                  {lit ? "STREAMING" : "STANDBY"}
                </div>
              </GlassPanel>
            );
          })}
        </div>

        {/* Data Funnel Connector */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: -8,
            marginBottom: -8,
          }}
        >
          <DataPulseSvg
            width={420}
            height={54}
            pathD="M 70 0 C 70 30, 210 24, 210 54 M 350 0 C 350 30, 210 24, 210 54 M 210 0 L 210 54"
            progress={interpolate(voiceSec, [4.2, 11.5], [0.25, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </div>

        {/* AI Engineer Orchestrator → LLM Engine */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 18,
            alignItems: "stretch",
            opacity: interpolate(engineerHighlight, [0, 1], [0.65, 1]),
            scale: interpolate(engineerHighlight, [0, 1], [0.97, 1]),
          }}
        >
          <EngineerPlate
            src={CTX_ASSETS.engineerArchitect}
            height={isVertical ? 255 : 210}
            badge="AI ENGINEER"
            sublabel="COLLECTS & PACKS"
            zoomFrom={1.04}
            zoomTo={1.12}
          />

          <GlassPanel
            glow
            accent={CTX_C.electric}
            style={{
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 18,
                background:
                  "linear-gradient(135deg, rgba(0,212,255,0.32), rgba(37,99,235,0.42))",
                border: `2px solid ${CTX_C.electric}`,
                boxShadow: `0 0 28px ${CTX_C.cyanGlow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: CTX_MONO,
                fontSize: 22,
                fontWeight: 700,
                color: CTX_C.text,
              }}
            >
              LLM
            </div>
            <div
              style={{
                fontFamily: CTX_DISPLAY,
                fontSize: 26,
                fontWeight: 700,
                color: CTX_C.text,
              }}
            >
              Unified Context
            </div>
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 15,
                color: CTX_C.electric,
              }}
            >
              5 STREAMS → 1 PAYLOAD
            </div>
          </GlassPanel>
        </div>
      </div>
    </CinematicShell>
  );
};

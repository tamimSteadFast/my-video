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

const MODULES = [
  {
    code: "01",
    title: "User Query",
    sub: "Current user prompt & intent",
    atSec: 8.6,
    accent: CTX_C.electric,
  },
  {
    code: "02",
    title: "Conversation History",
    sub: "Previous turns & assistant replies",
    atSec: 10.2,
    accent: CTX_C.blueSoft,
  },
  {
    code: "03",
    title: "System Instructions",
    sub: "Role, tone, constraints & rules",
    atSec: 11.9,
    accent: CTX_C.indigo,
  },
  {
    code: "04",
    title: "Supporting Documents",
    sub: "Retrieved knowledge & references",
    atSec: 13.4,
    accent: CTX_C.emerald,
  },
] as const;

export const Scene02Definition: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps, voiceSec } = useCtxVoice("scene2");
  const isVertical = useIsVertical();

  const coreEnter = spring({
    frame: Math.max(0, frame - Math.round(1.0 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const pulseScale = 1 + Math.sin(frame / 12) * 0.035;

  return (
    <CinematicShell
      sceneId="scene2"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={[
        { atSec: 0.2, type: "whoosh", volume: 0.2 },
        { atSec: 8.7, type: "pop", volume: 0.24 },
        { atSec: 10.3, type: "pop", volume: 0.24 },
        { atSec: 12.0, type: "pop", volume: 0.24 },
        { atSec: 13.5, type: "chime", volume: 0.26 },
      ]}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: isVertical ? 26 : 22,
          justifyContent: "space-between",
        }}
      >
        <SectionHeader
          eyebrow="CORE DEFINITION"
          title="What is Context in an LLM?"
          accentWord="Context"
        />

        {/* Compact Engineer Strip */}
        <EngineerPlate
          src={CTX_ASSETS.engineerArchitect}
          height={isVertical ? 260 : 190}
          badge="CONTEXT ASSEMBLY"
          sublabel="INPUT → LLM"
          zoomFrom={1.02}
          zoomTo={1.09}
          panXFrom={-6}
          panXTo={8}
        />

        {/* 4 Context Modules feeding into LLM Core */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
            perspective: "1000px",
          }}
        >
          {MODULES.map((m, idx) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(m.atSec * fps)),
              fps,
              config: SPRING_SNAP,
            });
            const isActive = voiceSec >= m.atSec;

            return (
              <GlassPanel
                key={m.code}
                accent={m.accent}
                glow={isActive}
                borderRadius={20}
                style={{
                  padding: "20px 22px",
                  opacity: interpolate(enter, [0, 1], [0.22, 1]),
                  scale: interpolate(enter, [0, 1], [0.92, 1]),
                  translate: `0px ${interpolate(enter, [0, 1], [18, 0])}px`,
                  transform: `rotateY(${idx % 2 === 0 ? 4 : -4}deg)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: CTX_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: m.accent,
                      padding: "4px 10px",
                      borderRadius: 8,
                      background: `${m.accent}20`,
                    }}
                  >
                    MODULE {m.code}
                  </span>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: isActive ? m.accent : CTX_C.textDim,
                      boxShadow: isActive ? `0 0 12px ${m.accent}` : "none",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: CTX_DISPLAY,
                    fontSize: 28,
                    fontWeight: 700,
                    color: CTX_C.text,
                    marginBottom: 6,
                  }}
                >
                  {m.title}
                </div>
                <div
                  style={{
                    fontFamily: CTX_MONO,
                    fontSize: 16,
                    color: CTX_C.textMuted,
                    lineHeight: 1.35,
                  }}
                >
                  {m.sub}
                </div>
              </GlassPanel>
            );
          })}
        </div>

        {/* Converging Data Lines */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: -10,
            marginBottom: -10,
          }}
        >
          <DataPulseSvg
            width={520}
            height={72}
            pathD="M 60 0 C 60 44, 260 28, 260 72 M 460 0 C 460 44, 260 28, 260 72 M 260 0 L 260 72"
            progress={interpolate(voiceSec, [4.5, 9.0], [0.25, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </div>

        {/* Central 3D LLM Core */}
        <GlassPanel
          glow
          accent={CTX_C.electric}
          style={{
            padding: "26px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            scale: interpolate(coreEnter, [0, 1], [0.92, 1]),
          }}
        >
          <div>
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: CTX_C.electric,
                letterSpacing: "0.12em",
                marginBottom: 6,
              }}
            >
              PROMPT + CONTEXT → INFERENCE
            </div>
            <div
              style={{
                fontFamily: CTX_DISPLAY,
                fontSize: 44,
                fontWeight: 700,
                color: CTX_C.text,
              }}
            >
              LLM Neural Core
            </div>
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 17,
                color: CTX_C.textMuted,
                marginTop: 6,
              }}
            >
              Generates accurate, context-aware output
            </div>
          </div>

          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 24,
              background:
                "radial-gradient(circle at 35% 35%, #38E8FF 0%, #2563EB 55%, #07112B 100%)",
              border: `2px solid ${CTX_C.electric}`,
              boxShadow: `0 0 38px ${CTX_C.cyanGlow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: CTX_MONO,
              fontSize: 26,
              fontWeight: 700,
              color: CTX_C.text,
              scale: `${pulseScale}`,
            }}
          >
            LLM
          </div>
        </GlassPanel>
      </div>
    </CinematicShell>
  );
};

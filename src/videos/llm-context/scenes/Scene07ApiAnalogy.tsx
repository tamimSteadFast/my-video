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
  SectionHeader,
  SPRING_CINEMATIC,
  SPRING_SNAP,
} from "../components/GlassPrimitives";

const PAYLOAD_LINES = [
  { key: '"model":', val: '"llm-4-turbo",', color: CTX_C.textMuted, atSec: 4.5 },
  {
    key: '"system":',
    val: '"Senior AI Assistant",',
    color: CTX_C.indigo,
    atSec: 5.4,
  },
  {
    key: '"history":',
    val: '["Building RAG Chatbot"],',
    color: CTX_C.blueSoft,
    atSec: 6.4,
  },
  {
    key: '"context":',
    val: '["vector_search_docs.md"],',
    color: CTX_C.electric,
    atSec: 7.4,
  },
  {
    key: '"query":',
    val: '"How does retrieval work?"',
    color: CTX_C.emerald,
    atSec: 8.4,
  },
] as const;

export const Scene07ApiAnalogy: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps, voiceSec } = useCtxVoice("scene7");
  const isVertical = useIsVertical();

  const compareEnter = spring({
    frame: Math.max(0, frame - Math.round(10.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <CinematicShell
      sceneId="scene7"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={[
        { atSec: 0.25, type: "whoosh", volume: 0.2 },
        { atSec: 5.2, type: "click", volume: 0.22 },
        { atSec: 7.4, type: "pop", volume: 0.24 },
        { atSec: 10.8, type: "riser", volume: 0.24 },
      ]}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: isVertical ? 30 : 18,
          justifyContent: "center",
        }}
      >
        <SectionHeader
          eyebrow="SOFTWARE ENGINEERING ANALOGY"
          title="API Payload = LLM Context"
          accentWord="LLM Context"
        />

        {/* Engineer Coding Plate */}
        <EngineerPlate
          src={CTX_ASSETS.engineerArchitect}
          height={isVertical ? 280 : 200}
          badge="BACKEND → AI ENGINEERING"
          sublabel="POST /v1/chat/completions"
          zoomFrom={1.03}
          zoomTo={1.11}
          panXFrom={-8}
          panXTo={6}
        />

        {/* Realistic Dark-Mode API Request Inspector */}
        <GlassPanel
          glow
          accent={CTX_C.electric}
          style={{
            padding: "24px 26px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: 14,
              marginBottom: 16,
              borderBottom: `1px solid ${CTX_C.borderSubtle}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontFamily: CTX_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: "#020617",
                  backgroundColor: CTX_C.electric,
                  padding: "4px 10px",
                  borderRadius: 6,
                }}
              >
                POST
              </span>
              <span
                style={{
                  fontFamily: CTX_MONO,
                  fontSize: 19,
                  fontWeight: 600,
                  color: CTX_C.text,
                }}
              >
                /v1/llm/generate
              </span>
            </div>
            <span
              style={{
                fontFamily: CTX_MONO,
                fontSize: 14,
                color: CTX_C.emerald,
              }}
            >
              200 OK · JSON
            </span>
          </div>

          <div
            style={{
              fontFamily: CTX_MONO,
              fontSize: 21,
              lineHeight: 1.65,
              color: CTX_C.textDim,
            }}
          >
            <div>{"{"}</div>
            {PAYLOAD_LINES.map((line) => {
              const pop = spring({
                frame: Math.max(0, frame - Math.round(line.atSec * fps)),
                fps,
                config: SPRING_SNAP,
              });
              const active = voiceSec >= line.atSec;

              return (
                <div
                  key={line.key}
                  style={{
                    paddingLeft: 26,
                    paddingTop: 3,
                    paddingBottom: 3,
                    borderRadius: 8,
                    background: active ? `${line.color}14` : "transparent",
                    opacity: interpolate(pop, [0, 1], [0.3, 1]),
                    translate: `${interpolate(pop, [0, 1], [14, 0])}px 0px`,
                    display: "flex",
                    gap: 12,
                  }}
                >
                  <span style={{ color: CTX_C.textMuted, fontWeight: 600 }}>
                    {line.key}
                  </span>
                  <span style={{ color: line.color, fontWeight: 700 }}>
                    {line.val}
                  </span>
                </div>
              );
            })}
            <div>{"}"}</div>
          </div>
        </GlassPanel>

        {/* Clean Context vs Poor Context Impact Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
            opacity: interpolate(compareEnter, [0, 1], [0.2, 1]),
            translate: `0px ${interpolate(compareEnter, [0, 1], [20, 0])}px`,
          }}
        >
          <GlassPanel
            accent={CTX_C.emerald}
            glow={voiceSec >= 10.6}
            borderRadius={20}
            style={{ padding: "20px 22px" }}
          >
            <GlowingBadge
              label="CLEAN CONTEXT"
              accent={CTX_C.emerald}
              style={{ fontSize: 13, padding: "5px 12px", marginBottom: 12 }}
            />
            <div
              style={{
                fontFamily: CTX_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: CTX_C.text,
                marginBottom: 6,
              }}
            >
              Accurate Reply
            </div>
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                color: CTX_C.textMuted,
              }}
            >
              Grounded, precise &amp; production-ready
            </div>
          </GlassPanel>

          <GlassPanel
            accent={CTX_C.rose}
            glow={voiceSec >= 11.4}
            borderRadius={20}
            style={{ padding: "20px 22px" }}
          >
            <GlowingBadge
              label="POOR CONTEXT"
              accent={CTX_C.rose}
              style={{ fontSize: 13, padding: "5px 12px", marginBottom: 12 }}
            />
            <div
              style={{
                fontFamily: CTX_DISPLAY,
                fontSize: 28,
                fontWeight: 700,
                color: CTX_C.text,
                marginBottom: 6,
              }}
            >
              Wrong / Irrelevant
            </div>
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                color: CTX_C.textMuted,
              }}
            >
              Hallucinations &amp; off-topic output
            </div>
          </GlassPanel>
        </div>
      </div>
    </CinematicShell>
  );
};

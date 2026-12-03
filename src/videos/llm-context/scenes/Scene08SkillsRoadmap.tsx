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
  GlowingBadge,
  SectionHeader,
  SPRING_CINEMATIC,
  SPRING_SNAP,
} from "../components/GlassPrimitives";

const SKILLS = [
  {
    num: "01",
    title: "Context Management",
    desc: "Pruning, ranking & structuring inputs",
    atSec: 1.8,
    accent: CTX_C.electric,
  },
  {
    num: "02",
    title: "Tokenization",
    desc: "Counting & optimizing token budgets",
    atSec: 3.4,
    accent: CTX_C.blueSoft,
  },
  {
    num: "03",
    title: "Context Window",
    desc: "Managing limits & latency tradeoffs",
    atSec: 5.0,
    accent: CTX_C.indigo,
  },
  {
    num: "04",
    title: "Context Engineering",
    desc: "End-to-end dynamic context pipelines",
    atSec: 6.5,
    accent: CTX_C.emerald,
  },
] as const;

export const Scene08SkillsRoadmap: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps, voiceSec } = useCtxVoice("scene8");
  const isVertical = useIsVertical();

  const apexEnter = spring({
    frame: Math.max(0, frame - Math.round(8.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <CinematicShell
      sceneId="scene8"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={[
        { atSec: 0.25, type: "whoosh", volume: 0.2 },
        { atSec: 1.9, type: "pop", volume: 0.22 },
        { atSec: 3.5, type: "pop", volume: 0.22 },
        { atSec: 5.1, type: "pop", volume: 0.22 },
        { atSec: 6.6, type: "pop", volume: 0.24 },
        { atSec: 8.6, type: "chime", volume: 0.28 },
      ]}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: isVertical ? 24 : 18,
          justifyContent: "space-between",
        }}
      >
        <SectionHeader
          eyebrow="AI ENGINEER ROADMAP"
          title="4 Pillars You Must Master"
          accentWord="4 Pillars"
        />

        {/* Engineer Portrait Header */}
        <EngineerPlate
          src={CTX_ASSETS.engineerConfident}
          height={isVertical ? 300 : 210}
          badge="AI ENGINEERING MASTERY"
          sublabel="PRODUCTION SKILLS"
          zoomFrom={1.03}
          zoomTo={1.11}
          panXFrom={4}
          panXTo={-6}
        />

        {/* 4 Isometric Skill Pillars */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {SKILLS.map((skill) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(skill.atSec * fps)),
              fps,
              config: SPRING_SNAP,
            });
            const lit = voiceSec >= skill.atSec;

            return (
              <GlassPanel
                key={skill.num}
                accent={skill.accent}
                glow={lit}
                borderRadius={20}
                style={{
                  padding: "20px 22px",
                  opacity: interpolate(enter, [0, 1], [0.22, 1]),
                  scale: interpolate(enter, [0, 1], [0.92, 1]),
                  translate: `0px ${interpolate(enter, [0, 1], [18, 0])}px`,
                }}
              >
                <div
                  style={{
                    fontFamily: CTX_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                    color: skill.accent,
                    marginBottom: 8,
                  }}
                >
                  PILLAR {skill.num}
                </div>
                <div
                  style={{
                    fontFamily: CTX_DISPLAY,
                    fontSize: 27,
                    fontWeight: 700,
                    color: CTX_C.text,
                    marginBottom: 6,
                  }}
                >
                  {skill.title}
                </div>
                <div
                  style={{
                    fontFamily: CTX_MONO,
                    fontSize: 15,
                    color: CTX_C.textMuted,
                    lineHeight: 1.35,
                  }}
                >
                  {skill.desc}
                </div>
              </GlassPanel>
            );
          })}
        </div>

        {/* Energy Connector to Apex Systems */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: -8,
            marginBottom: -8,
          }}
        >
          <DataPulseSvg
            width={440}
            height={48}
            pathD="M 110 0 L 110 48 M 330 0 L 330 48"
            accent={CTX_C.electric}
            progress={interpolate(voiceSec, [7.5, 9.5], [0.2, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </div>

        {/* Apex Outcomes: Advanced RAG & AI Agents */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
            opacity: interpolate(apexEnter, [0, 1], [0.2, 1]),
            scale: interpolate(apexEnter, [0, 1], [0.94, 1]),
          }}
        >
          <GlassPanel
            glow
            accent={CTX_C.electric}
            borderRadius={22}
            style={{
              padding: "22px 24px",
              textAlign: "center",
            }}
          >
            <GlowingBadge
              label="UNLOCKS"
              accent={CTX_C.electric}
              style={{ fontSize: 13, padding: "4px 12px", marginBottom: 10 }}
            />
            <div
              style={{
                fontFamily: CTX_DISPLAY,
                fontSize: 32,
                fontWeight: 700,
                color: CTX_C.text,
              }}
            >
              Advanced RAG
            </div>
          </GlassPanel>

          <GlassPanel
            glow
            accent={CTX_C.emerald}
            borderRadius={22}
            style={{
              padding: "22px 24px",
              textAlign: "center",
            }}
          >
            <GlowingBadge
              label="UNLOCKS"
              accent={CTX_C.emerald}
              style={{ fontSize: 13, padding: "4px 12px", marginBottom: 10 }}
            />
            <div
              style={{
                fontFamily: CTX_DISPLAY,
                fontSize: 32,
                fontWeight: 700,
                color: CTX_C.text,
              }}
            >
              AI Agents
            </div>
          </GlassPanel>
        </div>
      </div>
    </CinematicShell>
  );
};

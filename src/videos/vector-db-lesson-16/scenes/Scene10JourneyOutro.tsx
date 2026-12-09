import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  PillTag,
  SPRING_BOUNCY,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useVecVoice,
} from "../components/VectorDbPrimitives3D";
import { VDB_C, VDB_DISPLAY, VDB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.8, type: "chime", volume: 0.36 },
];

const STEPS = [
  { label: "01 · Understand Concepts", color: VDB_C.cyanNeon },
  { label: "02 · Build Real Projects", color: VDB_C.violetBright },
  { label: "03 · Ship AI Systems", color: VDB_C.emeraldBright },
] as const;

export const Scene10JourneyOutro: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps } = useVecVoice("scene10");

  const stepsEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  const pulse = 1 + 0.025 * Math.sin(frame * 0.16);

  return (
    <SceneFrame
      sceneId="scene10"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.99, 1.024]}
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
          badge="STEP-BY-STEP AI ENGINEERING"
          title="LEARN · BUILD · SHIP"
          subtitle="FROM FUNDAMENTALS TO PRODUCTION PROJECTS"
          accent={VDB_C.violetBright}
        />

        {/* Step-by-Step Progression */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            opacity: interpolate(stepsEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(stepsEnter, [0, 1], [22, 0])}px)`,
          }}
        >
          {STEPS.map((st, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - Math.round((0.6 + idx * 0.7) * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            return (
              <div
                key={st.label}
                style={{
                  opacity: interpolate(pop, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(pop, [0, 1], [idx * 14 - 14, 0])}px)`,
                }}
              >
                <HoloCard3D accent={st.color} padding="20px 24px">
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: VDB_DISPLAY, fontSize: 28, fontWeight: 700, color: VDB_C.text }}>
                      {st.label}
                    </span>
                    <span style={{ fontFamily: VDB_MONO, fontSize: 22, fontWeight: 700, color: st.color }}>
                      ★
                    </span>
                  </div>
                </HoloCard3D>
              </div>
            );
          })}
        </div>

        {/* Hero CTA Card */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(ctaEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(ctaEnter, [0, 1], [0.88, 1]) * pulse})`,
          }}
        >
          <div
            style={{
              padding: "28px 26px",
              borderRadius: 26,
              background: `linear-gradient(135deg, rgba(139, 92, 246, 0.30) 0%, rgba(34, 211, 238, 0.24) 100%)`,
              border: `2px solid ${VDB_C.cyanNeon}`,
              boxShadow: `0 0 42px ${VDB_C.cyanGlow}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              textAlign: "center",
            }}
          >
            <PillTag label="AI ENGINEER JOURNEY" accent={VDB_C.emeraldBright} />
            <div style={{ fontFamily: VDB_DISPLAY, fontSize: 36, fontWeight: 700, color: VDB_C.text, lineHeight: 1.18 }}>
              Want to Become an AI Engineer?
            </div>
            <div style={{ fontFamily: VDB_MONO, fontSize: 20, fontWeight: 700, color: VDB_C.cyanBright }}>
              FOLLOW & STAY CONNECTED FOR LESSON 17 →
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
};

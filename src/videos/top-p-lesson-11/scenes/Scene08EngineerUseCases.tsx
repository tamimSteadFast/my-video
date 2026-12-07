import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTopPVoice,
} from "../components/TopPPrimitives3D";
import { TOPP_C, TOPP_DISPLAY, TOPP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.2, type: "pop", volume: 0.24 },
  { atSec: 6.2, type: "pop", volume: 0.24 },
  { atSec: 8.2, type: "pop", volume: 0.24 },
  { atSec: 10.6, type: "chime", volume: 0.26 },
];

const APPS = [
  {
    name: "AI Chatbot",
    topP: "0.70",
    temp: "0.4",
    role: "Accurate, grounded customer support",
    accent: TOPP_C.cyan,
    delaySec: 4.2,
  },
  {
    name: "Content Generation",
    topP: "0.90",
    temp: "0.8",
    role: "Rich, expressive copy & storytelling",
    accent: TOPP_C.magenta,
    delaySec: 6.2,
  },
  {
    name: "Conversational AI",
    topP: "0.80",
    temp: "0.7",
    role: "Natural, human-like dialogue flow",
    accent: TOPP_C.emerald,
    delaySec: 8.2,
  },
] as const;

export const Scene08EngineerUseCases: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTopPVoice("scene8");

  const codeEnter = spring({
    frame: Math.max(0, frame - Math.round(1.0 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const activeAppIdx = voiceSec >= 8.2 ? 2 : voiceSec >= 6.2 ? 1 : 0;
  const activeApp = APPS[activeAppIdx];

  return (
    <SceneFrame
      sceneId="scene8"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-12, 0]}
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
          badge="AI ENGINEERING IN PRODUCTION"
          title="REAL-WORLD CONFIG"
          subtitle="TUNE SAMPLING PARAMETERS PER APP"
          accent={TOPP_C.emerald}
        />

        {/* Production API Config Card */}
        <HoloPanel3D
          accent={activeApp.accent}
          glow
          style={{
            width: "100%",
            padding: "22px 26px",
            opacity: interpolate(codeEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(codeEnter, [0, 1], [22, 0])}px)`,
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
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: TOPP_C.rose }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: TOPP_C.amber }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: TOPP_C.emerald }} />
            </div>
            <span
              style={{
                fontFamily: TOPP_MONO,
                fontSize: 14,
                fontWeight: 700,
                color: activeApp.accent,
              }}
            >
              llm.config.json · {activeApp.name.toUpperCase()}
            </span>
          </div>

          <div
            style={{
              padding: "18px 20px",
              borderRadius: 16,
              background: "rgba(3, 6, 22, 0.85)",
              border: `1px solid ${TOPP_C.borderSubtle}`,
              fontFamily: TOPP_MONO,
              fontSize: 22,
              lineHeight: 1.55,
              color: TOPP_C.textMuted,
            }}
          >
            <div>{"{"}</div>
            <div style={{ paddingLeft: 24 }}>
              <span style={{ color: TOPP_C.cyanBright }}>&quot;model&quot;</span>:{" "}
              <span style={{ color: TOPP_C.emeraldBright }}>&quot;llm-production&quot;</span>,
            </div>
            <div style={{ paddingLeft: 24 }}>
              <span style={{ color: TOPP_C.cyanBright }}>&quot;temperature&quot;</span>:{" "}
              <span style={{ color: TOPP_C.amberBright }}>{activeApp.temp}</span>,
            </div>
            <div
              style={{
                paddingLeft: 24,
                marginTop: 4,
                paddingTop: 4,
                paddingBottom: 4,
                borderRadius: 8,
                background: `${activeApp.accent}22`,
              }}
            >
              <span style={{ color: TOPP_C.violetBright, fontWeight: 700 }}>&quot;top_p&quot;</span>:{" "}
              <span style={{ color: activeApp.accent, fontWeight: 700 }}>{activeApp.topP}</span>
              <span style={{ color: TOPP_C.textDim, fontSize: 16 }}> // Nucleus threshold</span>
            </div>
            <div>{"}"}</div>
          </div>
        </HoloPanel3D>

        {/* Three Production Application Cards */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {APPS.map((app, idx) => {
            const enter = spring({
              frame: Math.max(0, frame - Math.round(app.delaySec * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const isSelected = idx === activeAppIdx && voiceSec >= 4.2;

            return (
              <HoloPanel3D
                key={app.name}
                accent={app.accent}
                glow={isSelected}
                style={{
                  width: "100%",
                  padding: "20px 24px",
                  opacity: interpolate(enter, [0, 1], [0, 1]),
                  transform: `translateX(${interpolate(enter, [0, 1], [-24, 0])}px)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: TOPP_DISPLAY,
                      fontSize: 29,
                      fontWeight: 700,
                      color: TOPP_C.text,
                    }}
                  >
                    {app.name}
                  </div>
                  <div
                    style={{
                      fontFamily: TOPP_DISPLAY,
                      fontSize: 19,
                      color: TOPP_C.textMuted,
                      marginTop: 4,
                    }}
                  >
                    {app.role}
                  </div>
                </div>

                <div
                  style={{
                    padding: "8px 16px",
                    borderRadius: 12,
                    background: `${app.accent}22`,
                    border: `1.5px solid ${app.accent}`,
                    fontFamily: TOPP_MONO,
                    fontSize: 18,
                    fontWeight: 700,
                    color: app.accent,
                    whiteSpace: "nowrap",
                  }}
                >
                  top_p: {app.topP}
                </div>
              </HoloPanel3D>
            );
          })}
        </div>
      </div>
    </SceneFrame>
  );
};

import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  HoloLabel,
  NeuralOrb3D,
  SPRING_DOC,
  SceneFrame,
  useSpVoice,
} from "../components/HoloPrimitives3D";
import { SP_C, SP_DISPLAY, SP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.3, type: "chime", volume: 0.26 },
  { atSec: 6.0, type: "riser", volume: 0.2 },
];

export const Scene09Outro: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec, scene } = useSpVoice("scene9");
  const enter = spring({ frame, fps, config: SPRING_DOC });

  // Smooth fade-out at the very end of the documentary
  const fadeOut = interpolate(
    frame,
    [scene.sceneFrames - 24, scene.sceneFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const orbitAngle = voiceSec * 0.55;
  const orbs = [
    { label: "TEMP", accent: SP_C.cyan, phase: 0 },
    { label: "TOP-K", accent: SP_C.skyBlue, phase: (Math.PI * 2) / 3 },
    { label: "TOP-P", accent: SP_C.neonBlue, phase: (Math.PI * 4) / 3 },
  ];

  return (
    <SceneFrame sceneId="scene9" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "28px 0",
          opacity: fadeOut,
        }}
      >
        <HoloLabel text="AI ENGINEERING · LESSON 08" accent={SP_C.cyan} size="md" />

        {/* Central Neural Core with 3 Orbiting Parameter Spheres */}
        <div
          style={{
            position: "relative",
            width: 720,
            height: 620,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(enter, [0, 1], [0, 1]),
            scale: `${interpolate(enter, [0, 1], [0.85, 1])}`,
          }}
        >
          {/* Orbit Track */}
          <div
            style={{
              position: "absolute",
              width: 520,
              height: 520,
              borderRadius: "50%",
              border: `1.5px dashed ${SP_C.borderCyan}`,
            }}
          />

          <NeuralOrb3D size={230} label="SAMPLING" sublabel="LLM CORE" accent={SP_C.cyan} />

          {orbs.map((o, idx) => {
            const a = orbitAngle + o.phase;
            const ox = Math.cos(a) * 260;
            const oy = Math.sin(a) * 230;
            return (
              <div
                key={o.label}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  marginLeft: -72 + ox,
                  marginTop: -72 + oy,
                }}
              >
                <NeuralOrb3D
                  size={144}
                  label={o.label}
                  accent={o.accent}
                  pulsePhase={idx * 1.4}
                />
              </div>
            );
          })}
        </div>

        {/* Minimal Documentary Sign-Off Emblem */}
        <HoloCard3D
          accent={SP_C.cyan}
          glow
          style={{
            padding: "24px 48px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: SP_MONO,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: SP_C.cyan,
            }}
          >
            TEMPERATURE · TOP-K · TOP-P
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: SP_DISPLAY,
              fontSize: 40,
              fontWeight: 700,
              color: SP_C.text,
            }}
          >
            AI ENGINEERING SERIES
          </div>
        </HoloCard3D>
      </div>
    </SceneFrame>
  );
};

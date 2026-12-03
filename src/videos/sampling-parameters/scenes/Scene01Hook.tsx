import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  HoloLabel,
  NeuralOrb3D,
  SPRING_CRISP,
  SPRING_DOC,
  SceneFrame,
  useSpVoice,
} from "../components/HoloPrimitives3D";
import { SP_C, SP_DISPLAY, SP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.35, type: "riser", volume: 0.22 },
  { atSec: 4.8, type: "whoosh", volume: 0.24 },
  { atSec: 10.2, type: "chime", volume: 0.28 },
];

export const Scene01Hook: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useSpVoice("scene1");
  const { durationInFrames } = useVideoConfig();

  const orbEnter = spring({ frame, fps, config: SPRING_DOC });
  const branchProgress = interpolate(voiceSec, [4.2, 6.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const revealEnter = spring({
    frame: Math.max(0, frame - Math.round(10.0 * fps)),
    fps,
    config: SPRING_CRISP,
  });

  // Animated traveling pulse along SVG paths
  const pulseDash = -(frame * 4.5);
  const activeBranch = Math.floor((voiceSec * 0.9) % 3);

  const branches = [
    { x: 140, label: "PATH A", token: "Bright", color: SP_C.cyan },
    { x: 440, label: "PATH B", token: "Creative", color: SP_C.skyBlue },
    { x: 740, label: "PATH C", token: "Precise", color: SP_C.neonBlue },
  ];

  const floatY = Math.sin((frame / Math.max(1, durationInFrames)) * Math.PI * 4) * 10;

  return (
    <SceneFrame sceneId="scene1" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 0",
        }}
      >
        {/* Top Prompt Input Signal */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            opacity: interpolate(orbEnter, [0, 1], [0, 1]),
          }}
        >
          <HoloLabel text="INPUT PROMPT" accent={SP_C.skyBlue} size="sm" />
          <div
            style={{
              width: 3,
              height: 58,
              background: `linear-gradient(180deg, ${SP_C.cyan}, transparent)`,
              boxShadow: `0 0 18px ${SP_C.cyan}`,
            }}
          />
        </div>

        {/* Central 3D Neural Decision Core */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            scale: `${interpolate(orbEnter, [0, 1], [0.82, 1])}`,
            translate: `0px ${floatY}px`,
          }}
        >
          <NeuralOrb3D size={290} label="LLM" sublabel="NEXT TOKEN" accent={SP_C.cyan} />
        </div>

        {/* Diverging 3D Output Trajectories SVG */}
        <div
          style={{
            position: "relative",
            width: 880,
            height: 280,
            opacity: branchProgress,
          }}
        >
          <svg
            width={880}
            height={170}
            viewBox="0 0 880 170"
            style={{ overflow: "visible", display: "block" }}
          >
            {branches.map((b, idx) => {
              const pathD = `M 440 0 C 440 82, ${b.x} 68, ${b.x} 165`;
              const isLit = idx === activeBranch || voiceSec >= 9.8;
              return (
                <g key={b.label}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={b.color}
                    strokeWidth={isLit ? 6 : 3}
                    strokeOpacity={isLit ? 0.28 : 0.14}
                  />
                  <path
                    d={pathD}
                    fill="none"
                    stroke={b.color}
                    strokeWidth={isLit ? 3.5 : 2}
                    strokeDasharray="16 18"
                    strokeDashoffset={pulseDash - idx * 24}
                    strokeOpacity={isLit ? 0.98 : 0.45}
                    strokeLinecap="round"
                  />
                </g>
              );
            })}
          </svg>

          {/* Divergent Token Nodes */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "0 24px",
              marginTop: 6,
            }}
          >
            {branches.map((b, idx) => {
              const isLit = idx === activeBranch || voiceSec >= 9.8;
              return (
                <HoloCard3D
                  key={b.label}
                  accent={b.color}
                  glow={isLit}
                  style={{
                    width: 230,
                    padding: "18px 16px",
                    textAlign: "center",
                    scale: isLit ? "1.05" : "0.96",
                    opacity: isLit ? 1 : 0.65,
                  }}
                >
                  <div
                    style={{
                      fontFamily: SP_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      color: b.color,
                    }}
                  >
                    {b.label}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: SP_DISPLAY,
                      fontSize: 30,
                      fontWeight: 700,
                      color: SP_C.text,
                    }}
                  >
                    {b.token}
                  </div>
                </HoloCard3D>
              );
            })}
          </div>
        </div>

        {/* Hero Concept Reveal: SAMPLING PARAMETERS */}
        <div
          style={{
            opacity: interpolate(revealEnter, [0, 1], [0, 1]),
            scale: `${interpolate(revealEnter, [0, 1], [0.88, 1])}`,
            translate: `0px ${interpolate(revealEnter, [0, 1], [24, 0])}px`,
          }}
        >
          <HoloCard3D
            accent={SP_C.cyan}
            glow
            style={{
              padding: "24px 44px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: SP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.22em",
                color: SP_C.cyan,
              }}
            >
              AI ENGINEERING · L08
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: SP_DISPLAY,
                fontSize: 48,
                fontWeight: 700,
                letterSpacing: "0.02em",
                color: SP_C.text,
                textShadow: `0 0 30px ${SP_C.cyan}66`,
              }}
            >
              SAMPLING PARAMETERS
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

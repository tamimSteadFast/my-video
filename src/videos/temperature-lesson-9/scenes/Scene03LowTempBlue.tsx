import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  MinimalBadge,
  ProbabilityBar3D,
  SPRING_CINEMATIC,
  SceneFrame,
  TokenPathwayGraph,
  useTempVoice,
} from "../components/TemperaturePrimitives3D";
import {
  TEMP_C,
  TEMP_DISPLAY,
  TEMP_MONO,
  TEMP_TOKENS,
  softmaxWithTemp,
} from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.24 },
  { atSec: 4.0, type: "click", volume: 0.25 },
  { atSec: 9.8, type: "chime", volume: 0.24 },
];

export const Scene03LowTempBlue: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTempVoice("scene3");
  const enter = spring({ frame, fps, config: SPRING_CINEMATIC });

  // Drop temperature smoothly from 0.85 down to 0.20 as narration says "Zero Point Two"
  const temp = interpolate(voiceSec, [0, 1.4, 3.6, 14.9], [0.85, 0.72, 0.2, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const probs = softmaxWithTemp(temp);
  const pathTokens = TEMP_TOKENS.map((t, i) => ({
    label: t.label,
    weight: probs[i] / 100,
  }));

  return (
    <SceneFrame
      sceneId="scene3"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[48, 0]}
      camZoom={[0.985, 1.03]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 0",
        }}
      >
        {/* Top Minimal Blue Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <MinimalBadge text="LOW TEMPERATURE" accent={TEMP_C.blue} size="md" />
          <div
            style={{
              fontFamily: TEMP_DISPLAY,
              fontSize: 66,
              fontWeight: 700,
              color: TEMP_C.text,
              lineHeight: 1,
              textShadow: `0 0 34px ${TEMP_C.blue}88`,
            }}
          >
            T = {temp.toFixed(1)}
          </div>
        </div>

        {/* Left Neon Blue Probability Panel — One Dominant Glowing Bar */}
        <HoloPanel3D
          accent={TEMP_C.blue}
          tiltY={4}
          style={{
            width: "100%",
            padding: "32px 26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: interpolate(enter, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(enter, [0, 1], [-36, 0])}px)`,
          }}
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
                fontFamily: TEMP_MONO,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TEMP_C.blueBright,
              }}
            >
              SHARP DISTRIBUTION
            </span>
            <span
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: TEMP_C.textMuted,
              }}
            >
              TOP TOKEN LOCKED
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-around",
              paddingTop: 12,
            }}
          >
            {TEMP_TOKENS.map((tok, i) => (
              <ProbabilityBar3D
                key={tok.label}
                label={tok.label}
                percent={probs[i]}
                accent={TEMP_C.blue}
                maxHeight={320}
                barWidth={86}
                dominant={i === 0}
              />
            ))}
          </div>
        </HoloPanel3D>

        {/* Focused Single-Beam Token Pathway */}
        <HoloPanel3D
          accent={TEMP_C.blue}
          glow={false}
          style={{
            width: "100%",
            padding: "20px 26px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <TokenPathwayGraph
            width={780}
            height={190}
            mode="focused"
            accent={TEMP_C.blue}
            tokens={pathTokens}
          />
          <div
            style={{
              fontFamily: TEMP_MONO,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: TEMP_C.blueBright,
              textShadow: `0 0 18px ${TEMP_C.blue}88`,
            }}
          >
            FOCUSED · PREDICTABLE
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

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
  { atSec: 3.6, type: "riser", volume: 0.22 },
  { atSec: 9.2, type: "pop", volume: 0.24 },
];

export const Scene04HighTempOrange: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTempVoice("scene4");
  const enter = spring({ frame, fps, config: SPRING_CINEMATIC });

  // Raise temperature smoothly from 0.45 up to 1.35 so multiple bars & pathways illuminate
  const temp = interpolate(voiceSec, [0, 1.2, 3.8, 14.27], [0.45, 0.6, 1.35, 1.4], {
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
      sceneId="scene4"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camPanX={[-48, 0]}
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
        {/* Top Minimal Orange Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <MinimalBadge text="HIGH TEMPERATURE" accent={TEMP_C.orange} size="md" />
          <div
            style={{
              fontFamily: TEMP_DISPLAY,
              fontSize: 66,
              fontWeight: 700,
              color: TEMP_C.text,
              lineHeight: 1,
              textShadow: `0 0 34px ${TEMP_C.orange}88`,
            }}
          >
            T = {temp.toFixed(1)}
          </div>
        </div>

        {/* Right Neon Orange Probability Panel — Multiple Rising Bars */}
        <HoloPanel3D
          accent={TEMP_C.orange}
          tiltY={-4}
          style={{
            width: "100%",
            padding: "32px 26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: interpolate(enter, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(enter, [0, 1], [36, 0])}px)`,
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
                color: TEMP_C.orangeBright,
              }}
            >
              FLAT DISTRIBUTION
            </span>
            <span
              style={{
                fontFamily: TEMP_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: TEMP_C.textMuted,
              }}
            >
              MULTIPLE CANDIDATES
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
                accent={TEMP_C.orange}
                maxHeight={320}
                barWidth={86}
                dominant={probs[i] >= 16}
              />
            ))}
          </div>
        </HoloPanel3D>

        {/* Multi-Branching Glowing Orange Token Pathways */}
        <HoloPanel3D
          accent={TEMP_C.orange}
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
            mode="branching"
            accent={TEMP_C.orange}
            tokens={pathTokens}
          />
          <div
            style={{
              fontFamily: TEMP_MONO,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: TEMP_C.orangeBright,
              textShadow: `0 0 18px ${TEMP_C.orange}88`,
            }}
          >
            DIVERSE · CREATIVE
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

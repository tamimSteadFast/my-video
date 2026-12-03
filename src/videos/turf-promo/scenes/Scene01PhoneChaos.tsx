import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { KineticBanglaText } from "../components/KineticBanglaText";
import { PhoneChaosOverlay } from "../components/PhoneChaosOverlay";
import { PitchLinesBg } from "../components/PitchLinesBg";
import { TURF_FONTS, TURF_THEME } from "../theme";
import { TURF_SCENES } from "../timing";

const SCENE = TURF_SCENES[0];

/**
 * Scene 1 (0:00 - 0:12, frames 0-720 @ 60fps):
 * Moody night pitch-line background + vibrating smartphone with stacked Bangla
 * WhatsApp/call bubbles and ticking red/amber unread counter.
 */
export const Scene01PhoneChaos: React.FC = () => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [0, 24], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [SCENE.durationInFrames - 20, SCENE.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <PitchLinesBg mood="tense" drawDurationFrames={75} />

      {/* Top safe-zone editorial eyebrow */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: headerOpacity,
        }}
      >
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 20,
            letterSpacing: "0.14em",
            color: TURF_THEME.accent,
          }}
        >
          06:15 PM · DHAKA TURF
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 18,
            color: TURF_THEME.muted,
          }}
        >
          01 / 08
        </div>
      </div>

      {/* Center hero phone */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 140,
        }}
      >
        <PhoneChaosOverlay />
      </AbsoluteFill>

      <KineticBanglaText
        phrases={SCENE.phrases}
        audioOffsetFrames={SCENE.audioOffsetFrames}
      />
    </AbsoluteFill>
  );
};

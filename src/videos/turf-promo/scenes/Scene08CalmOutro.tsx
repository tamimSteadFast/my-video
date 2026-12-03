import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { KineticBanglaText } from "../components/KineticBanglaText";
import { PitchLinesBg } from "../components/PitchLinesBg";
import { TURF_FONTS, TURF_THEME } from "../theme";
import { TURF_CAPTURES, TURF_SCENES } from "../timing";

const SCENE = TURF_SCENES[7]; // 729f (12.15s), audioOffset=18f, audio=11.41s

/**
 * Scene 8 (frames 5482-6211 @ 60fps, duration 729f):
 * - 0-520f: Uncropped admin-overview.png (980x612) framed calmly over pitch lines
 * - 520-729f: Closing Bangla statement fades in, ending on minimal turf-green accent bar
 */
export const Scene08CalmOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroCard = spring({
    frame: Math.max(0, frame - 520),
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  const showClosingCard = frame >= 520;
  const barWidth = interpolate(frame, [550, 660], [0, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const finalFade = interpolate(
    frame,
    [SCENE.durationInFrames - 40, SCENE.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: finalFade }}>
      <PitchLinesBg mood="calm" drawDurationFrames={90} />

      {/* Top header */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: TURF_FONTS.display,
            fontSize: 28,
            fontWeight: 800,
            color: TURF_THEME.brandBright,
          }}
        >
          TURF OS · CALM OPERATIONS
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 18,
            color: TURF_THEME.muted,
          }}
        >
          08 / 08
        </div>
      </div>

      {/* Calm pullback on Overview (exact 16:10 uncropped) */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 150,
          opacity: showClosingCard
            ? interpolate(frame, [520, 575], [1, 0.22], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 1,
        }}
      >
        <BrowserFrame
          src={TURF_CAPTURES.adminOverview}
          url="turf.dhaka.bd/dashboard"
          width={980}
          height={612}
          zoom={1}
          tiltDeg={interpolate(frame, [0, 520], [1.5, 0], {
            extrapolateRight: "clamp",
          })}
        />
      </AbsoluteFill>

      {/* Final calm closing statement */}
      {showClosingCard && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: "0 80px",
            opacity: interpolate(outroCard, [0, 0.4, 1], [0, 1, 1]),
            transform: `translateY(${interpolate(outroCard, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(12, 19, 16, 0.9)",
              border: `1.5px solid ${TURF_THEME.line}`,
              borderRadius: 16,
              padding: "48px 44px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              boxShadow: "0 30px 80px rgba(0,0,0,0.75)",
            }}
          >
            <div
              lang="bn"
              style={{
                fontFamily: TURF_FONTS.bangla,
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.38,
                letterSpacing: 0,
                color: TURF_THEME.ink,
                marginBottom: 24,
              }}
            >
              নিশ্চিন্ত মন · স্বচ্ছ হিসাব · বড় ব্যবসা
            </div>
            <div
              style={{
                width: barWidth,
                height: 6,
                borderRadius: 999,
                backgroundColor: TURF_THEME.brandBright,
                marginBottom: 22,
              }}
            />
            <div
              style={{
                fontFamily: TURF_FONTS.mono,
                fontSize: 20,
                letterSpacing: "0.14em",
                color: TURF_THEME.muted,
              }}
            >
              FLOODLIGHT EDITORIAL · TURF BOOKING SYSTEM
            </div>
          </div>
        </AbsoluteFill>
      )}

      <KineticBanglaText
        phrases={SCENE.phrases}
        audioOffsetFrames={SCENE.audioOffsetFrames}
      />
    </AbsoluteFill>
  );
};

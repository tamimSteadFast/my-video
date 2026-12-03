import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { KineticBanglaText } from "../components/KineticBanglaText";
import { PitchLinesBg } from "../components/PitchLinesBg";
import { TURF_FONTS, TURF_THEME } from "../theme";
import { TURF_CAPTURES, TURF_SCENES } from "../timing";

const SCENE = TURF_SCENES[6]; // 844f (14.07s), audioOffset=18f, audio=13.36s

const METRIC_PILLS = [
  { title: "CUSTOMER CRM", sub: "Repeat teams & notes", delay: 45 },
  { title: "RECURRING SERIES", sub: "Weekly locked slots", delay: 115 },
  { title: "TOURNAMENTS", sub: "Corporate & cup enquiries", delay: 185 },
];

/**
 * Scene 7 (frames 4638-5482 @ 60fps, duration 844f):
 * Full uncropped admin-reports.png (980x612) flanked by floating metric pills.
 */
export const Scene07ReportsHeatmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeOut = interpolate(
    frame,
    [SCENE.durationInFrames - 18, SCENE.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <PitchLinesBg mood="calm" drawDurationFrames={70} />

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
            color: TURF_THEME.ink,
          }}
        >
          OCCUPANCY HEATMAP & INSIGHTS
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 18,
            color: TURF_THEME.brandBright,
          }}
        >
          07 / 08
        </div>
      </div>

      {/* Floating Metric Pills Row */}
      <div
        style={{
          position: "absolute",
          top: 174,
          left: 50,
          right: 50,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
        }}
      >
        {METRIC_PILLS.map((m) => {
          const p = spring({
            frame: Math.max(0, frame - m.delay),
            fps,
            config: { damping: 16, stiffness: 140 },
          });
          return (
            <div
              key={m.title}
              style={{
                opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
                transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
                backgroundColor: TURF_THEME.surface,
                border: `1.5px solid ${TURF_THEME.line}`,
                borderTop: `3px solid ${TURF_THEME.accent}`,
                borderRadius: 10,
                padding: "16px 18px",
              }}
            >
              <div
                style={{
                  fontFamily: TURF_FONTS.mono,
                  fontSize: 16,
                  fontWeight: 600,
                  color: TURF_THEME.accent,
                  marginBottom: 6,
                }}
              >
                {m.title}
              </div>
              <div
                style={{
                  fontFamily: TURF_FONTS.sans,
                  fontSize: 18,
                  color: TURF_THEME.ink,
                }}
              >
                {m.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Reports Browser Frame (exact 16:10 uncropped) */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 60,
          paddingBottom: 150,
        }}
      >
        <BrowserFrame
          src={TURF_CAPTURES.adminReports}
          url="turf.dhaka.bd/dashboard/reports"
          width={980}
          height={612}
          zoom={1}
        />
      </AbsoluteFill>

      <KineticBanglaText
        phrases={SCENE.phrases}
        audioOffsetFrames={SCENE.audioOffsetFrames}
      />
    </AbsoluteFill>
  );
};

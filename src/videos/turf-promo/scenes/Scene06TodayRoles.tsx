import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { KineticBanglaText } from "../components/KineticBanglaText";
import { PitchLinesBg } from "../components/PitchLinesBg";
import { TURF_FONTS, TURF_THEME } from "../theme";
import { TURF_CAPTURES, TURF_SCENES } from "../timing";

const SCENE = TURF_SCENES[5]; // 864f (14.40s), audioOffset=18f, audio=13.70s

const TODAY_PILLS = [
  { label: "Walk-in Booking", color: TURF_THEME.brandBright, delay: 45 },
  { label: "Cash Collection", color: TURF_THEME.accent, delay: 135 },
  { label: "WhatsApp Kickoff Reminder", color: TURF_THEME.brandBright, delay: 225 },
];

const ROLES = [
  { role: "Owner", desc: "Full finance, reports, pricing & team control", color: TURF_THEME.accent },
  { role: "Manager", desc: "Bookings, payments, customers & support handover", color: TURF_THEME.brandBright },
  { role: "Front Desk", desc: "Today Board, walk-ins, cash & gate check-in", color: TURF_THEME.ink },
];

/**
 * Scene 6 (frames 3774-4638 @ 60fps, duration 864f):
 * - 0-462f (0-7.4s): admin-today.png uncropped + operational pills
 * - 462-864f (7.4-13.70s): admin-team.png uncropped + 3 stacked role cards
 */
export const Scene06TodayRoles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showToday = frame < 462;
  const showTeam = frame >= 462;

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
          {showToday ? "FRONT DESK · TODAY BOARD" : "ROLE-BASED PERMISSIONS"}
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 18,
            color: TURF_THEME.muted,
          }}
        >
          06 / 08
        </div>
      </div>

      {/* Phase 1: Today Board + animated operational pills */}
      {showToday && (
        <div
          style={{
            position: "absolute",
            top: 190,
            left: 50,
            right: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 14,
            }}
          >
            {TODAY_PILLS.map((pill) => {
              const p = spring({
                frame: Math.max(0, frame - pill.delay),
                fps,
                config: { damping: 16, stiffness: 150 },
              });
              return (
                <div
                  key={pill.label}
                  style={{
                    opacity: interpolate(p, [0, 0.3, 1], [0, 1, 1]),
                    transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                    padding: "10px 20px",
                    borderRadius: 999,
                    backgroundColor: TURF_THEME.surface,
                    border: `1.5px solid ${pill.color}`,
                    fontFamily: TURF_FONTS.mono,
                    fontSize: 18,
                    fontWeight: 600,
                    color: pill.color,
                  }}
                >
                  ✓ {pill.label}
                </div>
              );
            })}
          </div>

          <BrowserFrame
            src={TURF_CAPTURES.adminToday}
            url="turf.dhaka.bd/dashboard/today"
            width={980}
            height={612}
            zoom={1}
          />
        </div>
      )}

      {/* Phase 2: Team Roles + 3 Clean Role Cards */}
      {showTeam && (
        <div
          style={{
            position: "absolute",
            top: 175,
            left: 50,
            right: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <BrowserFrame
            src={TURF_CAPTURES.adminTeam}
            url="turf.dhaka.bd/dashboard/team"
            width={980}
            height={612}
            zoom={1}
            enterDelay={462}
          />

          <div
            style={{
              width: 980,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {ROLES.map((item, idx) => {
              const cardSpring = spring({
                frame: Math.max(0, frame - (490 + idx * 35)),
                fps,
                config: { damping: 16, stiffness: 140 },
              });
              return (
                <div
                  key={item.role}
                  style={{
                    opacity: interpolate(cardSpring, [0, 0.3, 1], [0, 1, 1]),
                    transform: `translateX(${interpolate(cardSpring, [0, 1], [-36, 0])}px)`,
                    backgroundColor: TURF_THEME.surface,
                    border: `1.5px solid ${TURF_THEME.line}`,
                    borderLeft: `4px solid ${item.color}`,
                    borderRadius: 10,
                    padding: "14px 22px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TURF_FONTS.display,
                      fontSize: 23,
                      fontWeight: 800,
                      color: item.color,
                    }}
                  >
                    {item.role}
                  </span>
                  <span
                    style={{
                      fontFamily: TURF_FONTS.sans,
                      fontSize: 19,
                      color: TURF_THEME.muted,
                    }}
                  >
                    {item.desc}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <KineticBanglaText
        phrases={SCENE.phrases}
        audioOffsetFrames={SCENE.audioOffsetFrames}
      />
    </AbsoluteFill>
  );
};

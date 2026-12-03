import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { KineticBanglaText } from "../components/KineticBanglaText";
import { PitchLinesBg } from "../components/PitchLinesBg";
import { TURF_FONTS, TURF_THEME } from "../theme";
import { TURF_SCENES } from "../timing";

const SCENE = TURF_SCENES[1];

const NOTEBOOK_ROWS = [
  { time: "7:00 PM", pitch: "Pitch A", team: "Uttara Strikers", status: "Paid?" },
  { time: "8:00 PM", pitch: "Pitch A", team: "Bashundhara XI", status: "Booked" },
  { time: "8:00 PM", pitch: "Pitch A", team: "Mirpur United", status: "CONFLICT" },
  { time: "9:30 PM", pitch: "Pitch B", team: "Banani FC", status: "Cash?" },
];

const EMPTY_SLOTS = [
  { time: "2:00 PM – 3:30 PM", label: "Off-peak · Empty" },
  { time: "3:30 PM – 5:00 PM", label: "Off-peak · Empty" },
  { time: "5:00 PM – 6:30 PM", label: "Off-peak · Empty" },
];

/**
 * Scene 2 (0:12 - 0:27, frames 720-1620 @ 60fps):
 * Vertical top/bottom split-screen: messy spreadsheet/notebook collision on 8:00 PM - Pitch A
 * with slamming red DOUBLE BOOKING stamp, contrasted against empty greyed-out afternoon slots.
 */
export const Scene02DoubleBooking: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const bottomEnter = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  // Stamp slams at frame 150 (2.5s into scene)
  const stampProgress = spring({
    frame: Math.max(0, frame - 150),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.7 },
  });
  const stampVisible = frame >= 150;
  const stampScale = interpolate(stampProgress, [0, 1], [2.4, 1]);
  const stampOpacity = interpolate(stampProgress, [0, 0.25, 1], [0, 1, 1]);

  // Subtle camera shake on stamp impact
  const impactAge = frame - 150;
  const shakeY =
    impactAge >= 0 && impactAge < 18
      ? Math.sin(impactAge * 2.2) * (1 - impactAge / 18) * 10
      : 0;

  const fadeOut = interpolate(
    frame,
    [SCENE.durationInFrames - 20, SCENE.durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: fadeOut, transform: `translateY(${shakeY}px)` }}>
      <PitchLinesBg mood="tense" drawDurationFrames={60} />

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
            letterSpacing: "-0.01em",
            color: TURF_THEME.ink,
          }}
        >
          MANUAL REGISTER & SHEETS
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 18,
            color: TURF_THEME.full,
          }}
        >
          ERROR · 02 / 08
        </div>
      </div>

      {/* Vertical Split Content */}
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 34,
        }}
      >
        {/* TOP PANEL: Messy Spreadsheet Collision */}
        <div
          style={{
            opacity: interpolate(topEnter, [0, 0.4, 1], [0, 1, 1]),
            transform: `translateY(${interpolate(topEnter, [0, 1], [40, 0])}px)`,
            backgroundColor: TURF_THEME.surface,
            border: `1.5px solid ${TURF_THEME.line}`,
            borderRadius: 14,
            padding: 28,
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 28px 60px rgba(0,0,0,0.55)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 18,
              borderBottom: `1px solid ${TURF_THEME.line}`,
              paddingBottom: 12,
            }}
          >
            <span
              style={{
                fontFamily: TURF_FONTS.mono,
                fontSize: 18,
                color: TURF_THEME.accent,
                fontWeight: 600,
              }}
            >
              turf_bookings_oct.xlsx — UNSAVED
            </span>
            <span
              style={{
                fontFamily: TURF_FONTS.mono,
                fontSize: 16,
                color: TURF_THEME.full,
              }}
            >
              2 TEAMS AT GATE
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {NOTEBOOK_ROWS.map((row, idx) => {
              const isConflict = row.time === "8:00 PM";
              const pulse = isConflict && frame > 120 ? 0.65 + 0.35 * Math.sin(frame * 0.25) : 1;
              return (
                <div
                  key={idx}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "130px 130px 1fr 140px",
                    alignItems: "center",
                    padding: "16px 18px",
                    borderRadius: 8,
                    backgroundColor: isConflict
                      ? `rgba(216, 106, 90, ${0.14 * pulse})`
                      : TURF_THEME.bgDeep,
                    border: `1px solid ${isConflict ? TURF_THEME.full : TURF_THEME.line}`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TURF_FONTS.mono,
                      fontSize: 20,
                      color: isConflict ? TURF_THEME.full : TURF_THEME.ink,
                      fontWeight: 600,
                    }}
                  >
                    {row.time}
                  </span>
                  <span
                    style={{
                      fontFamily: TURF_FONTS.mono,
                      fontSize: 18,
                      color: TURF_THEME.muted,
                    }}
                  >
                    {row.pitch}
                  </span>
                  <span
                    style={{
                      fontFamily: TURF_FONTS.sans,
                      fontSize: 22,
                      color: TURF_THEME.ink,
                      fontWeight: 600,
                    }}
                  >
                    {row.team}
                  </span>
                  <span
                    style={{
                      fontFamily: TURF_FONTS.mono,
                      fontSize: 16,
                      textAlign: "right",
                      color: isConflict ? TURF_THEME.full : TURF_THEME.accent,
                      fontWeight: 600,
                    }}
                  >
                    {row.status}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Slamming DOUBLE BOOKING stamp */}
          {stampVisible && (
            <div
              style={{
                position: "absolute",
                top: "44%",
                left: "50%",
                transform: `translate(-50%, -50%) rotate(-9deg) scale(${stampScale})`,
                opacity: stampOpacity,
                border: `5px solid ${TURF_THEME.full}`,
                backgroundColor: "rgba(12, 19, 16, 0.92)",
                color: TURF_THEME.full,
                padding: "14px 36px",
                borderRadius: 8,
                fontFamily: TURF_FONTS.display,
                fontSize: 44,
                fontWeight: 800,
                letterSpacing: "0.08em",
                boxShadow: "0 16px 40px rgba(216, 106, 90, 0.38)",
                whiteSpace: "nowrap",
              }}
            >
              DOUBLE BOOKING
            </div>
          )}
        </div>

        {/* BOTTOM PANEL: Empty Off-Peak Slots */}
        <div
          style={{
            opacity: interpolate(bottomEnter, [0, 0.4, 1], [0, 1, 1]),
            transform: `translateY(${interpolate(bottomEnter, [0, 1], [40, 0])}px)`,
            backgroundColor: TURF_THEME.surface,
            border: `1.5px solid ${TURF_THEME.line}`,
            borderRadius: 14,
            padding: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 18,
            }}
          >
            <span
              style={{
                fontFamily: TURF_FONTS.display,
                fontSize: 22,
                fontWeight: 700,
                color: TURF_THEME.muted,
                letterSpacing: "0.06em",
              }}
            >
              AFTERNOON OFF-PEAK SLOTS
            </span>
            <span
              style={{
                fontFamily: TURF_FONTS.mono,
                fontSize: 18,
                color: TURF_THEME.accent,
              }}
            >
              ৳0 REVENUE
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {EMPTY_SLOTS.map((slot, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "16px 20px",
                  borderRadius: 8,
                  border: `1px dashed ${TURF_THEME.line}`,
                  backgroundColor: "rgba(12, 19, 16, 0.55)",
                  opacity: 0.72,
                }}
              >
                <span
                  style={{
                    fontFamily: TURF_FONTS.mono,
                    fontSize: 20,
                    color: TURF_THEME.muted,
                  }}
                >
                  {slot.time}
                </span>
                <span
                  style={{
                    fontFamily: TURF_FONTS.mono,
                    fontSize: 17,
                    color: TURF_THEME.muted,
                  }}
                >
                  {slot.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <KineticBanglaText
        phrases={SCENE.phrases}
        audioOffsetFrames={SCENE.audioOffsetFrames}
      />
    </AbsoluteFill>
  );
};

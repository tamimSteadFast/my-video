import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { KineticBanglaText } from "../components/KineticBanglaText";
import { PitchLinesBg } from "../components/PitchLinesBg";
import { TURF_FONTS, TURF_THEME } from "../theme";
import { TURF_CAPTURES, TURF_SCENES } from "../timing";

const SCENE = TURF_SCENES[2]; // 842f (14.03s), audioOffset=18f, audio=13.33s

/**
 * Scene 3 (frames 1238-2080 @ 60fps, duration 842f):
 * - 0-294f (0-4.6s): home-bn.png (uncropped 980x612)
 * - 294-582f (4.6-9.4s): book-slots.png + cursor click at 390f + "SLOT LOCKED" at 410f
 * - 582-842f (9.4-13.33s): book-bn.png (uncropped 980x612)
 */
export const Scene03LiveSlots: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showHome = frame < 294;
  const showBookEn = frame >= 294 && frame < 582;
  const showBookBn = frame >= 582;

  const lockSnap = spring({
    frame: Math.max(0, frame - 410),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const showLockBadge = frame >= 410;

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
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 6,
              backgroundColor: `${TURF_THEME.brand}26`,
              border: `1px solid ${TURF_THEME.brand}`,
              fontFamily: TURF_FONTS.mono,
              fontSize: 17,
              color: TURF_THEME.brandBright,
              fontWeight: 600,
            }}
          >
            BN / EN LIVE
          </span>
          <span
            style={{
              fontFamily: TURF_FONTS.display,
              fontSize: 26,
              fontWeight: 800,
              color: TURF_THEME.ink,
            }}
          >
            SELF-SERVICE BOOKING
          </span>
        </div>
        <span
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 18,
            color: TURF_THEME.muted,
          }}
        >
          03 / 08
        </span>
      </div>

      {/* Main Browser Showcase (exact 16:10 uncropped) */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 150,
        }}
      >
        {showHome && (
          <BrowserFrame
            src={TURF_CAPTURES.homeBn}
            url="turf.dhaka.bd/bn"
            width={980}
            height={612}
            zoom={1}
            tiltDeg={1.2}
          />
        )}

        {showBookEn && (
          <BrowserFrame
            src={TURF_CAPTURES.bookSlots}
            url="turf.dhaka.bd/book"
            width={980}
            height={612}
            zoom={1}
            enterDelay={294}
            cursor={{
              startFrame: 315,
              clickFrame: 390,
              fromXPct: 22,
              fromYPct: 72,
              xPct: 58,
              yPct: 54,
            }}
          >
            {showLockBadge && (
              <div
                style={{
                  position: "absolute",
                  top: "44%",
                  left: "50%",
                  transform: `translate(-50%, -50%) scale(${interpolate(lockSnap, [0, 1], [0.75, 1])})`,
                  opacity: interpolate(lockSnap, [0, 0.3, 1], [0, 1, 1]),
                  backgroundColor: TURF_THEME.bgDeep,
                  border: `2px solid ${TURF_THEME.brandBright}`,
                  borderRadius: 12,
                  padding: "16px 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  boxShadow: "0 20px 50px rgba(0, 0, 0, 0.7)",
                }}
              >
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    backgroundColor: TURF_THEME.brandBright,
                  }}
                />
                <span
                  style={{
                    fontFamily: TURF_FONTS.mono,
                    fontSize: 24,
                    fontWeight: 600,
                    color: TURF_THEME.brandBright,
                  }}
                >
                  SLOT LOCKED · 90 MIN
                </span>
              </div>
            )}
          </BrowserFrame>
        )}

        {showBookBn && (
          <BrowserFrame
            src={TURF_CAPTURES.bookBn}
            url="turf.dhaka.bd/bn/book"
            width={980}
            height={612}
            zoom={1}
            enterDelay={582}
          />
        )}
      </AbsoluteFill>

      <KineticBanglaText
        phrases={SCENE.phrases}
        audioOffsetFrames={SCENE.audioOffsetFrames}
      />
    </AbsoluteFill>
  );
};

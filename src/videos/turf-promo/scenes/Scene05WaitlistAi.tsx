import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { KineticBanglaText } from "../components/KineticBanglaText";
import { PitchLinesBg } from "../components/PitchLinesBg";
import { TURF_FONTS, TURF_THEME } from "../theme";
import { TURF_CAPTURES, TURF_SCENES } from "../timing";

const SCENE = TURF_SCENES[4]; // 790f (13.17s), audioOffset=18f, audio=12.46s

/**
 * Scene 5 (frames 2984-3774 @ 60fps, duration 790f):
 * - 0-318f (0-5.0s): Waitlist Notified toast + full uncropped ai-support-chat.png
 * - 318-582f (5.0-9.4s): Smooth zoom toward bottom-right AI chat widget
 * - 582-790f (9.4-12.46s): admin-support.png + "STAFF HANDOVER · ACTIVE"
 */
export const Scene05WaitlistAi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showWaitlistToast = frame >= 30 && frame < 320;
  const toastEnter = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const showAiChat = frame < 582;
  const showAdminSupport = frame >= 582;

  const chatZoom = interpolate(frame, [300, 440], [1, 1.65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const handoverPop = spring({
    frame: Math.max(0, frame - 615),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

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
          WAITLIST & 24/7 AI SUPPORT
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 18,
            color: TURF_THEME.accent,
          }}
        >
          12:14 AM · 05 / 08
        </div>
      </div>

      {/* Animated Waitlist Notified Toast */}
      {showWaitlistToast && (
        <div
          style={{
            position: "absolute",
            top: 174,
            left: 56,
            right: 56,
            zIndex: 40,
            opacity: interpolate(toastEnter, [0, 0.3, 1], [0, 1, 1]),
            transform: `translateY(${interpolate(toastEnter, [0, 1], [-24, 0])}px)`,
            backgroundColor: TURF_THEME.surfaceElevated,
            border: `1.5px solid ${TURF_THEME.brandBright}`,
            borderRadius: 12,
            padding: "16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: TURF_THEME.brandBright,
              }}
            />
            <span
              style={{
                fontFamily: TURF_FONTS.sans,
                fontSize: 22,
                fontWeight: 600,
                color: TURF_THEME.ink,
              }}
            >
              Waitlist Notified · 8:00 PM Slot Opened
            </span>
          </div>
          <span
            style={{
              fontFamily: TURF_FONTS.mono,
              fontSize: 17,
              color: TURF_THEME.brandBright,
            }}
          >
            AUTO SMS / WA
          </span>
        </div>
      )}

      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 150,
        }}
      >
        {showAiChat && (
          <BrowserFrame
            src={TURF_CAPTURES.aiSupportChat}
            url="turf.dhaka.bd/bn · AI ASSISTANT"
            width={980}
            height={612}
            zoom={chatZoom}
            transformOrigin="94% 92%"
          />
        )}

        {showAdminSupport && (
          <BrowserFrame
            src={TURF_CAPTURES.adminSupport}
            url="turf.dhaka.bd/dashboard/support"
            width={980}
            height={612}
            zoom={1}
            enterDelay={582}
          >
            {frame >= 615 && (
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  right: 24,
                  opacity: interpolate(handoverPop, [0, 0.3, 1], [0, 1, 1]),
                  transform: `scale(${interpolate(handoverPop, [0, 1], [0.85, 1])})`,
                  backgroundColor: TURF_THEME.bgDeep,
                  border: `2px solid ${TURF_THEME.accent}`,
                  borderRadius: 10,
                  padding: "12px 22px",
                  fontFamily: TURF_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 600,
                  color: TURF_THEME.accent,
                  boxShadow: "0 14px 36px rgba(0,0,0,0.65)",
                }}
              >
                STAFF HANDOVER · ACTIVE
              </div>
            )}
          </BrowserFrame>
        )}
      </AbsoluteFill>

      <KineticBanglaText
        phrases={SCENE.phrases}
        audioOffsetFrames={SCENE.audioOffsetFrames}
      />
    </AbsoluteFill>
  );
};

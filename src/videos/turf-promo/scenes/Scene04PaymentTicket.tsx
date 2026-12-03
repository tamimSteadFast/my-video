import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/BrowserFrame";
import { KineticBanglaText } from "../components/KineticBanglaText";
import { PitchLinesBg } from "../components/PitchLinesBg";
import { TURF_FONTS, TURF_THEME } from "../theme";
import { TURF_CAPTURES, TURF_SCENES } from "../timing";

const SCENE = TURF_SCENES[3]; // 904f (15.07s), audioOffset=18f, audio=14.37s

/**
 * Scene 4 (frames 2080-2984 @ 60fps, duration 904f):
 * - 0-270f (0-4.2s): manual-pay.png full uncropped view
 * - 270-630f (4.2-10.2s): stacked manual-pay.png + admin-payments.png (cursor clicks Confirm at 460f)
 * - 630-904f (10.2-14.37s): ticket-qr.png + animated green CONFIRMED stamp at 675f
 */
export const Scene04PaymentTicket: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const showSinglePay = frame < 270;
  const showTwoStep = frame >= 270 && frame < 630;
  const showTicket = frame >= 630;

  const ticketEnter = spring({
    frame: Math.max(0, frame - 630),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const stampPop = spring({
    frame: Math.max(0, frame - 675),
    fps,
    config: { damping: 12, stiffness: 200 },
  });
  const showStamp = frame >= 675;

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
          BKASH / NAGAD → QR TICKET
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 18,
            color: TURF_THEME.brandBright,
          }}
        >
          04 / 08
        </div>
      </div>

      {/* Phase 1 (0-270f): Manual Pay uncropped */}
      {showSinglePay && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: 150,
          }}
        >
          <BrowserFrame
            src={TURF_CAPTURES.manualPay}
            url="turf.dhaka.bd/pay/manual"
            width={980}
            height={612}
            zoom={1}
          >
            <div
              style={{
                position: "absolute",
                top: 18,
                right: 18,
                backgroundColor: TURF_THEME.bgDeep,
                border: `1.5px solid ${TURF_THEME.accent}`,
                borderRadius: 8,
                padding: "8px 16px",
                fontFamily: TURF_FONTS.mono,
                fontSize: 18,
                color: TURF_THEME.accent,
                fontWeight: 600,
              }}
            >
              NO FAKE SCREENSHOTS
            </div>
          </BrowserFrame>
        </AbsoluteFill>
      )}

      {/* Phase 2 (270-630f): Vertical Two-Step Verification */}
      {showTwoStep && (
        <div
          style={{
            position: "absolute",
            top: 180,
            left: 50,
            right: 50,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <BrowserFrame
            src={TURF_CAPTURES.manualPay}
            url="turf.dhaka.bd/pay/manual · PLAYER SUBMITS TRXID"
            width={960}
            height={480}
            zoom={1}
            enterDelay={270}
          />

          <BrowserFrame
            src={TURF_CAPTURES.adminPayments}
            url="turf.dhaka.bd/dashboard/payments · STAFF QUEUE"
            width={960}
            height={480}
            zoom={1}
            enterDelay={310}
            cursor={{
              startFrame: 380,
              clickFrame: 460,
              fromXPct: 36,
              fromYPct: 72,
              xPct: 82,
              yPct: 48,
            }}
          />
        </div>
      )}

      {/* Phase 3 (630-904f): Confirmed Match Ticket QR */}
      {showTicket && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: 150,
            opacity: interpolate(ticketEnter, [0, 0.3, 1], [0, 1, 1]),
            transform: `scale(${interpolate(ticketEnter, [0, 1], [0.92, 1])})`,
          }}
        >
          <BrowserFrame
            src={TURF_CAPTURES.ticketQr}
            url="turf.dhaka.bd/pay/manual · MATCH TICKET"
            width={980}
            height={612}
            zoom={1}
            enterDelay={630}
          >
            {showStamp && (
              <div
                style={{
                  position: "absolute",
                  top: 32,
                  right: 32,
                  transform: `rotate(-6deg) scale(${interpolate(stampPop, [0, 1], [2.1, 1])})`,
                  opacity: interpolate(stampPop, [0, 0.3, 1], [0, 1, 1]),
                  border: `4px solid ${TURF_THEME.brandBright}`,
                  backgroundColor: "rgba(12, 19, 16, 0.92)",
                  color: TURF_THEME.brandBright,
                  padding: "12px 26px",
                  borderRadius: 8,
                  fontFamily: TURF_FONTS.display,
                  fontSize: 34,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  boxShadow: "0 14px 36px rgba(62, 143, 99, 0.35)",
                }}
              >
                CONFIRMED
              </div>
            )}
          </BrowserFrame>
        </AbsoluteFill>
      )}

      <KineticBanglaText
        phrases={SCENE.phrases}
        audioOffsetFrames={SCENE.audioOffsetFrames}
      />
    </AbsoluteFill>
  );
};

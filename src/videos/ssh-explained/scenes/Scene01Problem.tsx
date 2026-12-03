import React from "react";
import { Audio } from "@remotion/media";
import { Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NetworkConnection } from "../components/NetworkConnection";
import { SceneWrapper } from "../components/SceneWrapper";
import { LaptopSVG, PhoneNotificationSVG, ServerRackSVG } from "../components/ServerIllustration";
import { TextReveal, WordReveal } from "../components/TextReveal";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

export const Scene01Problem: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fLaptop = cueFrame("scene01", 0.2);
  const fNotify = cueFrame("scene01", 4.5);
  const fDown = cueFrame("scene01", 8.1);
  const fRemote = cueFrame("scene01", 11.1);
  const fQuestion = cueFrame("scene01", 15.2);

  const laptopSpring = spring({
    frame: Math.max(0, frame - fLaptop),
    fps,
    config: SSH_SPRING.smooth,
  });

  const phoneSpring = spring({
    frame: Math.max(0, frame - fNotify),
    fps,
    config: SSH_SPRING.bouncy,
  });

  const phoneShake = interpolate(frame, [fNotify, fNotify + 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const downBadgeSpring = spring({
    frame: Math.max(0, frame - fDown),
    fps,
    config: SSH_SPRING.slam,
  });

  const serverSpring = spring({
    frame: Math.max(0, frame - fRemote),
    fps,
    config: SSH_SPRING.smooth,
  });

  const lineDraw = interpolate(frame, [fRemote + 18, fRemote + 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const questionAppear = spring({
    frame: Math.max(0, frame - fQuestion),
    fps,
    config: SSH_SPRING.snappy,
  });

  const alertIntensity = interpolate(frame, [fNotify, fDown + 30], [0, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const leftShift = v
    ? 0
    : interpolate(frame, [fRemote - 10, fRemote + 48], [160, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      });

  return (
    <SceneWrapper
      sceneNumber={1}
      chapterTitle="THE PROBLEM"
      alertIntensity={alertIntensity}
      cameraZoomFrom={1.0}
      cameraZoomTo={1.035}
    >
      {hasSfx ? (
        <>
          <Audio from={fNotify} src={staticFile(SSH_SFX.pop)} volume={0.32} />
          <Audio from={fRemote} src={staticFile(SSH_SFX.whoosh)} volume={0.22} />
        </>
      ) : null}

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: v ? 6 : 34,
          paddingBottom: v ? 6 : 40,
          gap: v ? 16 : 0,
        }}
      >
        {/* Top Context Banner */}
        <div
          style={{
            display: "flex",
            flexDirection: v ? "column" : "row",
            justifyContent: "space-between",
            alignItems: v ? "stretch" : "flex-start",
            gap: v ? 14 : 0,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <TextReveal delayFrames={fLaptop}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor:
                    frame >= fNotify ? SSH_COLORS.dangerSoft : SSH_COLORS.primarySoft,
                  border: `1px solid ${
                    frame >= fNotify ? SSH_COLORS.dangerBorder : SSH_COLORS.primaryBorder
                  }`,
                  fontFamily: SSH_FONTS.mono,
                  fontSize: v ? 13.5 : 15,
                  fontWeight: 600,
                  color: frame >= fNotify ? SSH_COLORS.dangerBright : SSH_COLORS.primaryBright,
                  letterSpacing: "0.08em",
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: frame >= fNotify ? SSH_COLORS.danger : SSH_COLORS.primary,
                  }}
                />
                {frame >= fDown
                  ? "INCIDENT · PRODUCTION OUTAGE"
                  : frame >= fNotify
                    ? "23:47 · URGENT ALERT"
                    : "23:47 · DEVELOPER WORKSTATION"}
              </div>
            </TextReveal>

            <TextReveal delayFrames={fLaptop + 10}>
              <div
                style={{
                  fontFamily: SSH_FONTS.english,
                  fontSize: v ? 38 : 44,
                  fontWeight: 700,
                  color: SSH_COLORS.text,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.15,
                }}
              >
                {frame >= fRemote ? "Thousands of Miles Away" : "Midnight Production Crisis"}
              </div>
            </TextReveal>
          </div>

          {/* Website Down Status Card */}
          {frame >= fDown ? (
            <div
              style={{
                padding: v ? "12px 18px" : "16px 26px",
                borderRadius: 16,
                backgroundColor: "rgba(244, 63, 94, 0.14)",
                border: `1.5px solid ${SSH_COLORS.danger}`,
                boxShadow: SSH_SHADOWS.glowDanger,
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: downBadgeSpring,
                scale: `${interpolate(downBadgeSpring, [0, 1], [0.85, 1])}`,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: SSH_COLORS.danger,
                  boxShadow: `0 0 18px ${SSH_COLORS.danger}`,
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 17 : 20,
                    fontWeight: 700,
                    color: SSH_COLORS.dangerBright,
                  }}
                >
                  HTTP 502 · WEBSITE DOWN
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 13 : 14,
                    color: SSH_COLORS.textSecondary,
                  }}
                >
                  api.myapp.com — connection timed out
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Center Visual Stage: Vertical flow on 9:16 Reels, Horizontal on 16:9 */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: v ? "column" : "row",
            alignItems: "center",
            justifyContent: v ? "center" : "space-between",
            position: "relative",
            padding: v ? "4px 0" : "0 20px",
            gap: v ? 12 : 0,
          }}
        >
          {/* Developer Desk (Laptop + Phone) */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: v ? 20 : 28,
              translate: `${leftShift}px 0px`,
              opacity: laptopSpring,
              scale: `${interpolate(laptopSpring, [0, 1], [0.92, 1])}`,
            }}
          >
            <div
              style={{
                padding: v ? "18px 22px" : "28px 34px",
                borderRadius: 22,
                backgroundColor: SSH_COLORS.bgCard,
                border: `1px solid ${SSH_COLORS.borderBright}`,
                boxShadow: SSH_SHADOWS.card,
              }}
            >
              <LaptopSVG
                width={v ? 220 : 300}
                height={v ? 156 : 210}
                screenAccent={frame >= fDown ? SSH_COLORS.dangerBright : SSH_COLORS.accent}
                screenLabel={frame >= fDown ? "ERR 502: DOWN" : "dev@home:~$"}
                label="Developer Laptop"
                sublabel="Dhaka · Home Desk"
              />
            </div>

            {frame >= fNotify ? (
              <div
                style={{
                  opacity: phoneSpring,
                  scale: `${interpolate(phoneSpring, [0, 1], [0.78, 1])}`,
                  translate: `0px ${interpolate(phoneSpring, [0, 1], [32, 0])}px`,
                }}
              >
                <PhoneNotificationSVG
                  alertActive={true}
                  shakeProgress={phoneShake}
                  width={v ? 124 : 158}
                />
              </div>
            ) : null}
          </div>

          {/* Glowing Distance Connection Line */}
          {frame >= fRemote ? (
            <div style={{ display: "flex", justifyContent: "center", padding: v ? "0" : "0 14px" }}>
              <NetworkConnection
                orientation={v ? "vertical" : "horizontal"}
                width={v ? 320 : 520}
                height={v ? 155 : 180}
                drawProgress={lineDraw}
                encrypted={false}
                color={SSH_COLORS.dangerBright}
                secondaryColor={SSH_COLORS.primary}
                arcOffset={v ? 0 : 68}
                packetCount={4}
                speed={0.011}
                tunnelLabel="4,800 KM · REMOTE DATA CENTER"
              />
            </div>
          ) : null}

          {/* Remote Server */}
          {frame >= fRemote ? (
            <div
              style={{
                padding: v ? "18px 28px" : "28px 36px",
                borderRadius: 22,
                backgroundColor: SSH_COLORS.bgCard,
                border: `1.5px solid ${SSH_COLORS.dangerBorder}`,
                boxShadow: SSH_SHADOWS.glowDanger,
                opacity: serverSpring,
                scale: `${interpolate(serverSpring, [0, 1], [0.88, 1])}`,
                translate: v
                  ? `0px ${interpolate(serverSpring, [0, 1], [32, 0])}px`
                  : `${interpolate(serverSpring, [0, 1], [50, 0])}px 0px`,
              }}
            >
              <ServerRackSVG
                width={v ? 166 : 220}
                height={v ? 182 : 240}
                status="alert"
                label="Remote Server"
                ip="192.168.1.100 · EU-WEST"
              />
            </div>
          ) : null}
        </div>

        {/* Bottom Hero Question */}
        <div
          style={{
            minHeight: v ? 92 : 118,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {frame >= fQuestion ? (
            <div
              style={{
                width: v ? "100%" : undefined,
                padding: v ? "18px 24px" : "22px 46px",
                borderRadius: 18,
                background:
                  "linear-gradient(135deg, rgba(99, 102, 241, 0.16), rgba(6, 182, 212, 0.14))",
                border: `1.5px solid ${SSH_COLORS.accentBorder}`,
                boxShadow: SSH_SHADOWS.glowAccent,
                opacity: questionAppear,
                scale: `${interpolate(questionAppear, [0, 1], [0.92, 1])}`,
                textAlign: "center",
              }}
            >
              <WordReveal
                text="How do you control a remote server?"
                startFrame={fQuestion + 4}
                staggerFrames={6}
                highlightWords={["control", "remote", "server?"]}
                highlightColor={SSH_COLORS.accentBright}
                style={{
                  justifyContent: "center",
                  fontFamily: SSH_FONTS.english,
                  fontSize: v ? 32 : 44,
                  fontWeight: 800,
                  color: SSH_COLORS.text,
                  letterSpacing: "-0.015em",
                }}
              />
            </div>
          ) : null}
        </div>
      </div>
    </SceneWrapper>
  );
};

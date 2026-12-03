import React from "react";
import { Audio } from "@remotion/media";
import { Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LockAnimation } from "../components/LockAnimation";
import { NetworkConnection } from "../components/NetworkConnection";
import { SceneWrapper } from "../components/SceneWrapper";
import { LaptopSVG, ServerRackSVG } from "../components/ServerIllustration";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

export const Scene03SshReveal: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fSsh = cueFrame("scene03", 0.5);
  const fSecure = cueFrame("scene03", 2.8);
  const fShell = cueFrame("scene03", 3.45);
  const fProtocol = cueFrame("scene03", 5.0);
  const fArch = cueFrame("scene03", 7.6);
  const fLock = cueFrame("scene03", 12.2);

  const dockProgress = interpolate(frame, [fProtocol, fProtocol + 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const heroY = interpolate(dockProgress, [0, 1], [v ? 390 : 230, v ? 0 : 12]);
  const heroScale = interpolate(dockProgress, [0, 1], [1.0, v ? 0.54 : 0.48]);

  const secureSpring = spring({
    frame: Math.max(0, frame - fSecure),
    fps,
    config: SSH_SPRING.snappy,
  });
  const shellSpring = spring({
    frame: Math.max(0, frame - fShell),
    fps,
    config: SSH_SPRING.snappy,
  });
  const protoSpring = spring({
    frame: Math.max(0, frame - fProtocol - 14),
    fps,
    config: SSH_SPRING.smooth,
  });

  const archSpring = spring({
    frame: Math.max(0, frame - fArch),
    fps,
    config: SSH_SPRING.smooth,
  });

  const tunnelDraw = interpolate(frame, [fArch + 24, fArch + 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const lockVisible = frame >= fLock;

  return (
    <SceneWrapper
      sceneNumber={3}
      chapterTitle="SECURE SHELL"
      cameraZoomFrom={1.01}
      cameraZoomTo={1.035}
    >
      {hasSfx ? (
        <>
          <Audio from={fSsh + 14} src={staticFile(SSH_SFX.chime)} volume={0.34} />
          <Audio from={fArch} src={staticFile(SSH_SFX.whoosh)} volume={0.22} />
          <Audio from={fLock} src={staticFile(SSH_SFX.pop)} volume={0.28} />
        </>
      ) : null}

      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Hero Kinetic Reveal: SSH + SECURE SHELL */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            translate: `0px ${heroY}px`,
            scale: `${heroScale}`,
            transformOrigin: "50% 0%",
          }}
        >
          <div style={{ display: "flex", gap: v ? 16 : 22, alignItems: "center" }}>
            {["S", "S", "H"].map((letter, idx) => {
              const lSpring = spring({
                frame: Math.max(0, frame - (fSsh + idx * 10)),
                fps,
                config: SSH_SPRING.slam,
              });
              return (
                <div
                  key={idx}
                  style={{
                    fontFamily: SSH_FONTS.english,
                    fontSize: v ? 156 : 210,
                    fontWeight: 800,
                    lineHeight: 0.96,
                    letterSpacing: "0.04em",
                    background: `linear-gradient(135deg, #F8FAFC 15%, ${SSH_COLORS.accentBright} 58%, ${SSH_COLORS.primaryBright} 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: `drop-shadow(0 0 36px ${SSH_COLORS.primaryGlow})`,
                    scale: `${interpolate(lSpring, [0, 1], [0.4, 1])}`,
                    opacity: lSpring,
                    translate: `0px ${interpolate(lSpring, [0, 1], [46, 0])}px`,
                  }}
                >
                  {letter}
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: v ? 22 : 32,
              marginTop: 14,
            }}
          >
            <div
              style={{
                fontFamily: SSH_FONTS.mono,
                fontSize: v ? 36 : 48,
                fontWeight: 700,
                letterSpacing: "0.26em",
                color: SSH_COLORS.accentBright,
                opacity: secureSpring,
                translate: `${interpolate(secureSpring, [0, 1], [-36, 0])}px 0px`,
              }}
            >
              SECURE
            </div>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: SSH_COLORS.primaryBright,
                opacity: shellSpring,
              }}
            />
            <div
              style={{
                fontFamily: SSH_FONTS.mono,
                fontSize: v ? 36 : 48,
                fontWeight: 700,
                letterSpacing: "0.26em",
                color: SSH_COLORS.text,
                opacity: shellSpring,
                translate: `${interpolate(shellSpring, [0, 1], [36, 0])}px 0px`,
              }}
            >
              SHELL
            </div>
          </div>
        </div>

        {/* Network Protocol Pill */}
        {frame >= fProtocol ? (
          <div
            style={{
              marginTop: v ? 150 : 196,
              padding: v ? "8px 20px" : "10px 26px",
              borderRadius: 999,
              backgroundColor: SSH_COLORS.primarySoft,
              border: `1.5px solid ${SSH_COLORS.primaryBorder}`,
              fontFamily: SSH_FONTS.mono,
              fontSize: v ? 14.5 : 18,
              fontWeight: 700,
              color: SSH_COLORS.primaryBright,
              letterSpacing: "0.12em",
              opacity: protoSpring,
              scale: `${interpolate(protoSpring, [0, 1], [0.85, 1])}`,
              textAlign: "center",
            }}
          >
            SECURE NETWORK PROTOCOL · CLIENT ⇄ SERVER
          </div>
        ) : null}

        {/* Visual Architecture: Vertical top-to-bottom on 9:16 Reels, Horizontal on 16:9 */}
        {frame >= fArch ? (
          <div
            style={{
              width: "100%",
              flex: 1,
              marginTop: v ? 22 : 54,
              display: "flex",
              flexDirection: v ? "column" : "row",
              alignItems: "center",
              justifyContent: v ? "center" : "space-between",
              gap: v ? 14 : 0,
              opacity: archSpring,
              translate: `0px ${interpolate(archSpring, [0, 1], [40, 0])}px`,
            }}
          >
            {/* Node 1: Local Computer */}
            <div
              style={{
                width: v ? "100%" : 390,
                padding: v ? "20px 24px" : "30px 26px",
                borderRadius: 22,
                backgroundColor: SSH_COLORS.bgCard,
                border: `1.5px solid ${SSH_COLORS.primaryBorder}`,
                boxShadow: SSH_SHADOWS.glowPrimary,
                display: "flex",
                flexDirection: v ? "row" : "column",
                alignItems: "center",
                justifyContent: v ? "space-between" : "center",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: v ? "flex-start" : "center", gap: 8 }}>
                <div
                  style={{
                    padding: "5px 14px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.primarySoft,
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: SSH_COLORS.primaryBright,
                    letterSpacing: "0.1em",
                  }}
                >
                  LOCAL COMPUTER
                </div>
                {v ? (
                  <div style={{ fontFamily: SSH_FONTS.bangla, fontSize: 21, color: SSH_COLORS.textSecondary }}>
                    তোমার নিজের ডিভাইস
                  </div>
                ) : null}
              </div>
              <LaptopSVG
                width={v ? 210 : 260}
                height={v ? 150 : 186}
                screenAccent={SSH_COLORS.accentBright}
                screenLabel="$ ssh secure"
              />
            </div>

            {/* Center: Encrypted Channel + Lock Icon */}
            <div
              style={{
                flex: v ? undefined : 1,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <NetworkConnection
                orientation={v ? "vertical" : "horizontal"}
                width={v ? 320 : 660}
                height={v ? 250 : 170}
                drawProgress={tunnelDraw}
                encrypted={true}
                color={lockVisible ? SSH_COLORS.successBright : SSH_COLORS.accentBright}
                secondaryColor={SSH_COLORS.primary}
                packetCount={7}
                speed={0.015}
                bidirectional={lockVisible}
              />

              {/* Centered Lock Badge overlaid on the Encrypted Channel */}
              {lockVisible ? (
                <div
                  style={{
                    position: "absolute",
                    top: "44%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    padding: 12,
                    borderRadius: "50%",
                    backgroundColor: "rgba(9, 14, 28, 0.94)",
                    border: `2px solid ${SSH_COLORS.successBright}`,
                    boxShadow: SSH_SHADOWS.glowSuccess,
                  }}
                >
                  <LockAnimation
                    size={v ? 64 : 74}
                    lockFrame={fLock}
                    locked={true}
                    color={SSH_COLORS.successBright}
                  />
                </div>
              ) : null}

              <div
                style={{
                  marginTop: v ? -36 : -6,
                  position: "relative",
                  zIndex: 3,
                  padding: "7px 20px",
                  borderRadius: 999,
                  backgroundColor: lockVisible ? "rgba(6, 26, 22, 0.94)" : "rgba(9, 18, 34, 0.94)",
                  border: `1.5px solid ${
                    lockVisible ? SSH_COLORS.successBorder : SSH_COLORS.accentBorder
                  }`,
                  fontFamily: SSH_FONTS.mono,
                  fontSize: v ? 14 : 16,
                  fontWeight: 700,
                  color: lockVisible ? SSH_COLORS.successBright : SSH_COLORS.accentBright,
                  letterSpacing: "0.12em",
                }}
              >
                {lockVisible ? "ENCRYPTED CHANNEL · ESTABLISHED" : "ENCRYPTED CHANNEL"}
              </div>
            </div>

            {/* Node 3: Remote Server */}
            <div
              style={{
                width: v ? "100%" : 390,
                padding: v ? "20px 24px" : "30px 26px",
                borderRadius: 22,
                backgroundColor: SSH_COLORS.bgCard,
                border: `1.5px solid ${
                  lockVisible ? SSH_COLORS.successBorder : SSH_COLORS.accentBorder
                }`,
                boxShadow: lockVisible ? SSH_SHADOWS.glowSuccess : SSH_SHADOWS.glowAccent,
                display: "flex",
                flexDirection: v ? "row" : "column",
                alignItems: "center",
                justifyContent: v ? "space-between" : "center",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: v ? "flex-start" : "center", gap: 8 }}>
                <div
                  style={{
                    padding: "5px 14px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.accentSoft,
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: SSH_COLORS.accentBright,
                    letterSpacing: "0.1em",
                  }}
                >
                  REMOTE SERVER
                </div>
                {v ? (
                  <div style={{ fontFamily: SSH_FONTS.bangla, fontSize: 21, color: SSH_COLORS.textSecondary }}>
                    দূরের ক্লাউড সার্ভার
                  </div>
                ) : null}
              </div>
              <ServerRackSVG
                width={v ? 150 : 190}
                height={v ? 166 : 208}
                status={lockVisible ? "healthy" : "connecting"}
              />
            </div>
          </div>
        ) : null}
      </div>
    </SceneWrapper>
  );
};

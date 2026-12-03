import React from "react";
import { Audio } from "@remotion/media";
import { Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KeyAuthentication } from "../components/KeyAuthentication";
import { LockAnimation } from "../components/LockAnimation";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

export const Scene06Authentication: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fStart = cueFrame("scene06", 0.1);
  const fAuth = cueFrame("scene06", 3.6);
  const fPass = cueFrame("scene06", 6.4);
  const fKeyCard = cueFrame("scene06", 8.8);
  const fPublic = cueFrame("scene06", 11.5);
  const fPrivate = cueFrame("scene06", 14.35);
  const fSignature = cueFrame("scene06", 17.5);
  const fVerified = cueFrame("scene06", 20.1);

  const leftSpring = spring({
    frame: Math.max(0, frame - fPass),
    fps,
    config: SSH_SPRING.snappy,
  });

  const rightSpring = spring({
    frame: Math.max(0, frame - fKeyCard),
    fps,
    config: SSH_SPRING.snappy,
  });

  const sigTravel = interpolate(frame, [fSignature, fVerified], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const verifiedSpring = spring({
    frame: Math.max(0, frame - fVerified),
    fps,
    config: SSH_SPRING.slam,
  });

  const passwordFocused = frame >= fPass && frame < fKeyCard;
  const keyFocused = frame >= fKeyCard;

  return (
    <SceneWrapper
      sceneNumber={6}
      chapterTitle="AUTHENTICATION"
      cameraZoomFrom={1.0}
      cameraZoomTo={1.028}
    >
      {hasSfx ? (
        <>
          <Audio from={fPass} src={staticFile(SSH_SFX.pop)} volume={0.24} />
          <Audio from={fKeyCard} src={staticFile(SSH_SFX.pop)} volume={0.28} />
          <Audio from={fSignature} src={staticFile(SSH_SFX.whoosh)} volume={0.22} />
          <Audio from={fVerified} src={staticFile(SSH_SFX.chime)} volume={0.34} />
        </>
      ) : null}

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: v ? 4 : 28,
          paddingBottom: v ? 6 : 46,
          gap: v ? 16 : 0,
        }}
      >
        <SectionTitle
          badge={frame >= fAuth ? "IDENTITY VERIFICATION" : "TRUST CHALLENGE"}
          title={frame >= fAuth ? "SSH Authentication Methods" : "How Does the Server Trust You?"}
          subtitle="Password Login বনাম Cryptographic SSH Key Pair"
          delayFrames={fStart}
          align="center"
          titleSize={v ? 40 : 50}
        />

        {/* Vertical Stacked Comparison on 9:16 Reels, Side-by-Side on 16:9 */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: v ? "1fr" : "0.86fr 1.14fr",
            gap: v ? 20 : 34,
            marginTop: v ? 6 : 24,
            alignItems: "stretch",
          }}
        >
          {/* PANEL 1: Password Authentication */}
          <div
            style={{
              padding: v ? "20px 24px" : "32px 34px",
              borderRadius: 24,
              backgroundColor: SSH_COLORS.bgCard,
              border: `1.8px solid ${
                passwordFocused ? SSH_COLORS.primaryBright : SSH_COLORS.borderBright
              }`,
              boxShadow: passwordFocused ? SSH_SHADOWS.glowPrimary : SSH_SHADOWS.card,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: v ? 12 : 0,
              opacity: frame >= fPass ? interpolate(leftSpring, [0, 1], [0, keyFocused ? 0.65 : 1]) : 0,
              scale: `${interpolate(leftSpring, [0, 1], [0.94, passwordFocused ? 1.01 : 0.99])}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "5px 12px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.primarySoft,
                    border: `1px solid ${SSH_COLORS.primaryBorder}`,
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: SSH_COLORS.primaryBright,
                  }}
                >
                  OPTION 01 · TRADITIONAL
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.english,
                    fontSize: v ? 28 : 34,
                    fontWeight: 700,
                    color: SSH_COLORS.text,
                    marginTop: 10,
                  }}
                >
                  Password Authentication
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 15 : 17,
                    color: SSH_COLORS.textSecondary,
                    marginTop: 4,
                  }}
                >
                  Username + Password → Server
                </div>
              </div>
            </div>

            {/* Password Input Mockup */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: v ? "1fr 1fr" : "1fr",
                gap: v ? 12 : 16,
              }}
            >
              <div
                style={{
                  padding: v ? "12px 16px" : "16px 20px",
                  borderRadius: 12,
                  backgroundColor: "#070B16",
                  border: `1px solid ${SSH_COLORS.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: SSH_FONTS.mono, fontSize: 13, color: SSH_COLORS.textDim }}>
                  USER
                </span>
                <span
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 17 : 19,
                    fontWeight: 600,
                    color: SSH_COLORS.text,
                  }}
                >
                  developer
                </span>
              </div>

              <div
                style={{
                  padding: v ? "12px 16px" : "16px 20px",
                  borderRadius: 12,
                  backgroundColor: "#070B16",
                  border: `1px solid ${SSH_COLORS.primaryBorder}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: SSH_FONTS.mono, fontSize: 13, color: SSH_COLORS.textDim }}>
                  PASS
                </span>
                <span
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 20 : 24,
                    letterSpacing: "0.18em",
                    color: SSH_COLORS.primaryBright,
                  }}
                >
                  ••••••••
                </span>
              </div>
            </div>

            <div
              style={{
                padding: v ? "10px 14px" : "12px 16px",
                borderRadius: 12,
                backgroundColor: SSH_COLORS.warningSoft,
                border: `1px solid ${SSH_COLORS.warningBorder}`,
                fontFamily: SSH_FONTS.mono,
                fontSize: v ? 13 : 14,
                color: SSH_COLORS.warningBright,
              }}
            >
              Note: Vulnerable to brute-force if password is weak
            </div>
          </div>

          {/* PANEL 2: SSH Key Authentication (Hero Spotlight) */}
          <div
            style={{
              padding: v ? "22px 24px" : "32px 36px",
              borderRadius: 24,
              backgroundColor: SSH_COLORS.bgCardElevated,
              border: `2px solid ${
                frame >= fVerified ? SSH_COLORS.successBright : SSH_COLORS.accentBright
              }`,
              boxShadow: frame >= fVerified ? SSH_SHADOWS.glowSuccess : SSH_SHADOWS.glowAccent,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: v ? 14 : 0,
              opacity: frame >= fKeyCard ? rightSpring : 0,
              scale: `${interpolate(rightSpring, [0, 1], [0.94, 1])}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "5px 12px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.successSoft,
                    border: `1px solid ${SSH_COLORS.successBorder}`,
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: SSH_COLORS.successBright,
                  }}
                >
                  OPTION 02 · RECOMMENDED
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.english,
                    fontSize: v ? 28 : 34,
                    fontWeight: 700,
                    color: SSH_COLORS.text,
                    marginTop: 10,
                  }}
                >
                  SSH Key Authentication
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 15 : 17,
                    color: SSH_COLORS.accentBright,
                    marginTop: 4,
                  }}
                >
                  Private Key + Public Key → Verification
                </div>
              </div>

              <LockAnimation
                size={v ? 64 : 74}
                lockFrame={fVerified}
                locked={frame >= fVerified}
                color={frame >= fVerified ? SSH_COLORS.successBright : SSH_COLORS.accentBright}
              />
            </div>

            {/* Distinct Public vs Private Key Placement */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: v ? "1fr" : "1fr 1fr",
                gap: v ? 12 : 20,
              }}
            >
              {/* Local Laptop -> Private Key */}
              <div
                style={{
                  padding: v ? "14px 16px" : "20px",
                  borderRadius: 16,
                  backgroundColor: "#070B16",
                  border: `1.5px solid ${
                    frame >= fPrivate ? SSH_COLORS.warningBright : SSH_COLORS.border
                  }`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: SSH_COLORS.warningBright,
                    letterSpacing: "0.1em",
                  }}
                >
                  YOUR LAPTOP (LOCAL VAULT)
                </div>
                <KeyAuthentication
                  variant="private"
                  size={v ? 56 : 66}
                  delayFrames={fKeyCard + 10}
                  highlighted={frame >= fPrivate && frame < fVerified}
                  subtitle="Never leaves your device"
                />
              </div>

              {/* Remote Server -> Public Key */}
              <div
                style={{
                  padding: v ? "14px 16px" : "20px",
                  borderRadius: 16,
                  backgroundColor: "#070B16",
                  border: `1.5px solid ${
                    frame >= fPublic ? SSH_COLORS.accentBright : SSH_COLORS.border
                  }`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: SSH_COLORS.accentBright,
                    letterSpacing: "0.1em",
                  }}
                >
                  REMOTE SERVER (authorized_keys)
                </div>
                <KeyAuthentication
                  variant="public"
                  size={v ? 56 : 66}
                  delayFrames={fKeyCard + 18}
                  highlighted={frame >= fPublic && frame < fPrivate}
                  subtitle="Stored safely on Server"
                />
              </div>
            </div>

            {/* Signature Verification Track */}
            <div
              style={{
                padding: v ? "14px 18px" : "18px 22px",
                borderRadius: 14,
                backgroundColor: "rgba(9, 14, 28, 0.9)",
                border: `1.5px solid ${
                  frame >= fVerified ? SSH_COLORS.successBright : SSH_COLORS.accentBorder
                }`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 13 : 15,
                    fontWeight: 700,
                    color: SSH_COLORS.warningBright,
                  }}
                >
                  {v ? "PRIVATE SIGN" : "SIGN WITH PRIVATE KEY"}
                </span>

                <div
                  style={{
                    flex: 1,
                    height: 26,
                    margin: "0 14px",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: 3,
                      borderRadius: 2,
                      background: `linear-gradient(90deg, ${SSH_COLORS.warningBright}, ${SSH_COLORS.accentBright}, ${SSH_COLORS.successBright})`,
                      opacity: frame >= fSignature ? 0.85 : 0.25,
                    }}
                  />
                  {frame >= fSignature ? (
                    <div
                      style={{
                        position: "absolute",
                        left: `${sigTravel * 74}%`,
                        padding: "3px 10px",
                        borderRadius: 999,
                        backgroundColor: SSH_COLORS.accent,
                        color: "#060913",
                        fontFamily: SSH_FONTS.mono,
                        fontSize: 11.5,
                        fontWeight: 800,
                        boxShadow: `0 0 16px ${SSH_COLORS.accentBright}`,
                        whiteSpace: "nowrap",
                      }}
                    >
                      SIG#9F4A
                    </div>
                  ) : null}
                </div>

                <span
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 13 : 15,
                    fontWeight: 700,
                    color: frame >= fVerified ? SSH_COLORS.successBright : SSH_COLORS.accentBright,
                    scale: frame >= fVerified ? `${interpolate(verifiedSpring, [0, 1], [1.22, 1])}` : "1",
                  }}
                >
                  {frame >= fVerified ? "VERIFIED ✓" : "PUBLIC CHECK"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};

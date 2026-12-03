import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedArrow } from "../components/AnimatedArrow";
import { LockAnimation } from "../components/LockAnimation";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { LaptopSVG, ServerRackSVG } from "../components/ServerIllustration";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

export const Scene04Architecture: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fTitle = cueFrame("scene04", 0.1);
  const fClient = cueFrame("scene04", 2.8);
  const fServer = cueFrame("scene04", 5.5);
  const fStep1 = cueFrame("scene04", 8.8);
  const fStep2 = cueFrame("scene04", 11.1);
  const fStep3 = cueFrame("scene04", 12.6);
  const fStep4 = cueFrame("scene04", 14.2);

  const clientSpring = spring({
    frame: Math.max(0, frame - fClient),
    fps,
    config: SSH_SPRING.snappy,
  });

  const serverSpring = spring({
    frame: Math.max(0, frame - fServer),
    fps,
    config: SSH_SPRING.snappy,
  });

  const clientFocused = frame >= fClient && frame < fServer;
  const serverFocused = frame >= fServer && frame < fStep1;
  const sessionReady = frame >= fStep4 + 28;

  const verticalSteps = [
    { num: 1, label: "Connection Request", dir: "CLIENT → SERVER", color: SSH_COLORS.primaryBright, start: fStep1 },
    { num: 2, label: "Server Verification", dir: "SERVER → CLIENT", color: SSH_COLORS.accentBright, start: fStep2 },
    { num: 3, label: "Authentication", dir: "CLIENT → SERVER", color: SSH_COLORS.warningBright, start: fStep3 },
    { num: 4, label: "Secure Session Established", dir: "ENCRYPTED ⇄ TUNNEL", color: SSH_COLORS.successBright, start: fStep4 },
  ] as const;

  return (
    <SceneWrapper
      sceneNumber={4}
      chapterTitle="CLIENT · SERVER"
      cameraZoomFrom={1.0}
      cameraZoomTo={1.028}
    >
      {hasSfx ? (
        <>
          <Audio from={fClient} src={staticFile(SSH_SFX.pop)} volume={0.24} />
          <Audio from={fServer} src={staticFile(SSH_SFX.pop)} volume={0.24} />
          <Audio from={fStep1} src={staticFile(SSH_SFX.whoosh)} volume={0.2} />
          <Audio from={fStep4 + 12} src={staticFile(SSH_SFX.chime)} volume={0.32} />
        </>
      ) : null}

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: v ? 6 : 32,
          paddingBottom: v ? 8 : 46,
          gap: v ? 18 : 0,
        }}
      >
        <SectionTitle
          badge="ARCHITECTURE"
          title="Client–Server Architecture"
          subtitle="কীভাবে SSH Client এবং SSH Server একসাথে কাজ করে"
          delayFrames={fTitle}
          align="center"
          titleSize={v ? 42 : 54}
        />

        {v ? (
          /* VERTICAL 9:16 REELS STACKED HANDSHAKE ARCHITECTURE */
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            {/* Top Panel: SSH CLIENT */}
            <div
              style={{
                width: "100%",
                padding: "18px 24px",
                borderRadius: 22,
                backgroundColor: SSH_COLORS.bgCard,
                border: `2px solid ${
                  clientFocused
                    ? SSH_COLORS.primaryBright
                    : sessionReady
                      ? SSH_COLORS.successBorder
                      : SSH_COLORS.primaryBorder
                }`,
                boxShadow: clientFocused ? SSH_SHADOWS.glowPrimary : SSH_SHADOWS.card,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: clientSpring,
                scale: `${interpolate(clientSpring, [0, 1], [0.92, clientFocused ? 1.02 : 1])}`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-block",
                    padding: "5px 14px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.primarySoft,
                    border: `1px solid ${SSH_COLORS.primaryBorder}`,
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: SSH_COLORS.primaryBright,
                    letterSpacing: "0.12em",
                  }}
                >
                  SSH CLIENT
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.bangla,
                    fontSize: 24,
                    fontWeight: 700,
                    color: SSH_COLORS.text,
                    marginTop: 8,
                  }}
                >
                  তোমার নিজের Laptop
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 13.5,
                    color: SSH_COLORS.textSecondary,
                    marginTop: 4,
                  }}
                >
                  ROLE: INITIATOR · OpenSSH Client
                </div>
              </div>
              <LaptopSVG
                width={186}
                height={132}
                screenAccent={sessionReady ? SSH_COLORS.successBright : SSH_COLORS.primaryBright}
                screenLabel={sessionReady ? "connected" : "$ ssh init"}
              />
            </div>

            {/* Middle: 4 Animated Sequential Handshake Steps */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: "10px 6px",
              }}
            >
              {verticalSteps.map((st) => {
                const p = spring({
                  frame: Math.max(0, frame - st.start),
                  fps,
                  config: SSH_SPRING.snappy,
                });
                const isShown = frame >= st.start;
                return (
                  <div
                    key={st.num}
                    style={{
                      padding: "14px 20px",
                      borderRadius: 16,
                      backgroundColor: isShown ? `${st.color}16` : "rgba(15, 23, 42, 0.4)",
                      border: `1.5px solid ${isShown ? st.color : SSH_COLORS.border}`,
                      boxShadow: isShown && st.num === 4 ? SSH_SHADOWS.glowSuccess : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity: isShown ? p : 0.16,
                      translate: `${isShown ? interpolate(p, [0, 1], [st.num % 2 === 0 ? 32 : -32, 0]) : 0}px 0px`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          backgroundColor: st.color,
                          color: "#060913",
                          fontFamily: SSH_FONTS.mono,
                          fontSize: 15,
                          fontWeight: 800,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {st.num}
                      </span>
                      <span
                        style={{
                          fontFamily: SSH_FONTS.english,
                          fontSize: 22,
                          fontWeight: 700,
                          color: SSH_COLORS.text,
                        }}
                      >
                        {st.label}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: SSH_FONTS.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: st.color,
                        letterSpacing: "0.06em",
                      }}
                    >
                      {st.dir}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Bottom Panel: SSH SERVER */}
            <div
              style={{
                width: "100%",
                padding: "18px 24px",
                borderRadius: 22,
                backgroundColor: SSH_COLORS.bgCard,
                border: `2px solid ${
                  serverFocused
                    ? SSH_COLORS.accentBright
                    : sessionReady
                      ? SSH_COLORS.successBorder
                      : SSH_COLORS.accentBorder
                }`,
                boxShadow: serverFocused
                  ? SSH_SHADOWS.glowAccent
                  : sessionReady
                    ? SSH_SHADOWS.glowSuccess
                    : SSH_SHADOWS.card,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: serverSpring,
                scale: `${interpolate(serverSpring, [0, 1], [0.92, serverFocused ? 1.02 : 1])}`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-block",
                    padding: "5px 14px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.accentSoft,
                    border: `1px solid ${SSH_COLORS.accentBorder}`,
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 13.5,
                    fontWeight: 700,
                    color: SSH_COLORS.accentBright,
                    letterSpacing: "0.12em",
                  }}
                >
                  SSH SERVER
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.bangla,
                    fontSize: 24,
                    fontWeight: 700,
                    color: SSH_COLORS.text,
                    marginTop: 8,
                  }}
                >
                  দূরের Remote Computer
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 13.5,
                    color: SSH_COLORS.accentBright,
                    marginTop: 4,
                  }}
                >
                  DAEMON: sshd · TCP Port 22
                </div>
              </div>
              <ServerRackSVG
                width={136}
                height={152}
                status={sessionReady ? "healthy" : frame >= fStep1 ? "connecting" : "idle"}
              />
            </div>
          </div>
        ) : (
          /* LANDSCAPE 16:9 SPLIT PANEL ARCHITECTURE */
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 28,
              marginTop: 18,
            }}
          >
            <div
              style={{
                width: 470,
                height: 580,
                padding: "32px 30px",
                borderRadius: 26,
                backgroundColor: SSH_COLORS.bgCard,
                border: `2px solid ${
                  clientFocused
                    ? SSH_COLORS.primaryBright
                    : sessionReady
                      ? SSH_COLORS.successBorder
                      : SSH_COLORS.primaryBorder
                }`,
                boxShadow: clientFocused ? SSH_SHADOWS.glowPrimary : SSH_SHADOWS.card,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: clientSpring,
                scale: `${interpolate(clientSpring, [0, 1], [0.88, clientFocused ? 1.03 : 1])}`,
                translate: `${interpolate(clientSpring, [0, 1], [-60, 0])}px 0px`,
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "6px 16px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.primarySoft,
                    border: `1px solid ${SSH_COLORS.primaryBorder}`,
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: SSH_COLORS.primaryBright,
                    letterSpacing: "0.14em",
                  }}
                >
                  SSH CLIENT
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.bangla,
                    fontSize: 24,
                    fontWeight: 600,
                    color: SSH_COLORS.text,
                    marginTop: 10,
                  }}
                >
                  তোমার নিজের Laptop
                </div>
              </div>

              <LaptopSVG
                width={290}
                height={206}
                screenAccent={sessionReady ? SSH_COLORS.successBright : SSH_COLORS.primaryBright}
                screenLabel={sessionReady ? "ssh: connected" : "$ ssh init"}
              />

              <div
                style={{
                  width: "100%",
                  padding: "14px 18px",
                  borderRadius: 14,
                  backgroundColor: "rgba(9, 14, 28, 0.8)",
                  border: `1px solid ${SSH_COLORS.border}`,
                  fontFamily: SSH_FONTS.mono,
                  fontSize: 14,
                  color: SSH_COLORS.textSecondary,
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>ROLE: INITIATOR</span>
                <span style={{ color: SSH_COLORS.primaryBright }}>OpenSSH Client</span>
              </div>
            </div>

            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 24,
              }}
            >
              <AnimatedArrow
                width={560}
                direction="right"
                startFrame={fStep1}
                durationFrames={38}
                color={SSH_COLORS.primaryBright}
                stepNumber={1}
                label="Connection Request"
                active={frame >= fStep1}
              />
              <AnimatedArrow
                width={560}
                direction="left"
                startFrame={fStep2}
                durationFrames={38}
                color={SSH_COLORS.accentBright}
                stepNumber={2}
                label="Server Verification"
                active={frame >= fStep2}
              />
              <AnimatedArrow
                width={560}
                direction="right"
                startFrame={fStep3}
                durationFrames={38}
                color={SSH_COLORS.warningBright}
                stepNumber={3}
                label="Authentication"
                active={frame >= fStep3}
              />
              <AnimatedArrow
                width={560}
                direction="both"
                startFrame={fStep4}
                durationFrames={44}
                color={SSH_COLORS.successBright}
                stepNumber={4}
                label="Secure Session Established"
                active={frame >= fStep4}
              />

              {sessionReady ? (
                <div
                  style={{
                    marginTop: 6,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "10px 24px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.successSoft,
                    border: `1.5px solid ${SSH_COLORS.successBright}`,
                    boxShadow: SSH_SHADOWS.glowSuccess,
                  }}
                >
                  <LockAnimation
                    size={40}
                    lockFrame={fStep4 + 28}
                    locked={true}
                    color={SSH_COLORS.successBright}
                    showPulseRing={false}
                  />
                  <span
                    style={{
                      fontFamily: SSH_FONTS.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: SSH_COLORS.successBright,
                      letterSpacing: "0.08em",
                    }}
                  >
                    ENCRYPTED TUNNEL READY
                  </span>
                </div>
              ) : (
                <div style={{ height: 66 }} />
              )}
            </div>

            <div
              style={{
                width: 470,
                height: 580,
                padding: "32px 30px",
                borderRadius: 26,
                backgroundColor: SSH_COLORS.bgCard,
                border: `2px solid ${
                  serverFocused
                    ? SSH_COLORS.accentBright
                    : sessionReady
                      ? SSH_COLORS.successBorder
                      : SSH_COLORS.accentBorder
                }`,
                boxShadow: serverFocused
                  ? SSH_SHADOWS.glowAccent
                  : sessionReady
                    ? SSH_SHADOWS.glowSuccess
                    : SSH_SHADOWS.card,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: serverSpring,
                scale: `${interpolate(serverSpring, [0, 1], [0.88, serverFocused ? 1.03 : 1])}`,
                translate: `${interpolate(serverSpring, [0, 1], [60, 0])}px 0px`,
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "6px 16px",
                    borderRadius: 999,
                    backgroundColor: SSH_COLORS.accentSoft,
                    border: `1px solid ${SSH_COLORS.accentBorder}`,
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: SSH_COLORS.accentBright,
                    letterSpacing: "0.14em",
                  }}
                >
                  SSH SERVER
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.bangla,
                    fontSize: 24,
                    fontWeight: 600,
                    color: SSH_COLORS.text,
                    marginTop: 10,
                  }}
                >
                  দূরের Remote Computer
                </div>
              </div>

              <ServerRackSVG
                width={208}
                height={230}
                status={sessionReady ? "healthy" : frame >= fStep1 ? "connecting" : "idle"}
              />

              <div
                style={{
                  width: "100%",
                  padding: "14px 18px",
                  borderRadius: 14,
                  backgroundColor: "rgba(9, 14, 28, 0.8)",
                  border: `1px solid ${SSH_COLORS.border}`,
                  fontFamily: SSH_FONTS.mono,
                  fontSize: 14,
                  color: SSH_COLORS.textSecondary,
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>DAEMON: sshd</span>
                <span style={{ color: SSH_COLORS.accentBright }}>TCP Port 22</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </SceneWrapper>
  );
};

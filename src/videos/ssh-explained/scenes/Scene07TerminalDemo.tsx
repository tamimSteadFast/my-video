import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { TerminalEntry, TerminalWindow } from "../components/TerminalWindow";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

export const Scene07TerminalDemo: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fStart = cueFrame("scene07", 0.1);
  const fOpenTerm = cueFrame("scene07", 2.1);
  const fTypeSsh = cueFrame("scene07", 4.6);
  const fEnter = cueFrame("scene07", 12.4);
  const fConnecting = cueFrame("scene07", 13.2);
  const fAuthOk = cueFrame("scene07", 14.4);
  const fWelcome = cueFrame("scene07", 15.5);
  const fWhoami = cueFrame("scene07", 19.0);
  const fWhoamiOut = cueFrame("scene07", 19.9);
  const fPwd = cueFrame("scene07", 20.6);
  const fPwdOut = cueFrame("scene07", 21.4);
  const fLs = cueFrame("scene07", 22.1);
  const fLsOut = cueFrame("scene07", 22.9);

  const isConnected = frame >= fWelcome;

  const entries: TerminalEntry[] = [
    {
      kind: "command",
      prompt: "dev@laptop:~$",
      text: "ssh user@192.168.1.100",
      startFrame: fTypeSsh,
      charsPerSec: 4.1,
    },
    {
      kind: "output",
      text: "Connecting to 192.168.1.100...",
      startFrame: fConnecting,
    },
    {
      kind: "success",
      text: "Authentication successful. (ed25519)",
      startFrame: fAuthOk,
    },
    {
      kind: "accent",
      text: "Welcome to Ubuntu Server 24.04 LTS.",
      startFrame: fWelcome,
    },
    {
      kind: "command",
      prompt: "user@ubuntu-server:~$",
      text: "whoami",
      startFrame: fWhoami,
      charsPerSec: 12,
    },
    {
      kind: "output",
      text: "user",
      startFrame: fWhoamiOut,
    },
    {
      kind: "command",
      prompt: "user@ubuntu-server:~$",
      text: "pwd",
      startFrame: fPwd,
      charsPerSec: 12,
    },
    {
      kind: "output",
      text: "/home/user/webapp",
      startFrame: fPwdOut,
    },
    {
      kind: "command",
      prompt: "user@ubuntu-server:~$",
      text: "ls",
      startFrame: fLs,
      charsPerSec: 12,
    },
    {
      kind: "info",
      text: "server.js   package.json   nginx.conf",
      startFrame: fLsOut,
    },
  ];

  const enterPressed = frame >= fEnter && frame <= fEnter + 55;
  const enterSpring = spring({
    frame: Math.max(0, frame - fEnter),
    fps,
    config: SSH_SPRING.slam,
  });

  const clickFrames = [
    fTypeSsh + 6,
    fTypeSsh + 42,
    fTypeSsh + 80,
    fTypeSsh + 120,
    fTypeSsh + 165,
    fTypeSsh + 210,
    fTypeSsh + 260,
    fEnter,
    fWhoami + 6,
    fPwd + 6,
    fLs + 6,
  ];

  return (
    <SceneWrapper
      sceneNumber={7}
      chapterTitle="LIVE TERMINAL"
      cameraZoomFrom={1.0}
      cameraZoomTo={1.032}
    >
      {hasSfx ? (
        <>
          <Audio from={fOpenTerm} src={staticFile(SSH_SFX.whoosh)} volume={0.22} />
          {clickFrames.map((cf, i) => (
            <Audio key={i} from={cf} src={staticFile(SSH_SFX.click)} volume={0.18} />
          ))}
          <Audio from={fAuthOk} src={staticFile(SSH_SFX.chime)} volume={0.32} />
        </>
      ) : null}

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: v ? 4 : 26,
          paddingBottom: v ? 6 : 42,
          gap: v ? 14 : 0,
        }}
      >
        {/* Top Row: Title + Live Session Mode Pill */}
        <div
          style={{
            display: "flex",
            flexDirection: v ? "column" : "row",
            justifyContent: "space-between",
            alignItems: v ? "stretch" : "center",
            gap: v ? 12 : 0,
          }}
        >
          <SectionTitle
            badge="PRACTICAL DEMO"
            title="Connecting via SSH Terminal"
            subtitle="একটি মাত্র Command-এ Local Laptop থেকে Remote Server-এ প্রবেশ"
            delayFrames={fStart}
            titleSize={v ? 38 : 46}
          />

          <div
            style={{
              padding: v ? "10px 18px" : "14px 24px",
              borderRadius: 14,
              backgroundColor: isConnected ? SSH_COLORS.successSoft : SSH_COLORS.primarySoft,
              border: `1.5px solid ${
                isConnected ? SSH_COLORS.successBright : SSH_COLORS.primaryBorder
              }`,
              boxShadow: isConnected ? SSH_SHADOWS.glowSuccess : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: isConnected ? SSH_COLORS.successBright : SSH_COLORS.primaryBright,
                  boxShadow: `0 0 12px ${
                    isConnected ? SSH_COLORS.successBright : SSH_COLORS.primaryBright
                  }`,
                }}
              />
              <span
                style={{
                  fontFamily: SSH_FONTS.mono,
                  fontSize: 12,
                  color: SSH_COLORS.textSecondary,
                  letterSpacing: "0.1em",
                }}
              >
                ACTIVE SHELL
              </span>
            </div>
            <div
              style={{
                fontFamily: SSH_FONTS.mono,
                fontSize: v ? 15 : 17,
                fontWeight: 700,
                color: isConnected ? SSH_COLORS.successBright : SSH_COLORS.primaryBright,
              }}
            >
              {isConnected ? "REMOTE · 192.168.1.100" : "LOCAL · LAPTOP"}
            </div>
          </div>
        </div>

        {/* Main Stage: Terminal + Command Reference (Vertical Stack on 9:16, Split on 16:9) */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: v ? "column" : "row",
            alignItems: v ? "stretch" : "center",
            justifyContent: "space-between",
            gap: v ? 16 : 32,
            marginTop: v ? 4 : 18,
          }}
        >
          <div style={{ position: "relative" }}>
            <TerminalWindow
              title={
                isConnected
                  ? "ssh — user@192.168.1.100 (Ubuntu)"
                  : "zsh — dev@laptop (~)"
              }
              entries={entries}
              width={v ? "100%" : 1260}
              height={v ? 550 : 640}
              fontSize={v ? 21 : 25}
              appearFrame={fOpenTerm}
              activePrompt="dev@laptop:~$"
              borderAccent={isConnected ? SSH_COLORS.successBright : SSH_COLORS.accentBorder}
            />

            {/* Floating [ ↵ ENTER ] Keycap Pop */}
            {enterPressed ? (
              <div
                style={{
                  position: "absolute",
                  right: 24,
                  bottom: 24,
                  padding: "12px 24px",
                  borderRadius: 14,
                  background: `linear-gradient(135deg, ${SSH_COLORS.primary}, ${SSH_COLORS.accent})`,
                  color: "#060913",
                  fontFamily: SSH_FONTS.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  boxShadow: SSH_SHADOWS.glowAccent,
                  scale: `${interpolate(enterSpring, [0, 0.5, 1], [1.2, 0.92, 1])}`,
                }}
              >
                ↵ ENTER
              </div>
            ) : null}
          </div>

          {/* Command Anatomy + Remote Commands Panel */}
          <div
            style={{
              flex: v ? undefined : 1,
              height: v ? undefined : 640,
              display: "grid",
              gridTemplateColumns: v ? "1fr 1fr" : "1fr",
              gap: v ? 14 : 18,
            }}
          >
            {/* Syntax Anatomy Card */}
            <div
              style={{
                padding: v ? "16px 18px" : "24px 24px",
                borderRadius: 18,
                backgroundColor: SSH_COLORS.bgCard,
                border: `1px solid ${SSH_COLORS.borderBright}`,
                display: "flex",
                flexDirection: "column",
                gap: v ? 10 : 16,
              }}
            >
              <div
                style={{
                  fontFamily: SSH_FONTS.mono,
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: SSH_COLORS.accentBright,
                  letterSpacing: "0.12em",
                }}
              >
                COMMAND ANATOMY
              </div>

              {[
                { token: "ssh", desc: "SSH Client", color: SSH_COLORS.primaryBright },
                { token: "user", desc: "Remote User", color: SSH_COLORS.accentBright },
                { token: "192.168.1.100", desc: "Server IP", color: SSH_COLORS.successBright },
              ].map((item) => (
                <div
                  key={item.token}
                  style={{
                    padding: v ? "9px 12px" : "12px 16px",
                    borderRadius: 10,
                    backgroundColor: "#070B16",
                    border: `1px solid ${item.color}44`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      fontFamily: SSH_FONTS.mono,
                      fontSize: v ? 15 : 19,
                      fontWeight: 700,
                      color: item.color,
                    }}
                  >
                    {item.token}
                  </div>
                  <div
                    style={{
                      fontFamily: SSH_FONTS.english,
                      fontSize: v ? 13 : 14,
                      color: SSH_COLORS.textSecondary,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Remote Commands Live Reference */}
            <div
              style={{
                padding: v ? "16px 18px" : "22px 24px",
                borderRadius: 18,
                backgroundColor: SSH_COLORS.bgCard,
                border: `1px solid ${
                  frame >= fWhoami ? SSH_COLORS.successBorder : SSH_COLORS.border
                }`,
                display: "flex",
                flexDirection: "column",
                gap: v ? 10 : 12,
              }}
            >
              <div
                style={{
                  fontFamily: SSH_FONTS.mono,
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: SSH_COLORS.successBright,
                  letterSpacing: "0.12em",
                }}
              >
                REMOTE COMMANDS
              </div>

              {[
                { cmd: "whoami", info: "Active user", activeAt: fWhoami },
                { cmd: "pwd", info: "Current path", activeAt: fPwd },
                { cmd: "ls", info: "List files", activeAt: fLs },
              ].map((c) => {
                const isActive = frame >= c.activeAt;
                return (
                  <div
                    key={c.cmd}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: v ? "9px 12px" : "10px 14px",
                      borderRadius: 10,
                      backgroundColor: isActive ? SSH_COLORS.successSoft : "#070B16",
                      border: `1px solid ${
                        isActive ? SSH_COLORS.successBright : SSH_COLORS.border
                      }`,
                      opacity: isActive ? 1 : 0.45,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: SSH_FONTS.mono,
                        fontSize: v ? 15 : 16,
                        fontWeight: 700,
                        color: isActive ? SSH_COLORS.successBright : SSH_COLORS.text,
                      }}
                    >
                      $ {c.cmd}
                    </span>
                    <span
                      style={{
                        fontFamily: SSH_FONTS.english,
                        fontSize: 13,
                        color: SSH_COLORS.textSecondary,
                      }}
                    >
                      {c.info}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};

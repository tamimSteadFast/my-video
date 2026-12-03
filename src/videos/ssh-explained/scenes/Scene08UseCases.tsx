import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

const USE_CASES = [
  {
    id: "linux",
    title: "Linux Server Management",
    tag: "SYSTEM ADMIN",
    command: "systemctl status nginx",
    color: SSH_COLORS.accentBright,
    cueSec: 0.9,
  },
  {
    id: "node",
    title: "Node.js Deployment",
    tag: "APP DEPLOY",
    command: "pm2 restart api-server",
    color: SSH_COLORS.successBright,
    cueSec: 3.9,
  },
  {
    id: "git",
    title: "Git Repository Access",
    tag: "VERSION CONTROL",
    command: "git push origin main",
    color: SSH_COLORS.primaryBright,
    cueSec: 6.8,
  },
  {
    id: "db",
    title: "Database Management",
    tag: "SSH TUNNELING",
    command: "ssh -L 5432:localhost:5432",
    color: SSH_COLORS.warningBright,
    cueSec: 9.3,
  },
  {
    id: "remote",
    title: "Remote Command Execution",
    tag: "AUTOMATION",
    command: "ssh prod 'df -h && uptime'",
    color: SSH_COLORS.accentBright,
    cueSec: 10.8,
  },
] as const;

const UseCaseIcon: React.FC<{ id: (typeof USE_CASES)[number]["id"]; color: string; size?: number }> = ({
  id,
  color,
  size = 46,
}) => {
  switch (id) {
    case "linux":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="6" y="8" width="36" height="12" rx="3.5" stroke={color} strokeWidth="2.6" />
          <rect x="6" y="28" width="36" height="12" rx="3.5" stroke={color} strokeWidth="2.6" />
          <circle cx="34" cy="14" r="2.2" fill={color} />
          <circle cx="34" cy="34" r="2.2" fill={color} />
          <line x1="13" y1="14" x2="23" y2="14" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="13" y1="34" x2="23" y2="34" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "node":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <polygon
            points="24,5 41,14.5 41,33.5 24,43 7,33.5 7,14.5"
            stroke={color}
            strokeWidth="2.6"
            fill={`${color}18`}
          />
          <path d="M 18 29 V 19 L 30 29 V 19" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <circle cx="15" cy="12" r="5" stroke={color} strokeWidth="2.6" />
          <circle cx="15" cy="36" r="5" stroke={color} strokeWidth="2.6" />
          <circle cx="34" cy="22" r="5" stroke={color} strokeWidth="2.6" />
          <line x1="15" y1="17" x2="15" y2="31" stroke={color} strokeWidth="2.6" />
          <path d="M 15 24 C 24 24 24 22 29 22" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "db":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <ellipse cx="24" cy="12" rx="15" ry="6" stroke={color} strokeWidth="2.6" />
          <path d="M 9 12 V 36 C 9 39.3 15.7 42 24 42 C 32.3 42 39 39.3 39 36 V 12" stroke={color} strokeWidth="2.6" />
          <path d="M 9 24 C 9 27.3 15.7 30 24 30 C 32.3 30 39 27.3 39 24" stroke={color} strokeWidth="2.4" />
        </svg>
      );
    case "remote":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="6" y="8" width="36" height="32" rx="6" stroke={color} strokeWidth="2.6" />
          <path d="M 14 20 L 21 25 L 14 30" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="25" y1="30" x2="34" y2="30" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
  }
};

export const Scene08UseCases: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fStart = cueFrame("scene08", 0.05);
  const fDevOps = cueFrame("scene08", 13.0);

  const devOpsSpring = spring({
    frame: Math.max(0, frame - fDevOps),
    fps,
    config: SSH_SPRING.snappy,
  });

  const renderCard = (uc: (typeof USE_CASES)[number], spanTwo = false) => {
    const cf = cueFrame("scene08", uc.cueSec);
    const p = spring({
      frame: Math.max(0, frame - cf),
      fps,
      config: SSH_SPRING.snappy,
    });
    const isJustRevealed = frame >= cf && frame < cf + 130;

    return (
      <div
        key={uc.id}
        style={{
          gridColumn: spanTwo ? "1 / -1" : undefined,
          padding: v ? "20px 20px" : "28px 28px",
          borderRadius: 20,
          backgroundColor: SSH_COLORS.bgCardElevated,
          border: `1.5px solid ${isJustRevealed ? uc.color : `${uc.color}44`}`,
          boxShadow: isJustRevealed ? `0 0 32px ${uc.color}33` : SSH_SHADOWS.card,
          display: "flex",
          flexDirection: "column",
          gap: v ? 12 : 16,
          opacity: frame >= cf ? p : 0,
          scale: `${interpolate(p, [0, 1], [0.9, isJustRevealed ? 1.02 : 1])}`,
          translate: `0px ${interpolate(p, [0, 1], [28, 0])}px`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              width: v ? 56 : 68,
              height: v ? 56 : 68,
              borderRadius: 14,
              backgroundColor: `${uc.color}18`,
              border: `1px solid ${uc.color}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <UseCaseIcon id={uc.id} color={uc.color} size={v ? 38 : 46} />
          </div>
          <span
            style={{
              fontFamily: SSH_FONTS.mono,
              fontSize: 11.5,
              fontWeight: 700,
              color: uc.color,
              letterSpacing: "0.1em",
            }}
          >
            {uc.tag}
          </span>
        </div>

        <div
          style={{
            fontFamily: SSH_FONTS.english,
            fontSize: v ? 23 : 27,
            fontWeight: 700,
            color: SSH_COLORS.text,
            lineHeight: 1.2,
          }}
        >
          {uc.title}
        </div>

        <div
          style={{
            padding: v ? "9px 12px" : "10px 14px",
            borderRadius: 10,
            backgroundColor: "#060913",
            border: `1px solid ${SSH_COLORS.border}`,
            fontFamily: SSH_FONTS.mono,
            fontSize: v ? 14 : 15,
            color: uc.color,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          $ {uc.command}
        </div>
      </div>
    );
  };

  return (
    <SceneWrapper
      sceneNumber={8}
      chapterTitle="USE CASES"
      cameraZoomFrom={1.0}
      cameraZoomTo={1.028}
    >
      {hasSfx ? (
        <>
          {USE_CASES.map((uc) => (
            <Audio
              key={uc.id}
              from={cueFrame("scene08", uc.cueSec)}
              src={staticFile(SSH_SFX.pop)}
              volume={0.22}
            />
          ))}
          <Audio from={fDevOps} src={staticFile(SSH_SFX.chime)} volume={0.3} />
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
          badge="REAL-WORLD WORKFLOWS"
          title="Where Developers Use SSH Every Day"
          subtitle="প্রতিদিনের Server Management, Deployment এবং Automation-এর মূল হাতিয়ার"
          delayFrames={fStart}
          align="center"
          titleSize={v ? 38 : 50}
        />

        {v ? (
          /* 2x2 + 1 Full-Width Featured Card Bento Grid on 9:16 Reels */
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 16,
            }}
          >
            {USE_CASES.slice(0, 4).map((uc) => renderCard(uc, false))}
            {renderCard(USE_CASES[4], true)}
          </div>
        ) : (
          /* 3 + 2 Bento Grid on 16:9 Landscape */
          <div style={{ display: "flex", flexDirection: "column", gap: 24, marginTop: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
              {USE_CASES.slice(0, 3).map((uc) => renderCard(uc, false))}
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 540px)",
                justifyContent: "center",
                gap: 24,
              }}
            >
              {USE_CASES.slice(3, 5).map((uc) => renderCard(uc, false))}
            </div>
          </div>
        )}

        {/* Bottom DevOps & Backend Spotlight Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            minHeight: v ? 68 : 74,
          }}
        >
          {frame >= fDevOps ? (
            <div
              style={{
                width: v ? "100%" : undefined,
                padding: v ? "14px 20px" : "16px 38px",
                borderRadius: v ? 18 : 999,
                background:
                  "linear-gradient(90deg, rgba(99, 102, 241, 0.22), rgba(6, 182, 212, 0.22))",
                border: `1.5px solid ${SSH_COLORS.accentBright}`,
                boxShadow: SSH_SHADOWS.glowAccent,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "center",
                gap: v ? 12 : 24,
                opacity: devOpsSpring,
                scale: `${interpolate(devOpsSpring, [0, 1], [0.9, 1])}`,
              }}
            >
              <span
                style={{
                  fontFamily: SSH_FONTS.english,
                  fontSize: v ? 20 : 22,
                  fontWeight: 700,
                  color: SSH_COLORS.text,
                }}
              >
                Backend Development
              </span>
              <span style={{ color: SSH_COLORS.accentBright, fontSize: 20, fontWeight: 800 }}>+</span>
              <span
                style={{
                  fontFamily: SSH_FONTS.english,
                  fontSize: v ? 20 : 22,
                  fontWeight: 700,
                  color: SSH_COLORS.accentBright,
                }}
              >
                DevOps Engineering
              </span>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 999,
                  backgroundColor: SSH_COLORS.successSoft,
                  border: `1px solid ${SSH_COLORS.successBorder}`,
                  fontFamily: SSH_FONTS.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: SSH_COLORS.successBright,
                }}
              >
                ESSENTIAL DAILY TOOL
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </SceneWrapper>
  );
};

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

const SECURITY_RULES = [
  {
    num: "01",
    title: "Protect Private Keys",
    subtitle: "নিজের Private Key কখনো অন্যের সঙ্গে Share করবে না",
    badge: "NEVER SHARE",
    code: "chmod 600 ~/.ssh/id_ed25519",
    color: SSH_COLORS.dangerBright,
    cueSec: 4.1,
  },
  {
    num: "02",
    title: "Use Strong Authentication",
    subtitle: "SSH Key Pair (Ed25519) ও Strong Authentication ব্যবহার করো",
    badge: "KEY-BASED AUTH",
    code: "PasswordAuthentication no",
    color: SSH_COLORS.accentBright,
    cueSec: 8.1,
  },
  {
    num: "03",
    title: "Configure Access Permissions",
    subtitle: "Server-এর User Role এবং Access Permission সঠিকভাবে Configure করো",
    badge: "LEAST PRIVILEGE",
    code: "PermitRootLogin no",
    color: SSH_COLORS.successBright,
    cueSec: 10.6,
  },
] as const;

export const Scene09Security: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fStart = cueFrame("scene09", 0.05);
  const shieldSpring = spring({
    frame: Math.max(0, frame - fStart - 8),
    fps,
    config: SSH_SPRING.smooth,
  });

  const radarRadius = 118 + ((frame * 1.4) % 92);
  const radarOpacity = interpolate((frame * 1.4) % 92, [0, 92], [0.55, 0]);
  const shieldPulse = 0.72 + 0.28 * Math.sin(frame * 0.08);

  return (
    <SceneWrapper
      sceneNumber={9}
      chapterTitle="SECURITY"
      primaryColor={SSH_COLORS.primary}
      accentColor={SSH_COLORS.warning}
      cameraZoomFrom={1.0}
      cameraZoomTo={1.028}
    >
      {hasSfx ? (
        <>
          {SECURITY_RULES.map((rule) => (
            <Audio
              key={rule.num}
              from={cueFrame("scene09", rule.cueSec)}
              src={staticFile(SSH_SFX.pop)}
              volume={0.26}
            />
          ))}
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
          badge="RESPONSIBLE ACCESS"
          title="SSH Security Best Practices"
          subtitle="ক্ষমতার সঙ্গে দায়িত্বও আসে — নিরাপদ SSH ব্যবহারের ৩টি নিয়ম"
          accentColor={SSH_COLORS.warningBright}
          delayFrames={fStart}
          align={v ? "center" : "left"}
          titleSize={v ? 40 : 50}
        />

        {/* Vertical Stack on 9:16 Reels, Side-by-Side on 16:9 */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: v ? "column" : "row",
            alignItems: v ? "stretch" : "center",
            justifyContent: "space-between",
            gap: v ? 18 : 54,
            marginTop: v ? 4 : 18,
          }}
        >
          {/* Animated Digital Shield protecting SSH connection */}
          <div
            style={{
              width: v ? "100%" : 560,
              height: v ? 290 : 600,
              borderRadius: 24,
              backgroundColor: SSH_COLORS.bgCard,
              border: `1.5px solid ${SSH_COLORS.warningBorder}`,
              boxShadow: SSH_SHADOWS.card,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              overflow: "hidden",
              opacity: shieldSpring,
              scale: `${interpolate(shieldSpring, [0, 1], [0.92, 1])}`,
            }}
          >
            <svg
              width={v ? 460 : 560}
              height={v ? 226 : 440}
              viewBox="0 0 560 440"
              fill="none"
              style={{ overflow: "visible" }}
            >
              <line
                x1="28"
                y1="220"
                x2="532"
                y2="220"
                stroke={SSH_COLORS.accent}
                strokeWidth="4"
                strokeDasharray="10 10"
                strokeDashoffset={-frame * 1.4}
                opacity="0.55"
              />
              <line
                x1="28"
                y1="220"
                x2="532"
                y2="220"
                stroke={SSH_COLORS.primary}
                strokeWidth="20"
                opacity="0.12"
              />
              <circle
                cx="280"
                cy="215"
                r={radarRadius}
                stroke={SSH_COLORS.accentBright}
                strokeWidth="2"
                opacity={radarOpacity}
              />
              <circle
                cx="280"
                cy="215"
                r="130"
                fill={SSH_COLORS.primary}
                opacity={0.14 * shieldPulse}
              />
              <path
                d="M 280 76 L 392 122 V 222 C 392 296 344 352 280 378 C 216 352 168 296 168 222 V 122 L 280 76 Z"
                fill="#0A1226"
                stroke={SSH_COLORS.accentBright}
                strokeWidth="4.5"
              />
              <path
                d="M 280 96 L 372 134 V 220 C 372 282 332 330 280 354 C 228 330 188 282 188 220 V 134 L 280 96 Z"
                fill={`${SSH_COLORS.primary}20`}
                stroke={SSH_COLORS.primaryBright}
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="M 254 202 V 184 C 254 170 265 159 280 159 C 295 159 306 170 306 184 V 202"
                stroke={SSH_COLORS.warningBright}
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <rect
                x="240"
                y="198"
                width="80"
                height="66"
                rx="14"
                fill="#0F172A"
                stroke={SSH_COLORS.warningBright}
                strokeWidth="3.5"
              />
              <path
                d="M 264 232 L 275 243 L 298 218"
                stroke={SSH_COLORS.successBright}
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div
              style={{
                padding: "6px 18px",
                borderRadius: 999,
                backgroundColor: SSH_COLORS.warningSoft,
                border: `1px solid ${SSH_COLORS.warningBorder}`,
                fontFamily: SSH_FONTS.mono,
                fontSize: 13.5,
                fontWeight: 700,
                color: SSH_COLORS.warningBright,
                letterSpacing: "0.12em",
                marginTop: v ? 2 : -6,
              }}
            >
              SSH HARDENING ACTIVE
            </div>
          </div>

          {/* 3 Sequential Security Checklist Cards */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: v ? 14 : 24,
            }}
          >
            {SECURITY_RULES.map((rule) => {
              const cf = cueFrame("scene09", rule.cueSec);
              const p = spring({
                frame: Math.max(0, frame - cf),
                fps,
                config: SSH_SPRING.snappy,
              });
              const active = frame >= cf;

              return (
                <div
                  key={rule.num}
                  style={{
                    padding: v ? "18px 20px" : "26px 32px",
                    borderRadius: 20,
                    backgroundColor: SSH_COLORS.bgCardElevated,
                    border: `1.8px solid ${active ? rule.color : SSH_COLORS.border}`,
                    boxShadow: active ? `0 0 28px ${rule.color}28` : "none",
                    display: "flex",
                    flexDirection: v ? "column" : "row",
                    alignItems: v ? "stretch" : "center",
                    justifyContent: "space-between",
                    gap: v ? 12 : 24,
                    opacity: active ? p : 0.14,
                    translate: `${active ? interpolate(p, [0, 1], [36, 0]) : 16}px 0px`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: v ? 16 : 22 }}>
                    <div
                      style={{
                        width: v ? 48 : 58,
                        height: v ? 48 : 58,
                        borderRadius: 14,
                        backgroundColor: `${rule.color}20`,
                        border: `1.5px solid ${rule.color}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: SSH_FONTS.mono,
                        fontSize: v ? 19 : 22,
                        fontWeight: 800,
                        color: rule.color,
                        flexShrink: 0,
                      }}
                    >
                      {rule.num}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                        <span
                          style={{
                            fontFamily: SSH_FONTS.english,
                            fontSize: v ? 24 : 28,
                            fontWeight: 700,
                            color: SSH_COLORS.text,
                          }}
                        >
                          {rule.title}
                        </span>
                        <span
                          style={{
                            padding: "3px 9px",
                            borderRadius: 999,
                            backgroundColor: `${rule.color}22`,
                            border: `1px solid ${rule.color}77`,
                            fontFamily: SSH_FONTS.mono,
                            fontSize: 11,
                            fontWeight: 700,
                            color: rule.color,
                            letterSpacing: "0.08em",
                          }}
                        >
                          {rule.badge}
                        </span>
                      </div>

                      <div
                        style={{
                          fontFamily: SSH_FONTS.bangla,
                          fontSize: v ? 18 : 20,
                          color: SSH_COLORS.textSecondary,
                          marginTop: 5,
                        }}
                      >
                        {rule.subtitle}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: v ? "8px 14px" : "10px 16px",
                      borderRadius: 10,
                      backgroundColor: "#060913",
                      border: `1px solid ${SSH_COLORS.border}`,
                      fontFamily: SSH_FONTS.mono,
                      fontSize: 14,
                      color: rule.color,
                      whiteSpace: "nowrap",
                      alignSelf: v ? "flex-start" : "center",
                    }}
                  >
                    {rule.code}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};

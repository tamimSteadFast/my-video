import React from "react";
import { Audio } from "@remotion/media";
import { Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { LockAnimation } from "../components/LockAnimation";
import { SceneWrapper } from "../components/SceneWrapper";
import { SectionTitle } from "../components/SectionTitle";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

const PLAIN_SAMPLE = "ssh_cmd: restart nginx; token=8492";
const CIPHER_POOL = "9f#A2!kL$x8Q@v7mZ#3pR!w0cE%4yN&6bK";

const morphToCipher = (progress: number, frame: number): string => {
  const chars = PLAIN_SAMPLE.split("");
  const scrambleCount = Math.floor(progress * chars.length);
  return chars
    .map((ch, i) => {
      if (i < scrambleCount) {
        const idx = (i * 7 + Math.floor(frame / 4)) % CIPHER_POOL.length;
        return CIPHER_POOL[idx];
      }
      return ch;
    })
    .join("");
};

const ALGO_PILLS = [
  { label: "Encryption", detail: "AES-256-GCM" },
  { label: "Cryptographic Algorithms", detail: "Ed25519 · RSA-4096 · SHA-256" },
  { label: "Secure Session", detail: "End-to-End Integrity" },
] as const;

export const Scene05Encryption: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fStart = cueFrame("scene05", 0.1);
  const fPower = cueFrame("scene05", 6.4);
  const fEncrypt = cueFrame("scene05", 9.6);
  const fInterceptFail = cueFrame("scene05", 13.0);
  const fPort22 = cueFrame("scene05", 17.8);

  const isEncryptedPhase = frame >= fPower;

  const scrambleProgress = interpolate(frame, [fEncrypt, fEncrypt + 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.8, 0.25, 1),
  });

  const displayPayload =
    frame >= fEncrypt ? morphToCipher(scrambleProgress, frame) : PLAIN_SAMPLE;

  const powerSpring = spring({
    frame: Math.max(0, frame - fPower),
    fps,
    config: SSH_SPRING.snappy,
  });

  const interceptSpring = spring({
    frame: Math.max(0, frame - fInterceptFail),
    fps,
    config: SSH_SPRING.snappy,
  });

  const portSpring = spring({
    frame: Math.max(0, frame - fPort22),
    fps,
    config: SSH_SPRING.slam,
  });

  const dangerGlow = interpolate(frame, [fStart, fStart + 90, fPower, fPower + 40], [0, 0.75, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      sceneNumber={5}
      chapterTitle="ENCRYPTION"
      alertIntensity={dangerGlow}
      cameraZoomFrom={1.0}
      cameraZoomTo={1.03}
    >
      {hasSfx ? (
        <>
          <Audio from={fPower} src={staticFile(SSH_SFX.whoosh)} volume={0.26} />
          <Audio from={fEncrypt} src={staticFile(SSH_SFX.pop)} volume={0.24} />
          <Audio from={fPort22} src={staticFile(SSH_SFX.chime)} volume={0.34} />
        </>
      ) : null}

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: v ? 6 : 30,
          paddingBottom: v ? 8 : 46,
          gap: v ? 16 : 0,
        }}
      >
        {/* Top Row: Title + Port 22 Hero Badge */}
        <div
          style={{
            display: "flex",
            flexDirection: v ? "column" : "row",
            justifyContent: "space-between",
            alignItems: v ? "stretch" : "flex-start",
            gap: v ? 14 : 0,
          }}
        >
          <SectionTitle
            badge={isEncryptedPhase ? "CRYPTOGRAPHIC TUNNEL" : "OPEN NETWORK RISK"}
            title={isEncryptedPhase ? "Data is encrypted in transit." : "Unsecured Public Internet"}
            subtitle={
              isEncryptedPhase
                ? "মাঝপথে Data Intercept করলেও কেউ তার অর্থ বুঝতে পারে না"
                : "উন্মুক্ত Network দিয়ে Plain Text পাঠালে যে কেউ ধরে ফেলতে পারে"
            }
            accentColor={isEncryptedPhase ? SSH_COLORS.accentBright : SSH_COLORS.dangerBright}
            delayFrames={fStart}
            titleSize={v ? 40 : 50}
          />

          {/* Port 22 Spotlight Card */}
          {frame >= fPort22 ? (
            <div
              style={{
                padding: v ? "14px 24px" : "18px 34px",
                borderRadius: 18,
                background:
                  "linear-gradient(135deg, rgba(99, 102, 241, 0.24), rgba(6, 182, 212, 0.22))",
                border: `2px solid ${SSH_COLORS.accentBright}`,
                boxShadow: SSH_SHADOWS.glowAccent,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
                scale: `${interpolate(portSpring, [0, 1], [0.78, 1])}`,
                opacity: portSpring,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: SSH_COLORS.accentBright,
                    letterSpacing: "0.14em",
                  }}
                >
                  SSH DEFAULT PORT
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 15,
                    color: SSH_COLORS.textSecondary,
                    marginTop: 2,
                  }}
                >
                  TCP PROTOCOL
                </div>
              </div>
              <div
                style={{
                  fontFamily: SSH_FONTS.mono,
                  fontSize: v ? 52 : 64,
                  fontWeight: 800,
                  color: SSH_COLORS.text,
                  lineHeight: 1,
                  textShadow: `0 0 28px ${SSH_COLORS.accentGlow}`,
                }}
              >
                22
              </div>
            </div>
          ) : null}
        </div>

        {/* Center Live Transformation Stage */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: v ? 18 : 30,
          }}
        >
          {/* Main Data Packet Transformation Bar */}
          <div
            style={{
              width: "100%",
              padding: v ? "22px 22px" : "34px 40px",
              borderRadius: 24,
              backgroundColor: SSH_COLORS.bgCardElevated,
              border: `2px solid ${
                isEncryptedPhase ? SSH_COLORS.accentBorder : SSH_COLORS.dangerBorder
              }`,
              boxShadow: isEncryptedPhase ? SSH_SHADOWS.glowAccent : SSH_SHADOWS.glowDanger,
              display: "flex",
              flexDirection: v ? "column" : "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: v ? 16 : 32,
            }}
          >
            {/* Header + Lock row on vertical */}
            <div
              style={{
                width: v ? "100%" : undefined,
                minWidth: v ? undefined : 230,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: isEncryptedPhase ? SSH_COLORS.accentBright : SSH_COLORS.dangerBright,
                    letterSpacing: "0.12em",
                  }}
                >
                  {scrambleProgress > 0.85
                    ? "CIPHERTEXT STREAM"
                    : isEncryptedPhase
                      ? "ENCRYPTING PAYLOAD..."
                      : "PLAIN TEXT DATA"}
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.english,
                    fontSize: v ? 21 : 22,
                    fontWeight: 700,
                    color: SSH_COLORS.text,
                    marginTop: 4,
                  }}
                >
                  {isEncryptedPhase ? "SSH Tunnel Active" : "Exposed on Network"}
                </div>
              </div>

              {v ? (
                <div>
                  {isEncryptedPhase ? (
                    <LockAnimation
                      size={66}
                      lockFrame={fEncrypt + 20}
                      locked={frame >= fEncrypt + 20}
                      color={
                        scrambleProgress > 0.85 ? SSH_COLORS.successBright : SSH_COLORS.accentBright
                      }
                    />
                  ) : (
                    <svg width="62" height="62" viewBox="0 0 80 80" fill="none">
                      <circle
                        cx="40"
                        cy="40"
                        r="34"
                        fill={SSH_COLORS.dangerSoft}
                        stroke={SSH_COLORS.danger}
                        strokeWidth="2.5"
                      />
                      <path
                        d="M 40 24 V 44"
                        stroke={SSH_COLORS.dangerBright}
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <circle cx="40" cy="55" r="3.5" fill={SSH_COLORS.dangerBright} />
                    </svg>
                  )}
                </div>
              ) : null}
            </div>

            {/* Live Morphing Code Payload */}
            <div
              style={{
                width: v ? "100%" : undefined,
                flex: v ? undefined : 1,
                padding: v ? "18px 16px" : "22px 28px",
                borderRadius: 16,
                backgroundColor: "#060913",
                border: `1.5px solid ${
                  scrambleProgress > 0.5 ? SSH_COLORS.successBorder : SSH_COLORS.borderBright
                }`,
                fontFamily: SSH_FONTS.mono,
                fontSize: v ? 21 : 28,
                fontWeight: 600,
                letterSpacing: "0.04em",
                color:
                  scrambleProgress > 0.5
                    ? SSH_COLORS.accentBright
                    : isEncryptedPhase
                      ? SSH_COLORS.warningBright
                      : SSH_COLORS.dangerBright,
                textAlign: "center",
                overflowWrap: "anywhere",
              }}
            >
              {displayPayload}
            </div>

            {/* Status Lock / Warning Icon (Landscape) */}
            {!v ? (
              <div style={{ width: 92, display: "flex", justifyContent: "center" }}>
                {isEncryptedPhase ? (
                  <LockAnimation
                    size={84}
                    lockFrame={fEncrypt + 20}
                    locked={frame >= fEncrypt + 20}
                    color={
                      scrambleProgress > 0.85 ? SSH_COLORS.successBright : SSH_COLORS.accentBright
                    }
                  />
                ) : (
                  <svg width="78" height="78" viewBox="0 0 80 80" fill="none">
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      fill={SSH_COLORS.dangerSoft}
                      stroke={SSH_COLORS.danger}
                      strokeWidth="2.5"
                    />
                    <path
                      d="M 40 24 V 44"
                      stroke={SSH_COLORS.dangerBright}
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <circle cx="40" cy="55" r="3.5" fill={SSH_COLORS.dangerBright} />
                  </svg>
                )}
              </div>
            ) : null}
          </div>

          {/* Interceptor + Cryptographic Pillars */}
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: v ? "column" : "row",
              alignItems: "stretch",
              justifyContent: "space-between",
              gap: v ? 16 : 24,
            }}
          >
            {/* Interceptor Card */}
            <div
              style={{
                width: v ? "100%" : 620,
                padding: v ? "18px 22px" : "22px 28px",
                borderRadius: 20,
                backgroundColor: SSH_COLORS.bgCard,
                border: `1.5px solid ${
                  frame >= fInterceptFail ? SSH_COLORS.successBorder : SSH_COLORS.dangerBorder
                }`,
                display: "flex",
                alignItems: "center",
                gap: 18,
                opacity: frame >= fStart + 70 ? 1 : 0,
                scale:
                  frame >= fInterceptFail
                    ? `${interpolate(interceptSpring, [0, 1], [0.95, 1])}`
                    : "1",
              }}
            >
              <svg width="58" height="58" viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0 }}>
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill={frame >= fInterceptFail ? SSH_COLORS.successSoft : SSH_COLORS.dangerSoft}
                  stroke={frame >= fInterceptFail ? SSH_COLORS.successBright : SSH_COLORS.danger}
                  strokeWidth="2"
                />
                <path
                  d="M 14 32 C 20 22, 44 22, 50 32 C 44 42, 20 42, 14 32 Z"
                  stroke={frame >= fInterceptFail ? SSH_COLORS.successBright : SSH_COLORS.dangerBright}
                  strokeWidth="2.6"
                  fill="none"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="6"
                  fill={frame >= fInterceptFail ? SSH_COLORS.successBright : SSH_COLORS.dangerBright}
                />
                {frame >= fInterceptFail ? (
                  <line
                    x1="18"
                    y1="46"
                    x2="46"
                    y2="18"
                    stroke={SSH_COLORS.successBright}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                ) : null}
              </svg>

              <div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 13.5,
                    fontWeight: 700,
                    color:
                      frame >= fInterceptFail ? SSH_COLORS.successBright : SSH_COLORS.dangerBright,
                    letterSpacing: "0.1em",
                  }}
                >
                  {frame >= fInterceptFail
                    ? "INTERCEPTED · UNREADABLE"
                    : "ATTACKER / INTERCEPTOR"}
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 18 : 20,
                    color: SSH_COLORS.text,
                    marginTop: 5,
                  }}
                >
                  {frame >= fInterceptFail
                    ? "0x9f#A2!kL$x8... [ACCESS DENIED]"
                    : "Reads: token=8492 (EXPOSED!)"}
                </div>
              </div>
            </div>

            {/* Cryptographic Pillars */}
            <div
              style={{
                flex: 1,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: v ? 12 : 16,
                opacity: powerSpring,
                translate: `0px ${interpolate(powerSpring, [0, 1], [20, 0])}px`,
              }}
            >
              {ALGO_PILLS.map((pill) => (
                <div
                  key={pill.label}
                  style={{
                    padding: v ? "16px 14px" : "20px 20px",
                    borderRadius: 16,
                    backgroundColor: SSH_COLORS.bgCardElevated,
                    border: `1px solid ${SSH_COLORS.primaryBorder}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: SSH_FONTS.english,
                      fontSize: v ? 16 : 17,
                      fontWeight: 700,
                      color: SSH_COLORS.text,
                      lineHeight: 1.2,
                    }}
                  >
                    {pill.label}
                  </div>
                  <div
                    style={{
                      fontFamily: SSH_FONTS.mono,
                      fontSize: v ? 12.5 : 13.5,
                      color: SSH_COLORS.accentBright,
                      marginTop: 6,
                      lineHeight: 1.35,
                    }}
                  >
                    {pill.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Accent Tagline */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <div
            style={{
              padding: v ? "8px 18px" : "10px 28px",
              borderRadius: 999,
              backgroundColor: SSH_COLORS.primarySoft,
              border: `1px solid ${SSH_COLORS.primaryBorder}`,
              fontFamily: SSH_FONTS.mono,
              fontSize: v ? 13 : 16,
              fontWeight: 600,
              color: SSH_COLORS.text,
              letterSpacing: "0.06em",
              textAlign: "center",
            }}
          >
            PORT 22 · ENCRYPTION · CRYPTOGRAPHIC ALGORITHMS · SECURE SESSION
          </div>
        </div>
      </div>
    </SceneWrapper>
  );
};

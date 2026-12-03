import React from "react";
import { Audio } from "@remotion/media";
import { Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NetworkConnection } from "../components/NetworkConnection";
import { SceneWrapper } from "../components/SceneWrapper";
import { LaptopSVG, ServerRackSVG } from "../components/ServerIllustration";
import { TextReveal } from "../components/TextReveal";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

const TELEMETRY_CHIPS = [
  { label: "ACCESS", value: "REMOTE SHELL", color: SSH_COLORS.accentBright },
  { label: "LOCATION", value: "FROM HOME", color: SSH_COLORS.primaryBright },
  { label: "STATUS", value: "FULL CONTROL", color: SSH_COLORS.successBright },
  { label: "DISTANCE", value: "0 BARRIERS", color: SSH_COLORS.accentBright },
] as const;

export const Scene02RemoteControl: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fNo = cueFrame("scene02", 0.05);
  const fConnect = cueFrame("scene02", 3.1);
  const fControl = cueFrame("scene02", 8.6);
  const fHow = cueFrame("scene02", 15.0);

  const noSlam = spring({
    frame: Math.max(0, frame - fNo),
    fps,
    config: SSH_SPRING.slam,
  });

  const stageEnter = spring({
    frame: Math.max(0, frame - fConnect),
    fps,
    config: SSH_SPRING.smooth,
  });

  const beamProgress = interpolate(frame, [fConnect + 20, fConnect + 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const howSpring = spring({
    frame: Math.max(0, frame - fHow),
    fps,
    config: SSH_SPRING.slam,
  });

  const dimForHow = interpolate(frame, [fHow - 8, fHow + 18], [1, 0.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneWrapper
      sceneNumber={2}
      chapterTitle="REMOTE ACCESS"
      cameraZoomFrom={1.0}
      cameraZoomTo={1.03}
    >
      {hasSfx ? (
        <>
          <Audio from={fNo} src={staticFile(SSH_SFX.pop)} volume={0.3} />
          <Audio from={fConnect + 18} src={staticFile(SSH_SFX.whoosh)} volume={0.24} />
          <Audio from={fHow - 12} src={staticFile(SSH_SFX.riser)} volume={0.24} />
        </>
      ) : null}

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: v ? 6 : 36,
          paddingBottom: v ? 8 : 56,
          gap: v ? 14 : 0,
          opacity: dimForHow,
        }}
      >
        {/* Top Emphatic "না! No Travel Needed" Header */}
        <div
          style={{
            display: "flex",
            flexDirection: v ? "column" : "row",
            alignItems: v ? "flex-start" : "center",
            justifyContent: "space-between",
            gap: v ? 12 : 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: v ? 16 : 22 }}>
            <div
              style={{
                padding: v ? "8px 20px" : "10px 28px",
                borderRadius: 16,
                backgroundColor: SSH_COLORS.accentSoft,
                border: `2px solid ${SSH_COLORS.accent}`,
                boxShadow: SSH_SHADOWS.glowAccent,
                fontFamily: SSH_FONTS.bangla,
                fontSize: v ? 38 : 48,
                fontWeight: 700,
                color: SSH_COLORS.accentBright,
                scale: `${interpolate(noSlam, [0, 1], [1.4, 1])}`,
                opacity: noSlam,
                flexShrink: 0,
              }}
            >
              না!
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <TextReveal delayFrames={fNo + 10}>
                <div
                  style={{
                    fontFamily: SSH_FONTS.english,
                    fontSize: v ? 32 : 42,
                    fontWeight: 700,
                    color: SSH_COLORS.text,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.15,
                  }}
                >
                  No Need to Travel to the Data Center
                </div>
              </TextReveal>
              <TextReveal delayFrames={fNo + 22}>
                <div
                  style={{
                    fontFamily: SSH_FONTS.bangla,
                    fontSize: v ? 20 : 24,
                    color: SSH_COLORS.textSecondary,
                    marginTop: 2,
                  }}
                >
                  নিজের ঘরে বসেই দূরের Server-এর সম্পূর্ণ নিয়ন্ত্রণ
                </div>
              </TextReveal>
            </div>
          </div>

          {/* Cancelled travel pill */}
          <div
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              border: `1px solid ${SSH_COLORS.borderBright}`,
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              opacity: noSlam,
            }}
          >
            <span
              style={{
                fontFamily: SSH_FONTS.mono,
                fontSize: 14,
                color: SSH_COLORS.textDim,
                textDecoration: "line-through",
              }}
            >
              PHYSICAL ACCESS
            </span>
            <span style={{ color: SSH_COLORS.accentBright, fontWeight: 700 }}>→</span>
            <span
              style={{
                fontFamily: SSH_FONTS.mono,
                fontSize: 14,
                fontWeight: 700,
                color: SSH_COLORS.accentBright,
              }}
            >
              REMOTE ACCESS
            </span>
          </div>
        </div>

        {/* Center: Laptop -> Glowing Beam -> Remote Server */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: v ? "column" : "row",
            alignItems: "center",
            justifyContent: v ? "center" : "space-between",
            padding: v ? "4px 0" : "10px 24px",
            gap: v ? 10 : 0,
            opacity: stageEnter,
            translate: `0px ${interpolate(stageEnter, [0, 1], [28, 0])}px`,
          }}
        >
          <div
            style={{
              padding: v ? "18px 28px" : "30px 36px",
              borderRadius: 22,
              backgroundColor: SSH_COLORS.bgCard,
              border: `1.5px solid ${SSH_COLORS.primaryBorder}`,
              boxShadow: SSH_SHADOWS.glowPrimary,
            }}
          >
            <LaptopSVG
              width={v ? 226 : 300}
              height={v ? 160 : 210}
              screenAccent={SSH_COLORS.accentBright}
              screenLabel="connecting..."
              label="Your Laptop"
              sublabel="Home Workspace"
            />
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <NetworkConnection
              orientation={v ? "vertical" : "horizontal"}
              width={v ? 320 : 640}
              height={v ? 168 : 140}
              drawProgress={beamProgress}
              encrypted={true}
              color={SSH_COLORS.accentBright}
              secondaryColor={SSH_COLORS.primary}
              packetCount={6}
              bidirectional={frame >= fControl}
              tunnelLabel={frame >= fControl ? "REMOTE CONTROL ACTIVE" : "INVISIBLE CONNECTION"}
            />
          </div>

          <div
            style={{
              padding: v ? "18px 32px" : "30px 36px",
              borderRadius: 22,
              backgroundColor: SSH_COLORS.bgCard,
              border: `1.5px solid ${
                beamProgress > 0.85 ? SSH_COLORS.successBorder : SSH_COLORS.accentBorder
              }`,
              boxShadow: beamProgress > 0.85 ? SSH_SHADOWS.glowSuccess : SSH_SHADOWS.glowAccent,
            }}
          >
            <ServerRackSVG
              width={v ? 166 : 220}
              height={v ? 182 : 240}
              status={beamProgress > 0.85 ? "healthy" : "connecting"}
              label="Remote Server"
              ip="192.168.1.100"
            />
          </div>
        </div>

        {/* Bottom Telemetry Control Strip (2x2 grid on 9:16 Reels, 4-col on 16:9) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: v ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
            gap: v ? 14 : 20,
            minHeight: v ? 168 : 102,
          }}
        >
          {TELEMETRY_CHIPS.map((chip, idx) => {
            const chipFrame = fControl + idx * 14;
            const p = spring({
              frame: Math.max(0, frame - chipFrame),
              fps,
              config: SSH_SPRING.snappy,
            });
            if (frame < chipFrame) return <div key={chip.label} />;
            return (
              <div
                key={chip.label}
                style={{
                  padding: v ? "14px 18px" : "18px 22px",
                  borderRadius: 16,
                  backgroundColor: SSH_COLORS.bgCardElevated,
                  border: `1px solid ${chip.color}55`,
                  opacity: p,
                  translate: `0px ${interpolate(p, [0, 1], [22, 0])}px`,
                }}
              >
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: 12.5,
                    color: SSH_COLORS.textSecondary,
                    letterSpacing: "0.1em",
                  }}
                >
                  {chip.label}
                </div>
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 20 : 22,
                    fontWeight: 700,
                    color: chip.color,
                    marginTop: 5,
                  }}
                >
                  {chip.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Suspenseful "কিন্তু কীভাবে?" Overlay centered cleanly inside safe zone */}
      {frame >= fHow ? (
        <div
          style={{
            position: "absolute",
            top: layout.padTop,
            bottom: layout.padBottom,
            left: layout.padLeft,
            right: layout.padRight,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontFamily: SSH_FONTS.mono,
              fontSize: 17,
              fontWeight: 600,
              color: SSH_COLORS.accentBright,
              letterSpacing: "0.22em",
              opacity: howSpring,
            }}
          >
            BUT HOW DOES IT WORK?
          </div>
          <div
            style={{
              fontFamily: SSH_FONTS.bangla,
              fontSize: v ? 86 : 108,
              fontWeight: 700,
              color: SSH_COLORS.text,
              textShadow: `0 0 60px ${SSH_COLORS.primaryGlow}`,
              scale: `${interpolate(howSpring, [0, 1], [0.76, 1])}`,
              opacity: howSpring,
              textAlign: "center",
            }}
          >
            কিন্তু কীভাবে?
          </div>
        </div>
      ) : null}
    </SceneWrapper>
  );
};

import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { getSshLayout, SSH_COLORS, SSH_FONTS } from "../theme";
import { AnimatedBackground } from "./AnimatedBackground";

interface SceneWrapperProps {
  children: React.ReactNode;
  sceneNumber: number;
  chapterTitle: string;
  /** Subtle camera zoom drift from start to end of scene */
  cameraZoomFrom?: number;
  cameraZoomTo?: number;
  /** Subtle horizontal pan in px across scene */
  cameraPanX?: number;
  primaryColor?: string;
  accentColor?: string;
  alertIntensity?: number;
  gridOpacity?: number;
  hideChapterPill?: boolean;
}

export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  children,
  sceneNumber,
  chapterTitle,
  cameraZoomFrom = 1.0,
  cameraZoomTo = 1.028,
  cameraPanX = 0,
  primaryColor,
  accentColor,
  alertIntensity = 0,
  gridOpacity = 0.08,
  hideChapterPill = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cap vertical zoom slightly so nothing ever drifts near Facebook Reels UI edges
  const effectiveZoomTo = layout.isVertical
    ? Math.min(cameraZoomTo, 1.015)
    : cameraZoomTo;
  const scale = interpolate(progress, [0, 1], [cameraZoomFrom, effectiveZoomTo]);
  const panX = layout.isVertical ? 0 : interpolate(progress, [0, 1], [0, cameraPanX]);

  const pillOpacity = interpolate(frame, [10, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SSH_COLORS.bg, overflow: "hidden" }}>
      <AnimatedBackground
        primaryColor={primaryColor}
        accentColor={accentColor}
        alertIntensity={alertIntensity}
        gridOpacity={gridOpacity}
      />

      {/* Camera stage container */}
      <AbsoluteFill
        style={{
          scale: `${scale}`,
          translate: `${panX}px 0px`,
          transformOrigin: "50% 45%",
          paddingLeft: layout.padLeft,
          paddingRight: layout.padRight,
          paddingTop: layout.padTop,
          paddingBottom: layout.padBottom,
          boxSizing: "border-box",
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Minimalist chapter indicator pill (positioned safely below mobile status bar on 9:16) */}
      {!hideChapterPill ? (
        <div
          style={{
            position: "absolute",
            top: layout.isVertical ? 152 : 34,
            left: layout.isVertical ? layout.padLeft : 52,
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: pillOpacity,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              backgroundColor: SSH_COLORS.primarySoft,
              border: `1px solid ${SSH_COLORS.primaryBorder}`,
              fontFamily: SSH_FONTS.mono,
              fontSize: 13,
              fontWeight: 600,
              color: SSH_COLORS.primaryBright,
              letterSpacing: "0.08em",
            }}
          >
            {String(sceneNumber).padStart(2, "0")} / 10
          </div>
          <span
            style={{
              fontFamily: SSH_FONTS.mono,
              fontSize: 13,
              fontWeight: 500,
              color: SSH_COLORS.textSecondary,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {chapterTitle}
          </span>
        </div>
      ) : null}

      {/* Top-right subtle brand watermark (clears FB Reels right rail on 9:16) */}
      <div
        style={{
          position: "absolute",
          top: layout.isVertical ? 156 : 38,
          right: layout.isVertical ? layout.padRight : 52,
          display: "flex",
          alignItems: "center",
          gap: 8,
          opacity: 0.65 * pillOpacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: SSH_COLORS.accent,
            boxShadow: `0 0 12px ${SSH_COLORS.accent}`,
          }}
        />
        <span
          style={{
            fontFamily: SSH_FONTS.mono,
            fontSize: 13,
            fontWeight: 600,
            color: SSH_COLORS.textSecondary,
            letterSpacing: "0.12em",
          }}
        >
          SSH · SECURE SHELL
        </span>
      </div>
    </AbsoluteFill>
  );
};

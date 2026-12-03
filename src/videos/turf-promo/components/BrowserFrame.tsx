import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TURF_FONTS, TURF_THEME } from "../theme";

export interface CursorCue {
  /** Frame when cursor starts moving toward target */
  startFrame: number;
  /** Frame when click happens */
  clickFrame: number;
  /** Target X in % (0-100) of the viewport */
  xPct: number;
  /** Target Y in % (0-100) of the viewport */
  yPct: number;
  /** Optional starting X in % */
  fromXPct?: number;
  /** Optional starting Y in % */
  fromYPct?: number;
}

interface BrowserFrameProps {
  src: string;
  url?: string;
  /** Width of the browser card in px (fits 1080px Reels canvas) */
  width?: number;
  /** Height of the browser viewport in px */
  height?: number;
  /** Camera zoom inside the 16:10 screenshot */
  zoom?: number;
  /** Pan X in px (positive shifts image right, negative shifts left) */
  panX?: number;
  /** Pan Y in px */
  panY?: number;
  /** CSS transform-origin for controlled zooms */
  transformOrigin?: string;
  /** Subtle 3D tilt in degrees */
  tiltDeg?: number;
  /** Entrance delay in frames */
  enterDelay?: number;
  /** Optional animated cursor + click ripple */
  cursor?: CursorCue;
  /** Optional children overlaid inside the viewport */
  children?: React.ReactNode;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  src,
  url = "turf.dhaka.bd",
  width = 980,
  height = 612,
  zoom = 1,
  panX = 0,
  panY = 0,
  transformOrigin = "center center",
  tiltDeg = 0,
  enterDelay = 0,
  cursor,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - enterDelay),
    fps,
    config: { damping: 20, stiffness: 110, mass: 0.9 },
  });

  const translateY = interpolate(enter, [0, 1], [60, 0]);
  const opacity = interpolate(enter, [0, 0.4, 1], [0, 1, 1]);
  const scale = interpolate(enter, [0, 1], [0.95, 1]);

  let cursorEl: React.ReactNode = null;
  if (cursor && frame >= cursor.startFrame) {
    const moveProgress = spring({
      frame: frame - cursor.startFrame,
      fps,
      config: { damping: 18, stiffness: 120 },
    });
    const cx = interpolate(
      moveProgress,
      [0, 1],
      [cursor.fromXPct ?? 20, cursor.xPct],
    );
    const cy = interpolate(
      moveProgress,
      [0, 1],
      [cursor.fromYPct ?? 80, cursor.yPct],
    );

    const clickAge = frame - cursor.clickFrame;
    const isClicking = clickAge >= 0 && clickAge < 36;
    const clickScale = isClicking
      ? interpolate(clickAge, [0, 6, 16], [1, 0.82, 1], {
          extrapolateRight: "clamp",
        })
      : 1;
    const rippleScale = isClicking
      ? interpolate(clickAge, [0, 32], [0.2, 2.2], {
          extrapolateRight: "clamp",
        })
      : 0;
    const rippleOpacity = isClicking
      ? interpolate(clickAge, [0, 32], [0.85, 0], {
          extrapolateRight: "clamp",
        })
      : 0;

    cursorEl = (
      <div
        style={{
          position: "absolute",
          left: `${cx}%`,
          top: `${cy}%`,
          pointerEvents: "none",
          zIndex: 30,
          transform: `translate(-4px, -4px) scale(${clickScale})`,
        }}
      >
        {isClicking && (
          <div
            style={{
              position: "absolute",
              left: -18,
              top: -18,
              width: 44,
              height: 44,
              borderRadius: "50%",
              border: `2.5px solid ${TURF_THEME.brandBright}`,
              backgroundColor: `${TURF_THEME.brand}33`,
              transform: `scale(${rippleScale})`,
              opacity: rippleOpacity,
            }}
          />
        )}
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 2L19 12.5L12 14L9 21L4 2Z"
            fill={TURF_THEME.ink}
            stroke={TURF_THEME.bgDeep}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      style={{
        width,
        opacity,
        transform: `perspective(1400px) rotateX(${tiltDeg}deg) translateY(${translateY}px) scale(${scale})`,
        borderRadius: 14,
        border: `1.5px solid ${TURF_THEME.line}`,
        backgroundColor: TURF_THEME.surface,
        boxShadow:
          "0 36px 80px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(237, 234, 226, 0.05)",
        overflow: "hidden",
      }}
    >
      {/* Editorial browser chrome */}
      <div
        style={{
          height: 44,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${TURF_THEME.line}`,
          backgroundColor: TURF_THEME.bgDeep,
        }}
      >
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#3a453f",
            }}
          />
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#3a453f",
            }}
          />
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: TURF_THEME.brand,
            }}
          />
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 13,
            color: TURF_THEME.muted,
            backgroundColor: TURF_THEME.surface,
            border: `1px solid ${TURF_THEME.line}`,
            borderRadius: 5,
            padding: "4px 14px",
            letterSpacing: "0.02em",
          }}
        >
          {url}
        </div>
        <div
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 11,
            color: TURF_THEME.brandBright,
            letterSpacing: "0.08em",
          }}
        >
          LIVE
        </div>
      </div>

      {/* Viewport */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height,
          overflow: "hidden",
          backgroundColor: TURF_THEME.bg,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "center center",
            transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
            transformOrigin,
          }}
        />
        {children}
        {cursorEl}
      </div>
    </div>
  );
};

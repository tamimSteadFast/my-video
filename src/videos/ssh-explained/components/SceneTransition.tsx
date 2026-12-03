import React from "react";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { getSshLayout, SSH_COLORS, SSH_FONTS } from "../theme";
import { SSH_FPS, SshSceneMeta } from "../timing";

/**
 * Custom smooth mask-wipe + subtle scale presentation for TransitionSeries.
 */
const MaskWipePresentation: React.FC<
  TransitionPresentationComponentProps<{ direction: "left" | "up" }>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const isEntering = presentationDirection === "entering";

  if (!isEntering) {
    const exitScale = interpolate(presentationProgress, [0, 1], [1, 0.96]);
    const exitOpacity = interpolate(presentationProgress, [0, 0.85, 1], [1, 0.35, 0]);
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: `${exitScale}`,
          opacity: exitOpacity,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </div>
    );
  }

  const pct = (1 - presentationProgress) * 100;
  const clipPath =
    passedProps.direction === "up"
      ? `inset(${pct}% 0% 0% 0%)`
      : `inset(0% 0% 0% ${pct}%)`;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        clipPath,
        scale: `${interpolate(presentationProgress, [0, 1], [1.03, 1])}`,
        transformOrigin: "50% 50%",
      }}
    >
      {children}
    </div>
  );
};

export const maskWipe = (
  direction: "left" | "up" = "left",
): TransitionPresentation<{ direction: "left" | "up" }> => ({
  component: MaskWipePresentation,
  props: { direction },
});

/**
 * Phrase-accurate Bangla subtitle pill locked to each scene's local frame.
 * On 9:16 Facebook Reels, automatically lifts cleanly above Facebook's bottom
 * caption/audio overlay (bottom: 365px) and clears the right-side action rail.
 */
export const SubtitleOverlay: React.FC<{ scene: SshSceneMeta }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const audioSec = frame / SSH_FPS - scene.audioOffsetSec;

  const activePhrase = scene.phrases.find(
    (p) => audioSec >= p.startSec - 0.08 && audioSec <= p.endSec,
  );

  if (!activePhrase) return null;

  const fadeIn = interpolate(
    audioSec,
    [activePhrase.startSec - 0.08, activePhrase.startSec + 0.14],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const fadeOut = interpolate(
    audioSec,
    [activePhrase.endSec - 0.14, activePhrase.endSec],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: layout.isVertical ? layout.padLeft : 110,
        right: layout.isVertical ? layout.padRight : 110,
        bottom: layout.isVertical ? 365 : 30,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 30,
        opacity: Math.min(fadeIn, fadeOut),
      }}
    >
      <div
        style={{
          maxWidth: layout.isVertical ? layout.safeWidth : 1480,
          padding: layout.isVertical ? "12px 22px" : "12px 28px",
          borderRadius: 14,
          backgroundColor: "rgba(6, 9, 19, 0.90)",
          border: `1px solid ${SSH_COLORS.borderBright}`,
          fontFamily: SSH_FONTS.bangla,
          fontSize: layout.isVertical ? 26 : 26,
          fontWeight: 600,
          color: SSH_COLORS.text,
          textAlign: "center",
          lineHeight: 1.4,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.58)",
        }}
      >
        {activePhrase.text}
      </div>
    </div>
  );
};

/** Subtle timeline progress bar (top-safe on 9:16 Reels, bottom on 16:9 Landscape) */
export const ProgressFooter: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const progress = interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (layout.isVertical) {
    return (
      <div
        style={{
          position: "absolute",
          left: layout.padLeft,
          right: layout.padRight,
          top: 132,
          height: 4,
          borderRadius: 999,
          backgroundColor: "rgba(148, 163, 184, 0.18)",
          overflow: "hidden",
          zIndex: 40,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: `linear-gradient(90deg, ${SSH_COLORS.primary}, ${SSH_COLORS.accent})`,
            boxShadow: `0 0 10px ${SSH_COLORS.accent}`,
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 4,
        backgroundColor: "rgba(148, 163, 184, 0.14)",
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${progress}%`,
          background: `linear-gradient(90deg, ${SSH_COLORS.primary}, ${SSH_COLORS.accent})`,
          boxShadow: `0 0 12px ${SSH_COLORS.accent}`,
        }}
      />
    </div>
  );
};

/**
 * Optional Facebook Reels (9:16) UI safe-zone preview overlay.
 * Toggle via `showSafeZoneGuides: true` in Remotion Studio to confirm zero overlap.
 */
export const ReelsSafeZoneOverlay: React.FC = () => {
  const { width, height } = useVideoConfig();
  if (height <= width) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 100,
        fontFamily: SSH_FONTS.mono,
        fontSize: 13,
        fontWeight: 700,
      }}
    >
      {/* Top unsafe area (0..210px) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 126,
          backgroundColor: "rgba(244, 63, 94, 0.18)",
          borderBottom: "1.5px dashed rgba(244, 63, 94, 0.75)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          paddingBottom: 8,
          color: "#FDA4AF",
        }}
      >
        FB REELS TOP UI ZONE (STATUS BAR · CAMERA)
      </div>

      {/* Right interaction rail (right 120px) */}
      <div
        style={{
          position: "absolute",
          top: 640,
          right: 0,
          width: 118,
          bottom: 350,
          backgroundColor: "rgba(244, 63, 94, 0.18)",
          borderLeft: "1.5px dashed rgba(244, 63, 94, 0.75)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-evenly",
          color: "#FDA4AF",
        }}
      >
        <span>♥ LIKE</span>
        <span>💬 CMT</span>
        <span>↗ SHR</span>
        <span>⋯ MORE</span>
      </div>

      {/* Bottom caption/nav unsafe zone (bottom 350px) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 350,
          backgroundColor: "rgba(244, 63, 94, 0.18)",
          borderTop: "1.5px dashed rgba(244, 63, 94, 0.75)",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          paddingTop: 12,
          color: "#FDA4AF",
        }}
      >
        FB REELS BOTTOM UI ZONE (PROFILE · CAPTION · AUDIO · NAV)
      </div>

      {/* Safe Stage Green Frame Outline */}
      <div
        style={{
          position: "absolute",
          top: 205,
          left: 52,
          right: 122,
          bottom: 356,
          border: "1.5px solid rgba(52, 211, 153, 0.55)",
          borderRadius: 12,
        }}
      />
    </div>
  );
};

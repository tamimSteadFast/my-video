import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TURF_FONTS, TURF_THEME } from "../theme";
import type { TurfPhrase } from "../timing";

interface KineticBanglaTextProps {
  phrases: TurfPhrase[];
  audioOffsetFrames: number;
  /** Bottom offset inside 1080x1920 Reels safe zone */
  bottom?: number;
}

/**
 * Crisp Anek Bangla subtitle overlay with letter-spacing: 0 and generous line-height
 * so Bangla conjuncts never break. Positioned cleanly in the 9:16 Reels safe zone.
 */
export const KineticBanglaText: React.FC<KineticBanglaTextProps> = ({
  phrases,
  audioOffsetFrames,
  bottom = 260,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const audioSec = (frame - audioOffsetFrames) / fps;
  const activeIdx = phrases.findIndex(
    (p) => audioSec >= p.startSec && audioSec <= p.endSec + 0.35,
  );

  if (activeIdx === -1) return null;
  const active = phrases[activeIdx];
  const localFrame = Math.max(0, Math.round((audioSec - active.startSec) * fps));

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 160, mass: 0.7 },
  });

  const translateY = interpolate(enter, [0, 1], [18, 0]);
  const opacity = interpolate(enter, [0, 0.35, 1], [0, 1, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 56,
        bottom,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          backgroundColor: "rgba(12, 19, 16, 0.88)",
          border: `1px solid ${TURF_THEME.line}`,
          borderLeft: `4px solid ${TURF_THEME.brandBright}`,
          borderRadius: 12,
          padding: "18px 24px",
          maxWidth: 920,
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
          backdropFilter: "blur(8px)",
        }}
      >
        <p
          lang="bn"
          style={{
            margin: 0,
            fontFamily: TURF_FONTS.bangla,
            fontSize: 32,
            fontWeight: 600,
            lineHeight: 1.48,
            letterSpacing: 0,
            color: TURF_THEME.ink,
            textAlign: "center",
          }}
        >
          {active.text}
        </p>
      </div>
    </div>
  );
};

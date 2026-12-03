import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { CTX_C, CTX_MONO } from "../config";

export const EngineerPlate: React.FC<{
  readonly src: string;
  readonly badge?: string;
  readonly sublabel?: string;
  readonly width?: number | string;
  readonly height?: number;
  readonly zoomFrom?: number;
  readonly zoomTo?: number;
  readonly panXFrom?: number;
  readonly panXTo?: number;
  readonly objectPosition?: string;
  readonly accent?: string;
  readonly borderRadius?: number;
  readonly style?: React.CSSProperties;
}> = ({
  src,
  badge,
  sublabel,
  width = "100%",
  height = 460,
  zoomFrom = 1.03,
  zoomTo = 1.12,
  panXFrom = 0,
  panXTo = -10,
  objectPosition = "50% 22%",
  accent = CTX_C.electric,
  borderRadius = 28,
  style,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = Math.min(1, frame / Math.max(1, durationInFrames));

  const scale = interpolate(t, [0, 1], [zoomFrom, zoomTo]);
  const tx = interpolate(t, [0, 1], [panXFrom, panXTo]);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius,
        overflow: "hidden",
        border: `1.5px solid ${accent}52`,
        boxShadow: `0 26px 64px rgba(0, 0, 0, 0.72), 0 0 36px ${accent}22`,
        backgroundColor: CTX_C.bgDeep,
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          scale: `${scale}`,
          translate: `${tx}px 0px`,
        }}
      />

      {/* Cinematic dark-navy & electric-blue color grade overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(2, 6, 23, 0.2) 0%, rgba(2, 6, 23, 0.04) 42%, rgba(2, 6, 23, 0.84) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: `inset 0 0 42px ${accent}24`,
          pointerEvents: "none",
        }}
      />

      {badge ? (
        <div
          style={{
            position: "absolute",
            left: 20,
            bottom: 18,
            right: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 16px",
              borderRadius: 999,
              background: "rgba(3, 9, 30, 0.84)",
              border: `1px solid ${accent}66`,
              fontFamily: CTX_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: accent,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: accent,
                boxShadow: `0 0 10px ${accent}`,
              }}
            />
            <span>{badge}</span>
          </div>
          {sublabel ? (
            <div
              style={{
                fontFamily: CTX_MONO,
                fontSize: 15,
                fontWeight: 500,
                color: CTX_C.textMuted,
                background: "rgba(3, 9, 30, 0.72)",
                padding: "6px 12px",
                borderRadius: 10,
                border: `1px solid ${CTX_C.borderSubtle}`,
              }}
            >
              {sublabel}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

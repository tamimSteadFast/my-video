import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SSH_COLORS, SSH_FONTS } from "../theme";

interface NetworkConnectionProps {
  width?: number;
  height?: number;
  /** 0..1 draw progress for the main line */
  drawProgress?: number;
  /** Show encrypted outer tunnel sheath */
  encrypted?: boolean;
  /** Color of primary connection beam */
  color?: string;
  /** Secondary color */
  secondaryColor?: string;
  /** Number of flowing data packets */
  packetCount?: number;
  /** Packet speed multiplier */
  speed?: number;
  /** Optional center badge text */
  tunnelLabel?: string;
  /** Curved arc height (0 = straight line) */
  arcOffset?: number;
  /** Bidirectional packets */
  bidirectional?: boolean;
  /** Layout direction: horizontal for 16:9, vertical for 9:16 Reels */
  orientation?: "horizontal" | "vertical";
}

export const NetworkConnection: React.FC<NetworkConnectionProps> = ({
  width = 560,
  height = 120,
  drawProgress = 1,
  encrypted = true,
  color = SSH_COLORS.accent,
  secondaryColor = SSH_COLORS.primary,
  packetCount = 5,
  speed = 0.014,
  tunnelLabel,
  arcOffset = 0,
  bidirectional = false,
  orientation = "horizontal",
}) => {
  const frame = useCurrentFrame();
  const clampedDraw = Math.max(0, Math.min(1, drawProgress));
  const isVertical = orientation === "vertical";

  const startX = isVertical ? width / 2 : 18;
  const startY = isVertical ? 14 : height / 2;
  const endX = isVertical ? width / 2 : width - 18;
  const endY = isVertical ? height - 14 : height / 2;
  const midX = isVertical ? width / 2 + arcOffset : width / 2;
  const midY = isVertical ? height / 2 : height / 2 - arcOffset;

  const pathD =
    arcOffset === 0
      ? `M ${startX} ${startY} L ${endX} ${endY}`
      : `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`;

  const approxLen = Math.hypot(endX - startX, endY - startY) * 1.15 + Math.abs(arcOffset);
  const dashOffset = approxLen * (1 - clampedDraw);

  const getPointOnPath = (t: number) => {
    const u = 1 - t;
    const x = u * u * startX + 2 * u * t * midX + t * t * endX;
    const y = u * u * startY + 2 * u * t * midY + t * t * endY;
    return { x, y };
  };

  const tunnelPulse = 0.55 + 0.45 * Math.sin(frame * 0.08);
  const gradId = `net-grad-${orientation}-${width}-${height}-${arcOffset}`;

  return (
    <div style={{ position: "relative", width, height }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
        <defs>
          <linearGradient
            id={gradId}
            x1={startX}
            y1={startY}
            x2={endX}
            y2={endY}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={secondaryColor} />
            <stop offset="50%" stopColor={color} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
        </defs>

        {/* Encrypted tunnel casing */}
        {encrypted && clampedDraw > 0.1 ? (
          <path
            d={pathD}
            stroke={color}
            strokeWidth={32}
            strokeLinecap="round"
            opacity={0.11 * clampedDraw * (0.8 + 0.2 * tunnelPulse)}
            strokeDasharray={approxLen}
            strokeDashoffset={dashOffset}
          />
        ) : null}

        {/* Outer dashed cryptographic sheath */}
        {encrypted && clampedDraw > 0.15 ? (
          <>
            <path
              d={pathD}
              stroke={color}
              strokeWidth={1.6}
              strokeDasharray="8 10"
              strokeDashoffset={-frame * 1.2}
              opacity={0.45 * clampedDraw}
              transform={isVertical ? "translate(-14, 0)" : "translate(0, -14)"}
            />
            <path
              d={pathD}
              stroke={secondaryColor}
              strokeWidth={1.6}
              strokeDasharray="8 10"
              strokeDashoffset={frame * 1.2}
              opacity={0.45 * clampedDraw}
              transform={isVertical ? "translate(14, 0)" : "translate(0, 14)"}
            />
          </>
        ) : null}

        {/* Soft glow underbeam */}
        <path
          d={pathD}
          stroke={`url(#${gradId})`}
          strokeWidth={10}
          strokeLinecap="round"
          opacity={0.28 * clampedDraw}
          strokeDasharray={approxLen}
          strokeDashoffset={dashOffset}
        />

        {/* Core beam */}
        <path
          d={pathD}
          stroke={`url(#${gradId})`}
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeDasharray={approxLen}
          strokeDashoffset={dashOffset}
        />

        {/* Endpoint nodes */}
        <circle cx={startX} cy={startY} r={5.5} fill={secondaryColor} opacity={clampedDraw} />
        <circle
          cx={endX}
          cy={endY}
          r={5.5}
          fill={color}
          opacity={interpolate(clampedDraw, [0.85, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />

        {/* Animated glowing data packets */}
        {clampedDraw > 0.45 &&
          Array.from({ length: packetCount }, (_, idx) => {
            const rawT = (frame * speed + idx / packetCount) % 1;
            const isReverse = bidirectional && idx % 2 === 1;
            const t = isReverse ? 1 - rawT : rawT;
            if (t > clampedDraw) return null;
            const pt = getPointOnPath(t);
            const pktColor = isReverse ? secondaryColor : color;
            return (
              <g key={idx}>
                <circle cx={pt.x} cy={pt.y} r={9.5} fill={pktColor} opacity={0.25} />
                <circle cx={pt.x} cy={pt.y} r={4.5} fill="#F8FAFC" />
                <circle cx={pt.x} cy={pt.y} r={4.5} fill={pktColor} opacity={0.65} />
              </g>
            );
          })}
      </svg>

      {tunnelLabel && clampedDraw > 0.35 ? (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: isVertical
              ? "50%"
              : arcOffset > 0
                ? height / 2 - arcOffset * 0.55
                : height / 2 - 40,
            transform: "translate(-50%, -50%)",
            padding: "5px 14px",
            borderRadius: 999,
            backgroundColor: "rgba(9, 14, 28, 0.94)",
            border: `1px solid ${color}77`,
            fontFamily: SSH_FONTS.mono,
            fontSize: 13,
            fontWeight: 600,
            color: color,
            letterSpacing: "0.1em",
            whiteSpace: "nowrap",
            opacity: interpolate(clampedDraw, [0.35, 0.7], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            boxShadow: `0 0 18px ${color}33`,
          }}
        >
          {tunnelLabel}
        </div>
      ) : null}
    </div>
  );
};

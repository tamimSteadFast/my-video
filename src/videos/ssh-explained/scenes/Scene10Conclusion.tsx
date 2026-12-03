import React from "react";
import { Audio } from "@remotion/media";
import { Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { NetworkConnection } from "../components/NetworkConnection";
import { SceneWrapper } from "../components/SceneWrapper";
import { LaptopSVG, PhoneNotificationSVG, ServerRackSVG } from "../components/ServerIllustration";
import { WordReveal } from "../components/TextReveal";
import { getSshLayout, SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";
import { cueFrame, SSH_SFX } from "../timing";

interface SceneProps {
  hasSfx?: boolean;
}

const LANDSCAPE_NODES = [
  { x: 240, y: 240, label: "DHAKA" },
  { x: 540, y: 150, label: "MUMBAI" },
  { x: 960, y: 130, label: "FRANKFURT" },
  { x: 1380, y: 180, label: "LONDON" },
  { x: 1680, y: 280, label: "NEW YORK" },
  { x: 340, y: 820, label: "SINGAPORE" },
  { x: 760, y: 890, label: "TOKYO" },
  { x: 1220, y: 870, label: "SYDNEY" },
  { x: 1620, y: 780, label: "SAN FRANCISCO" },
] as const;

const VERTICAL_NODES = [
  { x: 160, y: 250, label: "DHAKA" },
  { x: 520, y: 190, label: "FRANKFURT" },
  { x: 870, y: 270, label: "LONDON" },
  { x: 150, y: 540, label: "MUMBAI" },
  { x: 880, y: 520, label: "NEW YORK" },
  { x: 180, y: 1280, label: "SINGAPORE" },
  { x: 520, y: 1370, label: "TOKYO" },
  { x: 860, y: 1290, label: "SYDNEY" },
  { x: 500, y: 1540, label: "GLOBAL MESH" },
] as const;

const NETWORK_EDGES: readonly [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 4],
  [0, 3],
  [3, 5],
  [5, 6],
  [6, 7],
  [4, 7],
  [1, 3],
  [1, 4],
  [5, 8],
  [7, 8],
  [2, 6],
];

export const Scene10Conclusion: React.FC<SceneProps> = ({ hasSfx = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const layout = getSshLayout(width, height);
  const v = layout.isVertical;

  const fCallback = cueFrame("scene10", 0.1);
  const fReconnect = cueFrame("scene10", 2.6);
  const fFixFound = cueFrame("scene10", 6.5);
  const fOnline = cueFrame("scene10", 8.3);
  const fFinale = cueFrame("scene10", 11.1);
  const fLine1 = cueFrame("scene10", 16.0);
  const fLine2 = cueFrame("scene10", 17.5);
  const fLine3 = cueFrame("scene10", 19.0);

  const callbackSpring = spring({
    frame: Math.max(0, frame - fCallback),
    fps,
    config: SSH_SPRING.smooth,
  });

  const reconnectDraw = interpolate(frame, [fReconnect, fReconnect + 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const fixSpring = spring({
    frame: Math.max(0, frame - fFixFound),
    fps,
    config: SSH_SPRING.snappy,
  });

  const isRecovered = frame >= fOnline;

  const finaleProgress = interpolate(frame, [fFinale - 10, fFinale + 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const act1Opacity = 1 - finaleProgress;

  const line1Spring = spring({ frame: Math.max(0, frame - fLine1), fps, config: SSH_SPRING.slam });
  const line2Spring = spring({ frame: Math.max(0, frame - fLine2), fps, config: SSH_SPRING.slam });
  const line3Spring = spring({ frame: Math.max(0, frame - fLine3), fps, config: SSH_SPRING.slam });

  const nodes = v ? VERTICAL_NODES : LANDSCAPE_NODES;

  return (
    <SceneWrapper
      sceneNumber={10}
      chapterTitle="THE POWER OF SSH"
      cameraZoomFrom={1.0}
      cameraZoomTo={1.04}
      hideChapterPill={finaleProgress > 0.6}
    >
      {hasSfx ? (
        <>
          <Audio from={fReconnect} src={staticFile(SSH_SFX.whoosh)} volume={0.22} />
          <Audio from={fOnline} src={staticFile(SSH_SFX.chime)} volume={0.34} />
          <Audio from={fLine1} src={staticFile(SSH_SFX.pop)} volume={0.26} />
          <Audio from={fLine2} src={staticFile(SSH_SFX.pop)} volume={0.26} />
          <Audio from={fLine3} src={staticFile(SSH_SFX.chime)} volume={0.38} />
        </>
      ) : null}

      {/* ACT 1 (0s - 11.1s): Story Resolution Callback */}
      {act1Opacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: layout.padTop,
            bottom: layout.padBottom,
            left: layout.padLeft,
            right: layout.padRight,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: v ? 16 : 0,
            opacity: act1Opacity,
            scale: `${interpolate(finaleProgress, [0, 1], [1, 0.94])}`,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: v ? "column" : "row",
              justifyContent: "space-between",
              alignItems: v ? "flex-start" : "center",
              gap: v ? 12 : 0,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: isRecovered ? SSH_COLORS.successSoft : SSH_COLORS.dangerSoft,
                  border: `1px solid ${
                    isRecovered ? SSH_COLORS.successBorder : SSH_COLORS.dangerBorder
                  }`,
                  fontFamily: SSH_FONTS.mono,
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: isRecovered ? SSH_COLORS.successBright : SSH_COLORS.dangerBright,
                }}
              >
                {isRecovered ? "INCIDENT RESOLVED · 200 OK" : "STORY CALLBACK · 23:47"}
              </div>
              <div
                style={{
                  fontFamily: SSH_FONTS.english,
                  fontSize: v ? 36 : 48,
                  fontWeight: 700,
                  color: SSH_COLORS.text,
                  marginTop: 8,
                  lineHeight: 1.15,
                }}
              >
                {isRecovered ? "Website Back Online — From Home" : "Remember That Midnight Alert?"}
              </div>
            </div>

            {frame >= fFixFound ? (
              <div
                style={{
                  padding: v ? "10px 18px" : "14px 24px",
                  borderRadius: 14,
                  backgroundColor: SSH_COLORS.successSoft,
                  border: `1.5px solid ${SSH_COLORS.successBright}`,
                  boxShadow: SSH_SHADOWS.glowSuccess,
                  fontFamily: SSH_FONTS.mono,
                  fontSize: v ? 15.5 : 18,
                  fontWeight: 700,
                  color: SSH_COLORS.successBright,
                  opacity: fixSpring,
                  scale: `${interpolate(fixSpring, [0, 1], [0.85, 1])}`,
                }}
              >
                ✓ sudo systemctl restart nginx
              </div>
            ) : null}
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: v ? "column" : "row",
              alignItems: "center",
              justifyContent: v ? "center" : "space-between",
              gap: v ? 14 : 0,
              opacity: callbackSpring,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: v ? 20 : 26 }}>
              <PhoneNotificationSVG
                alertActive={!isRecovered}
                resolved={isRecovered}
                width={v ? 124 : 158}
              />
              <div
                style={{
                  padding: v ? "18px 22px" : "26px 32px",
                  borderRadius: 22,
                  backgroundColor: SSH_COLORS.bgCard,
                  border: `1.5px solid ${
                    isRecovered ? SSH_COLORS.successBorder : SSH_COLORS.primaryBorder
                  }`,
                  boxShadow: SSH_SHADOWS.card,
                }}
              >
                <LaptopSVG
                  width={v ? 220 : 280}
                  height={v ? 156 : 198}
                  screenAccent={isRecovered ? SSH_COLORS.successBright : SSH_COLORS.accentBright}
                  screenLabel={isRecovered ? "200 OK: FIXED" : "$ ssh prod"}
                  label="Home Laptop"
                />
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <NetworkConnection
                orientation={v ? "vertical" : "horizontal"}
                width={v ? 320 : 520}
                height={v ? 168 : 140}
                drawProgress={reconnectDraw}
                encrypted={true}
                color={isRecovered ? SSH_COLORS.successBright : SSH_COLORS.accentBright}
                secondaryColor={SSH_COLORS.primary}
                packetCount={6}
                bidirectional={true}
                tunnelLabel={isRecovered ? "WEBSITE ONLINE · 200 OK" : "SSH RECOVERY TUNNEL"}
              />
            </div>

            <div
              style={{
                padding: v ? "18px 30px" : "26px 34px",
                borderRadius: 22,
                backgroundColor: SSH_COLORS.bgCard,
                border: `1.5px solid ${
                  isRecovered ? SSH_COLORS.successBright : SSH_COLORS.dangerBorder
                }`,
                boxShadow: isRecovered ? SSH_SHADOWS.glowSuccess : SSH_SHADOWS.glowDanger,
              }}
            >
              <ServerRackSVG
                width={v ? 164 : 215}
                height={v ? 180 : 236}
                status={isRecovered ? "healthy" : "alert"}
                label="Production Server"
                ip={isRecovered ? "STATUS: ONLINE" : "STATUS: 502 ERR"}
              />
            </div>
          </div>

          {!v ? <div style={{ height: 30 }} /> : null}
        </div>
      ) : null}

      {/* ACT 2 (11.1s - 23.5s): Cinematic Server Network Constellation + Final Manifesto */}
      {finaleProgress > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: finaleProgress,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: v ? layout.padTop : 0,
            paddingBottom: v ? layout.padBottom : 0,
            paddingLeft: v ? layout.padLeft : 0,
            paddingRight: v ? layout.padRight : 0,
          }}
        >
          {/* Cinematic Global Server Network SVG Background */}
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            fill="none"
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.72,
              pointerEvents: "none",
            }}
          >
            {NETWORK_EDGES.map(([aIdx, bIdx], i) => {
              const a = nodes[aIdx];
              const b = nodes[bIdx];
              const t = (frame * 0.008 + i * 0.17) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              return (
                <g key={i}>
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={i % 2 === 0 ? SSH_COLORS.primary : SSH_COLORS.accent}
                    strokeWidth="1.6"
                    opacity="0.32"
                  />
                  <circle
                    cx={px}
                    cy={py}
                    r="3.8"
                    fill={i % 2 === 0 ? SSH_COLORS.accentBright : SSH_COLORS.primaryBright}
                    opacity="0.85"
                  />
                </g>
              );
            })}

            {nodes.map((n, i) => {
              const pulse = 0.55 + 0.45 * Math.sin(frame * 0.07 + i);
              return (
                <g key={n.label}>
                  <circle cx={n.x} cy={n.y} r={16} fill={SSH_COLORS.accent} opacity={0.14 * pulse} />
                  <circle cx={n.x} cy={n.y} r={5.5} fill={SSH_COLORS.accentBright} />
                  <text
                    x={n.x}
                    y={n.y + 24}
                    textAnchor="middle"
                    fill={SSH_COLORS.textSecondary}
                    fontSize="12"
                    fontFamily="monospace"
                    opacity="0.65"
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Center Hero Typography Card */}
          <div
            style={{
              position: "relative",
              zIndex: 4,
              width: v ? "100%" : undefined,
              maxWidth: v ? layout.safeWidth : 1380,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: v ? 26 : 34,
              padding: v ? "44px 30px" : "56px 76px",
              borderRadius: 28,
              backgroundColor: "rgba(9, 14, 28, 0.86)",
              border: `1.5px solid ${SSH_COLORS.primaryBorder}`,
              boxShadow: "0 30px 90px rgba(0, 0, 0, 0.7)",
            }}
          >
            <div
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: SSH_COLORS.accentSoft,
                border: `1px solid ${SSH_COLORS.accentBorder}`,
                fontFamily: SSH_FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: SSH_COLORS.accentBright,
                letterSpacing: "0.18em",
              }}
            >
              SSH · SECURE SHELL
            </div>

            <WordReveal
              text="SSH is an Essential Tool for Every Developer."
              startFrame={fFinale + 10}
              staggerFrames={6}
              highlightWords={["SSH", "Essential", "Developer."]}
              highlightColor={SSH_COLORS.accentBright}
              style={{
                justifyContent: "center",
                fontFamily: SSH_FONTS.english,
                fontSize: v ? 42 : 54,
                fontWeight: 800,
                color: SSH_COLORS.text,
                lineHeight: 1.22,
                letterSpacing: "-0.02em",
              }}
            />

            <div
              style={{
                width: 220,
                height: 3,
                borderRadius: 999,
                background: `linear-gradient(90deg, transparent, ${SSH_COLORS.primary}, ${SSH_COLORS.accent}, transparent)`,
              }}
            />

            {/* Final 3-Line Kinetic Manifesto */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: v ? 14 : 14,
                minHeight: v ? 180 : 205,
              }}
            >
              {frame >= fLine1 ? (
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 38 : 48,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: SSH_COLORS.text,
                    opacity: line1Spring,
                    scale: `${interpolate(line1Spring, [0, 1], [0.82, 1])}`,
                  }}
                >
                  LEARN SSH.
                </div>
              ) : null}

              {frame >= fLine2 ? (
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 36 : 48,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: SSH_COLORS.accentBright,
                    opacity: line2Spring,
                    scale: `${interpolate(line2Spring, [0, 1], [0.82, 1])}`,
                  }}
                >
                  CONTROL YOUR SERVER.
                </div>
              ) : null}

              {frame >= fLine3 ? (
                <div
                  style={{
                    fontFamily: SSH_FONTS.mono,
                    fontSize: v ? 38 : 52,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    background: `linear-gradient(90deg, ${SSH_COLORS.primaryBright}, ${SSH_COLORS.accentBright}, ${SSH_COLORS.successBright})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    opacity: line3Spring,
                    scale: `${interpolate(line3Spring, [0, 1], [0.82, 1])}`,
                    filter: `drop-shadow(0 0 24px ${SSH_COLORS.accentGlow})`,
                  }}
                >
                  BUILD WITH CONFIDENCE.
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </SceneWrapper>
  );
};

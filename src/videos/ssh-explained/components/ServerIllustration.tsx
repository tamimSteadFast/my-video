import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SSH_COLORS, SSH_FONTS } from "../theme";

interface ServerRackSVGProps {
  width?: number;
  height?: number;
  status?: "healthy" | "alert" | "connecting" | "idle";
  label?: string;
  ip?: string;
}

export const ServerRackSVG: React.FC<ServerRackSVGProps> = ({
  width = 220,
  height = 250,
  status = "healthy",
  label,
  ip,
}) => {
  const frame = useCurrentFrame();

  const statusColor =
    status === "alert"
      ? SSH_COLORS.danger
      : status === "healthy"
        ? SSH_COLORS.successBright
        : status === "connecting"
          ? SSH_COLORS.accentBright
          : SSH_COLORS.primaryBright;

  const pulse = 0.55 + 0.45 * Math.sin(frame * (status === "alert" ? 0.24 : 0.1));

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <svg width={width} height={height} viewBox="0 0 220 250" fill="none">
        <defs>
          <linearGradient id="srv-body" x1="0" y1="0" x2="220" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="srv-edge" x1="0" y1="0" x2="0" y2="250" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={statusColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={SSH_COLORS.primary} stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Ambient underside glow */}
        <ellipse
          cx="110"
          cy="236"
          rx="84"
          ry="11"
          fill={statusColor}
          opacity={0.18 + pulse * 0.14}
        />

        {/* Chassis */}
        <rect
          x="22"
          y="16"
          width="176"
          height="208"
          rx="18"
          fill="url(#srv-body)"
          stroke="url(#srv-edge)"
          strokeWidth="2.2"
        />

        {/* 3 server rack blades */}
        {[0, 1, 2].map((blade) => {
          const y = 34 + blade * 60;
          const ledBlink = 0.45 + 0.55 * Math.sin(frame * 0.16 + blade * 1.9);
          const barW = 48 + Math.sin(frame * 0.08 + blade * 1.4) * 24;
          return (
            <g key={blade}>
              <rect
                x="36"
                y={y}
                width="148"
                height="48"
                rx="9"
                fill="#0B1224"
                stroke="rgba(148,163,184,0.2)"
                strokeWidth="1.2"
              />
              {/* Drive bays */}
              <rect x="48" y={y + 13} width="26" height="8" rx="3" fill="#1E293B" />
              <rect x="48" y={y + 27} width="26" height="8" rx="3" fill="#1E293B" />
              {/* Activity bar */}
              <rect x="86" y={y + 19} width="54" height="10" rx="5" fill="#151F38" />
              <rect
                x="86"
                y={y + 19}
                width={Math.max(12, Math.min(54, barW))}
                height="10"
                rx="5"
                fill={status === "alert" ? SSH_COLORS.danger : SSH_COLORS.accent}
                opacity={status === "idle" ? 0.35 : 0.85}
              />
              {/* Status LEDs */}
              <circle cx="158" cy={y + 24} r="4.5" fill={statusColor} opacity={ledBlink} />
              <circle
                cx="171"
                cy={y + 24}
                r="3.2"
                fill={SSH_COLORS.primaryBright}
                opacity={0.35 + 0.5 * Math.cos(frame * 0.14 + blade)}
              />
            </g>
          );
        })}

        {/* Status badge top corner */}
        <circle cx="186" cy="28" r="7" fill={statusColor} opacity={pulse} />
        <circle cx="186" cy="28" r="13" stroke={statusColor} strokeWidth="1.5" opacity={pulse * 0.45} />
      </svg>

      {label ? (
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: SSH_FONTS.english,
              fontSize: 20,
              fontWeight: 700,
              color: SSH_COLORS.text,
              letterSpacing: "0.02em",
            }}
          >
            {label}
          </div>
          {ip ? (
            <div
              style={{
                fontFamily: SSH_FONTS.mono,
                fontSize: 15,
                fontWeight: 500,
                color: statusColor,
                marginTop: 2,
              }}
            >
              {ip}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

interface LaptopSVGProps {
  width?: number;
  height?: number;
  screenAccent?: string;
  screenLabel?: string;
  label?: string;
  sublabel?: string;
  showTerminalLines?: boolean;
}

export const LaptopSVG: React.FC<LaptopSVGProps> = ({
  width = 280,
  height = 200,
  screenAccent = SSH_COLORS.accent,
  screenLabel = "$ ssh connect",
  label,
  sublabel,
  showTerminalLines = true,
}) => {
  const frame = useCurrentFrame();
  const cursorVisible = Math.floor(frame / 26) % 2 === 0;
  const lineGlow = 0.6 + 0.4 * Math.sin(frame * 0.09);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <svg width={width} height={height} viewBox="0 0 280 200" fill="none">
        <defs>
          <linearGradient id="lap-bezel" x1="28" y1="12" x2="252" y2="162" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="lap-base" x1="8" y1="164" x2="272" y2="184" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>

        {/* Floor shadow glow */}
        <ellipse cx="140" cy="188" rx="120" ry="9" fill={screenAccent} opacity={0.18} />

        {/* Screen Lid */}
        <rect
          x="32"
          y="14"
          width="216"
          height="146"
          rx="14"
          fill="url(#lap-bezel)"
          stroke={screenAccent}
          strokeOpacity="0.55"
          strokeWidth="2"
        />

        {/* Inner Display */}
        <rect x="44" y="26" width="192" height="122" rx="7" fill="#070B16" />

        {/* Window controls */}
        <circle cx="58" cy="38" r="3.2" fill="#F43F5E" />
        <circle cx="69" cy="38" r="3.2" fill="#F59E0B" />
        <circle cx="80" cy="38" r="3.2" fill="#10B981" />

        {/* Code / Terminal lines */}
        {showTerminalLines ? (
          <g>
            <text
              x="56"
              y="66"
              fill={screenAccent}
              fontSize="13"
              fontFamily="monospace"
              fontWeight="700"
            >
              {screenLabel}
            </text>
            <rect x="56" y="78" width="110" height="7" rx="3.5" fill={SSH_COLORS.primary} opacity={0.65} />
            <rect
              x="56"
              y="93"
              width={78 + Math.sin(frame * 0.08) * 14}
              height="7"
              rx="3.5"
              fill={screenAccent}
              opacity={lineGlow * 0.8}
            />
            <rect x="56" y="108" width="136" height="7" rx="3.5" fill="#334155" />
            <rect
              x="56"
              y="124"
              width="9"
              height="13"
              rx="2"
              fill={screenAccent}
              opacity={cursorVisible ? 1 : 0.15}
            />
          </g>
        ) : null}

        {/* Base Deck */}
        <path
          d="M 10 162 L 270 162 L 258 179 C 256 182 252 184 247 184 L 33 184 C 28 184 24 182 22 179 Z"
          fill="url(#lap-base)"
        />
        <rect x="116" y="165" width="48" height="4" rx="2" fill="#0F172A" opacity="0.65" />
      </svg>

      {label ? (
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: SSH_FONTS.english,
              fontSize: 20,
              fontWeight: 700,
              color: SSH_COLORS.text,
            }}
          >
            {label}
          </div>
          {sublabel ? (
            <div
              style={{
                fontFamily: SSH_FONTS.mono,
                fontSize: 15,
                color: SSH_COLORS.textSecondary,
                marginTop: 2,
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

interface PhoneNotificationSVGProps {
  alertActive?: boolean;
  resolved?: boolean;
  shakeProgress?: number;
  width?: number;
}

export const PhoneNotificationSVG: React.FC<PhoneNotificationSVGProps> = ({
  alertActive = true,
  resolved = false,
  shakeProgress = 0,
  width = 172,
}) => {
  const frame = useCurrentFrame();
  const shakeX =
    shakeProgress > 0 && shakeProgress < 1
      ? Math.sin(frame * 1.45) * 6 * (1 - shakeProgress)
      : 0;
  const ringPulse = interpolate(Math.sin(frame * 0.2), [-1, 1], [0.35, 0.95]);
  const accent = resolved
    ? SSH_COLORS.successBright
    : alertActive
      ? SSH_COLORS.danger
      : SSH_COLORS.primary;

  return (
    <div style={{ translate: `${shakeX}px 0px` }}>
      <svg width={width} height={Math.round(width * 1.85)} viewBox="0 0 180 330" fill="none">
        {/* Outer glow */}
        <rect
          x="10"
          y="10"
          width="160"
          height="310"
          rx="32"
          stroke={accent}
          strokeWidth="3"
          opacity={alertActive || resolved ? ringPulse * 0.65 : 0.2}
        />
        {/* Body */}
        <rect
          x="16"
          y="16"
          width="148"
          height="298"
          rx="28"
          fill="#0F172A"
          stroke="rgba(148,163,184,0.35)"
          strokeWidth="2"
        />
        {/* Screen */}
        <rect x="24" y="26" width="132" height="278" rx="22" fill="#070B16" />
        {/* Dynamic island */}
        <rect x="66" y="34" width="48" height="11" rx="5.5" fill="#1E293B" />

        {/* Clock */}
        <text
          x="90"
          y="88"
          textAnchor="middle"
          fill={SSH_COLORS.text}
          fontSize="28"
          fontWeight="700"
          fontFamily="monospace"
        >
          {resolved ? "23:51" : "23:47"}
        </text>
        <text
          x="90"
          y="107"
          textAnchor="middle"
          fill={SSH_COLORS.textSecondary}
          fontSize="10.5"
          fontFamily="sans-serif"
        >
          PRODUCTION MONITOR
        </text>

        {/* Notification Card */}
        {alertActive || resolved ? (
          <g>
            <rect
              x="32"
              y="128"
              width="116"
              height="92"
              rx="14"
              fill={resolved ? "rgba(16, 185, 129, 0.18)" : "rgba(244, 63, 94, 0.20)"}
              stroke={accent}
              strokeWidth="1.6"
            />
            <circle cx="48" cy="148" r="6" fill={accent} />
            <text
              x="60"
              y="152"
              fill={accent}
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              {resolved ? "200 OK" : "ALERT 502"}
            </text>
            <text
              x="42"
              y="174"
              fill={SSH_COLORS.text}
              fontSize="12"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {resolved ? "Website Online!" : "Website Down!"}
            </text>
            <text
              x="42"
              y="192"
              fill={SSH_COLORS.textSecondary}
              fontSize="9.5"
              fontFamily="monospace"
            >
              {resolved ? "uptime: recovered" : "prod-server-01"}
            </text>
            <text
              x="42"
              y="207"
              fill={resolved ? SSH_COLORS.successBright : SSH_COLORS.dangerBright}
              fontSize="9"
              fontFamily="monospace"
            >
              {resolved ? "SSH fix complete" : "connection refused"}
            </text>
          </g>
        ) : null}

        {/* Home indicator */}
        <rect x="64" y="290" width="52" height="4" rx="2" fill="#334155" />
      </svg>
    </div>
  );
};

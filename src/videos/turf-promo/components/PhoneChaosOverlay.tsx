import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TURF_FONTS, TURF_THEME } from "../theme";

interface Bubble {
  id: number;
  delay: number;
  sender: string;
  time: string;
  text: string;
  channel: "WhatsApp" | "Missed Call";
}

const BUBBLES: Bubble[] = [
  {
    id: 1,
    delay: 30,
    sender: "+880 1712-448910",
    time: "6:12 PM",
    text: "ভাই, আজ রাত ৮টায় স্লট ফাঁকা আছে?",
    channel: "WhatsApp",
  },
  {
    id: 2,
    delay: 110,
    sender: "Rafiq (Uttara FC)",
    time: "6:14 PM",
    text: "৯টায় Pitch A কত টাকা? Advance কত?",
    channel: "WhatsApp",
  },
  {
    id: 3,
    delay: 195,
    sender: "+880 1819-302211",
    time: "6:15 PM",
    text: "bKash নাম্বারটা দিন ভাই, এখনই পাঠাচ্ছি",
    channel: "WhatsApp",
  },
  {
    id: 4,
    delay: 285,
    sender: "Tanvir (Dhanmondi)",
    time: "6:16 PM",
    text: "ভাই, ফোন ধরেন না কেন? ২টা টিম রেডি!",
    channel: "Missed Call",
  },
  {
    id: 5,
    delay: 375,
    sender: "+880 1911-887722",
    time: "6:18 PM",
    text: "রাত ১০টার স্লট কি কনফার্ম হইছে?",
    channel: "WhatsApp",
  },
];

/**
 * Animated vibrating smartphone mockup with stacked Bangla WhatsApp/Call bubbles
 * and a ticking red/amber unread counter for Scene 1.
 */
export const PhoneChaosOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  // Periodic phone vibration bursts when new messages land
  const buzzActive = BUBBLES.some(
    (b) => frame >= b.delay && frame <= b.delay + 26,
  );
  const shakeX = buzzActive ? Math.sin(frame * 1.9) * 5.5 : 0;
  const shakeRot = buzzActive ? Math.cos(frame * 1.5) * 0.7 : 0;

  const missedCount = Math.min(
    27,
    3 + Math.floor(interpolate(frame, [20, 620], [0, 24], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
  );

  const pulse = 0.75 + 0.25 * Math.sin(frame * 0.2);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `translateY(${interpolate(enter, [0, 1], [80, 0])}px) translateX(${shakeX}px) rotate(${shakeRot}deg)`,
        opacity: interpolate(enter, [0, 0.3, 1], [0, 1, 1]),
      }}
    >
      {/* Stressful pulsing counter badge above phone */}
      <div
        style={{
          marginBottom: 24,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "12px 24px",
          borderRadius: 999,
          backgroundColor: "rgba(216, 106, 90, 0.16)",
          border: `1.5px solid ${TURF_THEME.full}`,
          boxShadow: `0 0 32px rgba(216, 106, 90, ${0.28 * pulse})`,
        }}
      >
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: TURF_THEME.full,
            opacity: pulse,
          }}
        />
        <span
          style={{
            fontFamily: TURF_FONTS.mono,
            fontSize: 24,
            fontWeight: 600,
            color: TURF_THEME.full,
          }}
        >
          {missedCount} UNREAD · CALLS NON-STOP
        </span>
      </div>

      {/* Smartphone chassis */}
      <div
        style={{
          width: 720,
          height: 1020,
          borderRadius: 46,
          backgroundColor: TURF_THEME.surface,
          border: `3px solid ${TURF_THEME.line}`,
          boxShadow:
            "0 40px 90px rgba(0, 0, 0, 0.75), inset 0 0 0 2px rgba(237, 234, 226, 0.04)",
          padding: "28px 26px",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Dynamic island + status bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
            padding: "0 8px",
          }}
        >
          <span
            style={{
              fontFamily: TURF_FONTS.mono,
              fontSize: 20,
              color: TURF_THEME.ink,
              fontWeight: 600,
            }}
          >
            6:18 PM
          </span>
          <div
            style={{
              width: 130,
              height: 28,
              borderRadius: 16,
              backgroundColor: TURF_THEME.bgDeep,
              border: `1px solid ${TURF_THEME.line}`,
            }}
          />
          <span
            style={{
              fontFamily: TURF_FONTS.mono,
              fontSize: 18,
              color: TURF_THEME.accent,
            }}
          >
            5G · 18%
          </span>
        </div>

        {/* Stacked notification bubbles */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {BUBBLES.map((b) => {
            const age = frame - b.delay;
            if (age < 0) return null;
            const pop = spring({
              frame: age,
              fps,
              config: { damping: 14, stiffness: 160, mass: 0.7 },
            });
            const isCall = b.channel === "Missed Call";
            return (
              <div
                key={b.id}
                style={{
                  opacity: interpolate(pop, [0, 0.4, 1], [0, 1, 1]),
                  transform: `translateY(${interpolate(pop, [0, 1], [-24, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
                  backgroundColor: isCall
                    ? "rgba(216, 106, 90, 0.14)"
                    : TURF_THEME.surfaceElevated,
                  border: `1.5px solid ${isCall ? TURF_THEME.full : TURF_THEME.line}`,
                  borderLeft: `5px solid ${isCall ? TURF_THEME.full : TURF_THEME.accent}`,
                  borderRadius: 16,
                  padding: "18px 22px",
                  boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TURF_FONTS.mono,
                      fontSize: 17,
                      fontWeight: 600,
                      color: isCall ? TURF_THEME.full : TURF_THEME.accent,
                    }}
                  >
                    {b.channel.toUpperCase()} · {b.sender}
                  </span>
                  <span
                    style={{
                      fontFamily: TURF_FONTS.mono,
                      fontSize: 16,
                      color: TURF_THEME.muted,
                    }}
                  >
                    {b.time}
                  </span>
                </div>
                <div
                  lang="bn"
                  style={{
                    fontFamily: TURF_FONTS.bangla,
                    fontSize: 28,
                    fontWeight: 600,
                    lineHeight: 1.4,
                    letterSpacing: 0,
                    color: TURF_THEME.ink,
                  }}
                >
                  {b.text}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

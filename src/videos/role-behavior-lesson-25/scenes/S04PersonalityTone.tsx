import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RB25_BANGLA, RB25_DISPLAY, RB25_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  SceneShell,
  SNAPPY,
  springAt,
  SubtitleLine,
  Title,
  useSpring,
} from "../ui";

const TRAITS = [
  { name: "Friendly", bn: "বন্ধুত্বপূর্ণ", color: C.amber, delay: 135, level: 0.88 },
  { name: "Analytical", bn: "বিশ্লেষণধর্মী", color: C.cyan, delay: 175, level: 0.94 },
  { name: "Professional", bn: "পেশাদার", color: C.blue, delay: 215, level: 0.92 },
  { name: "Patient", bn: "ধৈর্যশীল", color: C.green, delay: 255, level: 0.96 },
] as const;

export const S04PersonalityTone: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(4);

  const meterS = useSpring(295, SNAPPY);
  const consistencyPct = Math.round(
    interpolate(frame, [295, 365], [42, 98], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="pop" at={135} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="pop" at={215} enabled={sfx} />
      <Sfx name="pop" at={255} enabled={sfx} />
      <Sfx name="chime" at={295} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.violet} delay={4}>
          02 / PERSONALITY
        </Badge>
        <Title size={60} delay={8}>
          AI-এর <span style={{ color: C.violet }}>Personality</span>
        </Title>
        <SubtitleLine delay={16}>
          AI-এর ব্যক্তিত্ব ও কথা বলার ধরন নির্ধারণ করে
        </SubtitleLine>
      </div>

      {/* 2x2 Personality Trait Grid */}
      <div
        style={{
          marginTop: 34,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
      >
        {TRAITS.map((t, idx) => {
          const s = springAt(frame, fps, t.delay, SNAPPY);
          const barW = interpolate(
            frame,
            [t.delay + 6, t.delay + 34],
            [0, t.level * 100],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const wave = Math.sin(frame / 7 + idx * 1.4) * 6;
          return (
            <div
              key={t.name}
              style={{
                padding: "24px 22px",
                borderRadius: 24,
                background: C.card,
                border: `2px solid ${t.color}77`,
                boxShadow: `0 16px 36px rgba(0,0,0,0.42), 0 0 24px ${t.color}22`,
                opacity: s,
                transform: `translateY(${(1 - s) * 24}px) scale(${0.94 + s * 0.06})`,
              }}
            >
              <div
                style={{
                  fontFamily: RB25_DISPLAY,
                  fontWeight: 800,
                  fontSize: 32,
                  color: t.color,
                }}
              >
                {t.name}
              </div>
              <div
                style={{
                  fontFamily: RB25_BANGLA,
                  fontWeight: 600,
                  fontSize: 23,
                  color: C.muted,
                  marginTop: 4,
                }}
              >
                {t.bn}
              </div>

              {/* Animated Tone Equalizer Bar */}
              <div
                style={{
                  marginTop: 20,
                  height: 10,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.1)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${Math.min(100, Math.max(8, barW + wave * 0.4))}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${t.color}99, ${t.color})`,
                    boxShadow: `0 0 12px ${t.color}`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Consistent Communication Style Card */}
      <div
        style={{
          marginTop: 30,
          padding: "26px 26px",
          borderRadius: 26,
          background: C.card,
          border: `2px solid ${C.cyan}77`,
          opacity: meterS,
          transform: `translateY(${(1 - meterS) * 26}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: RB25_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: C.cyan,
                letterSpacing: 2,
              }}
            >
              COMMUNICATION STYLE
            </div>
            <div
              style={{
                fontFamily: RB25_BANGLA,
                fontWeight: 700,
                fontSize: 28,
                color: C.text,
                marginTop: 4,
              }}
            >
              Consistent &amp; Reliable Tone
            </div>
          </div>
          <div
            style={{
              fontFamily: RB25_MONO,
              fontWeight: 800,
              fontSize: 44,
              color: C.green,
            }}
          >
            {consistencyPct}%
          </div>
        </div>

        {/* Animated Waveform Bars */}
        <div
          style={{
            marginTop: 22,
            height: 62,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
          }}
        >
          {Array.from({ length: 22 }).map((_, i) => {
            const h = 18 + Math.abs(Math.sin(frame / 9 + i * 0.45)) * 38;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: h,
                  borderRadius: 99,
                  background: `linear-gradient(180deg, ${C.cyan}, ${C.violet})`,
                  opacity: 0.85,
                }}
              />
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};

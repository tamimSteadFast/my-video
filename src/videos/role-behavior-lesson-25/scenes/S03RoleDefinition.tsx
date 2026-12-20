import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RB25_BANGLA, RB25_DISPLAY, RB25_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  HEAVY,
  SceneShell,
  SNAPPY,
  springAt,
  SubtitleLine,
  Title,
  useSpring,
} from "../ui";

const PROMPT_TEXT = "You are a Senior Software Engineer.";
const TAGS = ["System Architecture", "Clean Code", "Production Debugging"];

export const S03RoleDefinition: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(3);

  // Typewriter reveal from frame 115 to 220
  const typedCount = Math.floor(
    interpolate(frame, [115, 220], [0, PROMPT_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const cursorVisible = Math.floor(frame / 10) % 2 === 0;
  const badgeS = useSpring(245, HEAVY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={2} enabled={sfx} />
      <Sfx name="click" at={115} enabled={sfx} />
      <Sfx name="chime" at={245} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <Badge color={C.cyan} delay={4}>
          01 / ROLE
        </Badge>
        <Title size={64} delay={8}>
          Role <span style={{ color: C.cyan }}>কী নির্ধারণ করে?</span>
        </Title>
        <SubtitleLine delay={16}>
          AI কী হিসেবে কাজ করবে — তার পেশা ও পরিচয়
        </SubtitleLine>
      </div>

      {/* Live IDE System Prompt Editor */}
      <Card accent={C.cyan} delay={45} style={{ marginTop: 34, padding: 0, overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 22px",
            background: "rgba(255,255,255,0.05)",
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            <span style={{ width: 14, height: 14, borderRadius: "50%", background: C.red }} />
            <span style={{ width: 14, height: 14, borderRadius: "50%", background: C.amber }} />
            <span style={{ width: 14, height: 14, borderRadius: "50%", background: C.green }} />
          </div>
          <span style={{ fontFamily: RB25_MONO, fontSize: 18, color: C.muted }}>
            system_prompt.json
          </span>
        </div>

        <div
          style={{
            padding: "28px 26px",
            fontFamily: RB25_MONO,
            fontSize: 26,
            lineHeight: 1.65,
            color: C.text,
          }}
        >
          <div style={{ color: C.muted }}>{"{"}</div>
          <div style={{ paddingLeft: 24 }}>
            <span style={{ color: C.violet }}>"role"</span>:{" "}
            <span style={{ color: C.green }}>"system"</span>,
          </div>
          <div style={{ paddingLeft: 24 }}>
            <span style={{ color: C.violet }}>"content"</span>:{" "}
            <span style={{ color: C.amber }}>
              "{PROMPT_TEXT.slice(0, typedCount)}
              {typedCount < PROMPT_TEXT.length && cursorVisible ? "▍" : ""}"
            </span>
          </div>
          <div style={{ color: C.muted }}>{"}"}</div>
        </div>
      </Card>

      {/* Unlocked Role Identity Card */}
      <div
        style={{
          marginTop: 34,
          padding: "28px 26px",
          borderRadius: 26,
          background: `linear-gradient(145deg, rgba(34,211,238,0.16), rgba(13,21,46,0.95))`,
          border: `2px solid ${C.cyan}`,
          boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 36px ${C.cyan}33`,
          opacity: badgeS,
          transform: `translateY(${(1 - badgeS) * 32}px) scale(${0.94 + badgeS * 0.06})`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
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
              ASSIGNED AI IDENTITY
            </div>
            <div
              style={{
                fontFamily: RB25_DISPLAY,
                fontWeight: 800,
                fontSize: 38,
                color: C.text,
                marginTop: 6,
              }}
            >
              Senior Software Engineer
            </div>
          </div>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 20,
              background: `${C.green}22`,
              border: `2px solid ${C.green}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              color: C.green,
            }}
          >
            ✓
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            marginTop: 22,
          }}
        >
          {TAGS.map((tag, i) => {
            const s = springAt(frame, fps, 268 + i * 16, SNAPPY);
            return (
              <div
                key={tag}
                style={{
                  padding: "10px 18px",
                  borderRadius: 999,
                  background: "rgba(6, 10, 24, 0.78)",
                  border: `1.5px solid ${C.cyan}66`,
                  fontFamily: RB25_MONO,
                  fontSize: 19,
                  fontWeight: 700,
                  color: C.text,
                  opacity: s,
                  transform: `scale(${0.88 + s * 0.12})`,
                }}
              >
                # {tag}
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 20,
            fontFamily: RB25_BANGLA,
            fontSize: 24,
            color: C.muted,
          }}
        >
          AI এখন একজন অভিজ্ঞ ইঞ্জিনিয়ারের দৃষ্টিভঙ্গি থেকে উত্তর দেবে।
        </div>
      </div>
    </SceneShell>
  );
};

import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP26_BANGLA, CP26_DISPLAY, CP26_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Badge, Card, SceneShell, SNAPPY, springAt, Title } from "../ui";

export const S08ReliableAiOutro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(8);

  const card1 = springAt(frame, fps, 35, SNAPPY);
  const card2 = springAt(frame, fps, 145, SNAPPY);
  const seal = springAt(frame, fps, 275, SNAPPY);
  const spin = (frame * 1.1) % 360;

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={145} enabled={sfx} />
      <Sfx name="chime" at={275} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <Badge color={C.amber} delay={2}>
          KEY TAKEAWAY
        </Badge>

        <Title size={52} delay={6}>
          The Mindset of a{" "}
          <span style={{ color: C.cyan }}>Skilled AI Engineer</span>
        </Title>

        {/* Mindset Shift */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              padding: "20px 24px",
              borderRadius: 20,
              background: "rgba(255,255,255,0.05)",
              border: "1.5px solid rgba(255,255,255,0.16)",
              opacity: card1,
              transform: `translateY(${(1 - card1) * 20}px)`,
            }}
          >
            <div
              style={{
                fontFamily: CP26_MONO,
                fontSize: 17,
                color: C.muted,
                fontWeight: 700,
              }}
            >
              NOT JUST
            </div>
            <div
              style={{
                fontFamily: CP26_BANGLA,
                fontSize: 28,
                color: C.text,
                fontWeight: 700,
                marginTop: 4,
              }}
            >
              AI-কে শুধু কাজ করতে শেখানো
            </div>
          </div>

          <div
            style={{
              padding: "22px 24px",
              borderRadius: 22,
              background:
                "linear-gradient(135deg, rgba(34,211,238,0.18), rgba(167,139,250,0.16))",
              border: `2px solid ${C.cyan}`,
              boxShadow: `0 0 32px ${C.cyan}30`,
              opacity: card2,
              transform: `translateY(${(1 - card2) * 24}px) scale(${
                0.95 + card2 * 0.05
              })`,
            }}
          >
            <div
              style={{
                fontFamily: CP26_MONO,
                fontSize: 17,
                color: C.cyan,
                fontWeight: 700,
              }}
            >
              DESIGNING FOR CONTROL
            </div>
            <div
              style={{
                fontFamily: CP26_BANGLA,
                fontSize: 29,
                color: C.text,
                fontWeight: 700,
                marginTop: 4,
              }}
            >
              নির্দিষ্ট Rules ও Boundaries Design করা
            </div>
          </div>
        </div>

        {/* Reliable AI Application Seal */}
        <Card
          accent={C.green}
          delay={275}
          style={{
            marginTop: 8,
            display: "flex",
            alignItems: "center",
            gap: 22,
            padding: "24px 26px",
            opacity: seal,
            transform: `scale(${0.92 + seal * 0.08})`,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 96,
              height: 96,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: `3px dashed ${C.green}`,
                transform: `rotate(${spin}deg)`,
              }}
            />
            <span style={{ fontSize: 42 }}>🛡️</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span
              style={{
                fontFamily: CP26_MONO,
                fontSize: 17,
                fontWeight: 700,
                color: C.green,
                letterSpacing: 1.8,
              }}
            >
              LESSON 26 COMPLETE
            </span>
            <div
              style={{
                fontFamily: CP26_DISPLAY,
                fontWeight: 800,
                fontSize: 32,
                color: C.text,
              }}
            >
              Reliable AI Application
            </div>
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

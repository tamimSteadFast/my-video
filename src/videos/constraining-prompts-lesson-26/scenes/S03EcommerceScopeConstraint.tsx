import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP26_BANGLA, CP26_DISPLAY, CP26_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Badge, Card, SceneShell, SNAPPY, springAt, Title } from "../ui";

const ALLOWED_TOPICS = [
  { name: "Product", icon: "📦", delay: 115 },
  { name: "Order", icon: "🧾", delay: 155 },
  { name: "Payment", icon: "💳", delay: 195 },
  { name: "Delivery", icon: "🚚", delay: 235 },
];

export const S03EcommerceScopeConstraint: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(3);

  const blockSpring = springAt(frame, fps, 295, SNAPPY);
  const badgeSpring = springAt(frame, fps, 360, SNAPPY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={115} enabled={sfx} />
      <Sfx name="pop" at={195} enabled={sfx} />
      <Sfx name="click" at={295} enabled={sfx} />
      <Sfx name="chime" at={360} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <Badge color={C.green} delay={2}>
          REAL-WORLD EXAMPLE
        </Badge>

        <Title size={52} delay={6}>
          E-commerce{" "}
          <span style={{ color: C.cyan }}>Support Chatbot</span>
        </Title>

        {/* Allowed Scope Grid */}
        <Card
          accent={C.green}
          delay={22}
          style={{ display: "flex", flexDirection: "column", gap: 16 }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: CP26_MONO,
                fontSize: 19,
                fontWeight: 700,
                color: C.green,
              }}
            >
              ALLOWED DOMAIN SCOPE
            </span>
            <span
              style={{
                fontFamily: CP26_MONO,
                fontSize: 18,
                color: C.muted,
              }}
            >
              4 TOPICS ONLY
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            {ALLOWED_TOPICS.map((t) => {
              const s = springAt(frame, fps, t.delay, SNAPPY);
              return (
                <div
                  key={t.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "16px 18px",
                    borderRadius: 16,
                    background: "rgba(52,211,153,0.12)",
                    border: `1.5px solid ${C.green}66`,
                    opacity: s,
                    transform: `translateY(${(1 - s) * 18}px) scale(${
                      0.92 + s * 0.08
                    })`,
                  }}
                >
                  <span style={{ fontSize: 32 }}>{t.icon}</span>
                  <div>
                    <div
                      style={{
                        fontFamily: CP26_DISPLAY,
                        fontWeight: 700,
                        fontSize: 26,
                        color: C.text,
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        fontFamily: CP26_MONO,
                        fontSize: 16,
                        color: C.green,
                      }}
                    >
                      ALLOWED ✓
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Blocked Out-of-Scope Query */}
        <div
          style={{
            padding: "20px 24px",
            borderRadius: 22,
            background: "rgba(251,113,133,0.12)",
            border: `1.5px solid ${C.red}66`,
            opacity: blockSpring,
            transform: `translateY(${(1 - blockSpring) * 22}px)`,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: CP26_MONO,
                fontSize: 19,
                color: C.red,
                fontWeight: 700,
              }}
            >
              ✕ BLOCKED QUERY
            </span>
            <span
              style={{
                fontFamily: CP26_MONO,
                fontSize: 17,
                padding: "4px 12px",
                borderRadius: 999,
                background: `${C.red}28`,
                color: C.red,
                fontWeight: 700,
              }}
            >
              OUT OF SCOPE
            </span>
          </div>
          <div
            style={{
              fontFamily: CP26_MONO,
              fontSize: 22,
              color: C.text,
            }}
          >
            &quot;Write me a love poem or stock tips&quot;
          </div>
          <div
            style={{
              fontFamily: CP26_BANGLA,
              fontSize: 22,
              color: C.muted,
            }}
          >
            → অন্য কোনো বিষয়ে উত্তর দেবে না
          </div>
        </div>

        {/* Scope Constraint Takeaway */}
        <div
          style={{
            padding: "18px 24px",
            borderRadius: 20,
            background:
              "linear-gradient(90deg, rgba(34,211,238,0.18), rgba(52,211,153,0.14))",
            border: `1.5px solid ${C.cyan}`,
            opacity: badgeSpring,
            transform: `scale(${0.94 + badgeSpring * 0.06})`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: CP26_DISPLAY,
              fontWeight: 800,
              fontSize: 32,
              color: C.cyan,
            }}
          >
            Scope Constraint
          </span>
          <span
            style={{
              fontFamily: CP26_MONO,
              fontSize: 18,
              color: C.text,
              fontWeight: 700,
            }}
          >
            DOMAIN LOCKED 🔒
          </span>
        </div>
      </div>
    </SceneShell>
  );
};

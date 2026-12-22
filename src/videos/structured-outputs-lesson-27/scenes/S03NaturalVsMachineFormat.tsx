import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, SO27_BANGLA, SO27_DISPLAY, SO27_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Badge,
  Card,
  CodeWindow,
  FlowConnector,
  SceneShell,
  SNAPPY,
  springAt,
  Title,
} from "../ui";

export const S03NaturalVsMachineFormat: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(3);

  // Beats aligned to WAV pauses (11.84s = 355 frames):
  // 0.0-4.05s (f 0-121): Natural Language output
  // 4.05-8.95s (f 121-268): Software Application needs JSON, XML
  // 8.95-11.84s (f 268-355): Machine-readable Format
  const jsonSpring = springAt(frame, fps, 175, SNAPPY);
  const xmlSpring = springAt(frame, fps, 222, SNAPPY);
  const ribbonSpring = springAt(frame, fps, 272, SNAPPY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="pop" at={222} enabled={sfx} />
      <Sfx name="chime" at={272} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Badge color={C.amber} delay={2}>
          HUMAN VS MACHINE
        </Badge>

        <Title size={50} delay={6}>
          Natural Language{" "}
          <span style={{ color: C.muted, fontSize: 42 }}>vs</span>{" "}
          <span style={{ color: C.cyan }}>Machine-Readable</span>
        </Title>

        {/* Top Panel: Natural Language */}
        <Card
          accent={C.amber}
          delay={18}
          style={{
            padding: "20px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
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
                fontFamily: SO27_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: C.amber,
                letterSpacing: 1.5,
              }}
            >
              DEFAULT AI RESPONSE • NATURAL LANGUAGE
            </span>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 15,
                fontWeight: 700,
                padding: "4px 10px",
                borderRadius: 999,
                background: `${C.amber}22`,
                color: C.amber,
              }}
            >
              HUMAN-READABLE
            </span>
          </div>

          <div
            style={{
              padding: "16px 18px",
              borderRadius: 16,
              background: "rgba(251,191,36,0.09)",
              border: `1px solid ${C.amber}44`,
              fontFamily: SO27_DISPLAY,
              fontSize: 23,
              lineHeight: 1.45,
              color: C.text,
            }}
          >
            &quot;Today&apos;s order #4092 for an iPhone is confirmed and will
            ship to Dhaka for $1,199.&quot;
          </div>
          <div
            style={{
              fontFamily: SO27_BANGLA,
              fontSize: 21,
              color: C.muted,
              fontWeight: 600,
            }}
          >
            মানুষের পড়তে সহজ — কিন্তু Code-এর জন্য সরাসরি Parse করা কঠিন
          </div>
        </Card>

        <FlowConnector
          height={44}
          color={C.cyan}
          fromFrame={124}
          label="SOFTWARE APPLICATION NEEDS"
        />

        {/* Side-by-side JSON & XML Code Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
          }}
        >
          {/* JSON Card */}
          <CodeWindow
            filename="response.json"
            statusLabel="JSON"
            statusColor={C.cyan}
            accent={C.cyan}
            delay={175}
            style={{
              padding: "16px 18px",
              opacity: jsonSpring,
              transform: `translateY(${(1 - jsonSpring) * 24}px)`,
            }}
          >
            <div
              style={{
                fontFamily: SO27_MONO,
                fontSize: 18,
                lineHeight: 1.55,
                color: C.text,
                whiteSpace: "pre",
              }}
            >
              <span style={{ color: C.muted }}>{"{"}</span>
              <br />
              {"  "}
              <span style={{ color: C.cyan }}>&quot;id&quot;</span>:{" "}
              <span style={{ color: C.amber }}>4092</span>,
              <br />
              {"  "}
              <span style={{ color: C.cyan }}>&quot;item&quot;</span>:{" "}
              <span style={{ color: C.green }}>&quot;iPhone&quot;</span>,
              <br />
              {"  "}
              <span style={{ color: C.cyan }}>&quot;price&quot;</span>:{" "}
              <span style={{ color: C.amber }}>1199</span>,
              <br />
              {"  "}
              <span style={{ color: C.cyan }}>&quot;city&quot;</span>:{" "}
              <span style={{ color: C.green }}>&quot;Dhaka&quot;</span>
              <br />
              <span style={{ color: C.muted }}>{"}"}</span>
            </div>
          </CodeWindow>

          {/* XML Card */}
          <CodeWindow
            filename="response.xml"
            statusLabel="XML"
            statusColor={C.violet}
            accent={C.violet}
            delay={222}
            style={{
              padding: "16px 18px",
              opacity: xmlSpring,
              transform: `translateY(${(1 - xmlSpring) * 24}px)`,
            }}
          >
            <div
              style={{
                fontFamily: SO27_MONO,
                fontSize: 17,
                lineHeight: 1.55,
                color: C.text,
                whiteSpace: "pre",
              }}
            >
              <span style={{ color: C.violet }}>&lt;order&gt;</span>
              <br />
              {"  "}
              <span style={{ color: C.blue }}>&lt;id&gt;</span>
              <span style={{ color: C.amber }}>4092</span>
              <span style={{ color: C.blue }}>&lt;/id&gt;</span>
              <br />
              {"  "}
              <span style={{ color: C.blue }}>&lt;item&gt;</span>
              <span style={{ color: C.green }}>iPhone</span>
              <span style={{ color: C.blue }}>&lt;/item&gt;</span>
              <br />
              {"  "}
              <span style={{ color: C.blue }}>&lt;price&gt;</span>
              <span style={{ color: C.amber }}>1199</span>
              <span style={{ color: C.blue }}>&lt;/price&gt;</span>
              <br />
              <span style={{ color: C.violet }}>&lt;/order&gt;</span>
            </div>
          </CodeWindow>
        </div>

        {/* Bottom Machine-Readable Format Banner */}
        <div
          style={{
            marginTop: 6,
            padding: "20px 24px",
            borderRadius: 22,
            background:
              "linear-gradient(135deg, rgba(34,211,238,0.16), rgba(52,211,153,0.16))",
            border: `2px solid ${C.green}88`,
            boxShadow: `0 0 32px rgba(52,211,153,0.22)`,
            opacity: ribbonSpring,
            transform: `translateY(${(1 - ribbonSpring) * 22}px) scale(${
              0.96 + ribbonSpring * 0.04
            })`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: SO27_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: C.green,
                letterSpacing: 1.8,
              }}
            >
              SOFTWARE-READY OUTPUT
            </span>
            <span
              style={{
                fontFamily: SO27_DISPLAY,
                fontWeight: 800,
                fontSize: 32,
                color: C.text,
              }}
            >
              Machine-Readable Format ✓
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 6,
            }}
          >
            {["JSON", "XML", "TYPED"].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: SO27_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  padding: "3px 10px",
                  borderRadius: 999,
                  background: `${C.cyan}22`,
                  color: C.cyan,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SceneShell>
  );
};

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, PE_BANGLA, PE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Card, Center, Chip, ConsoleFrame, SceneShell, useSpring } from "../ui";

export const S03Example: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(3); // 540f (18s)

  const upgradePhase = frame >= 180;
  const badDim = interpolate(frame, [175, 210], [1, 0.48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arrowSpring = useSpring(180);
  const codeSpring = useSpring(330);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={24} enabled={sfx} />
      <Sfx name="click" at={182} enabled={sfx} />
      <Sfx name="pop" at={245} enabled={sfx} />
      <Sfx name="chime" at={335} enabled={sfx} />

      <Center gap={18}>
        <Chip color={upgradePhase ? C.green : C.red} mono>
          {upgradePhase ? "STRUCTURED PROMPT EXAMPLE" : "GENERIC PROMPT PROBLEM"}
        </Chip>

        {/* Generic Prompt Card */}
        <Card
          delay={12}
          color={C.red}
          tilt={4}
          style={{
            width: 860,
            opacity: badDim,
            padding: "18px 24px",
            border: `2px solid ${C.red}88`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontFamily: PE_MONO, fontWeight: 700, fontSize: 20, color: C.red }}>
              ✕ GENERIC PROMPT (সাধারণ)
            </span>
            <span style={{ fontFamily: PE_MONO, fontSize: 18, color: C.muted }}>LOW CLARITY</span>
          </div>
          <div
            style={{
              fontFamily: PE_MONO,
              fontSize: 28,
              fontWeight: 700,
              color: C.text,
              background: "rgba(0,0,0,0.45)",
              padding: "14px 18px",
              borderRadius: 14,
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            &quot;Explain JavaScript&quot;
          </div>
        </Card>

        {/* Upgrade Arrow */}
        <div
          style={{
            opacity: arrowSpring,
            transform: `scale(${0.7 + 0.3 * arrowSpring})`,
            fontFamily: PE_MONO,
            fontWeight: 700,
            fontSize: 22,
            color: C.amber,
            letterSpacing: 2,
          }}
        >
          ↓ UPGRADE WITH STRUCTURE ↓
        </div>

        {/* Structured Prompt Console */}
        <ConsoleFrame
          color={C.green}
          label="STRUCTURED PROMPT"
          rightLabel="HIGH PRECISION"
          delay={188}
          style={{ width: 860 }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Chip color={C.cyan} delay={205} mono size={20}>
                ROLE: Senior JS Developer
              </Chip>
              <Chip color={C.violet} delay={240} mono size={20}>
                AUDIENCE: Beginner (সহজ বাংলায়)
              </Chip>
              <Chip color={C.amber} delay={280} mono size={20}>
                OUTPUT: Practical Code Example
              </Chip>
            </div>

            <div
              style={{
                fontFamily: PE_BANGLA,
                fontWeight: 600,
                fontSize: 25,
                lineHeight: 1.45,
                color: C.text,
                background: "rgba(255,255,255,0.04)",
                padding: "14px 18px",
                borderRadius: 14,
                borderLeft: `4px solid ${C.green}`,
              }}
            >
              &ldquo;একজন Senior JavaScript Developer হিসেবে Beginner-কে সহজ বাংলায় JavaScript বুঝিয়ে দাও এবং Practical Code Example দাও।&rdquo;
            </div>

            {/* Code Output Preview */}
            <div
              style={{
                opacity: codeSpring,
                transform: `translateY(${(1 - codeSpring) * 18}px)`,
                background: "#040712",
                border: `1.5px solid ${C.green}66`,
                borderRadius: 16,
                padding: "14px 18px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: PE_MONO, fontSize: 17, color: C.green, fontWeight: 700 }}>
                  ✓ STRUCTURED RESPONSE
                </span>
                <span style={{ fontFamily: PE_MONO, fontSize: 17, color: C.muted }}>example.js</span>
              </div>
              <pre
                style={{
                  margin: 0,
                  fontFamily: PE_MONO,
                  fontSize: 21,
                  lineHeight: 1.45,
                  color: C.cyan,
                }}
              >
                {`const greet = (name) => {\n  return \`Hello, \${name}!\`;\n};`}
              </pre>
            </div>
          </div>
        </ConsoleFrame>
      </Center>
    </SceneShell>
  );
};

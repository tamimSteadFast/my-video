import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, HE_BANGLA, HE_DISPLAY, HE_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Center, Chip, HarnessFrame, SceneShell, useProgress, useSpring } from "../ui";

const FILES = [
  { name: "src/auth.ts", status: "HALLUCINATED API", failAt: 185 },
  { name: "src/database.ts", status: "BROKEN BUILD", failAt: 215 },
  { name: "src/routes.ts", status: "LOST CONTEXT", failAt: 245 },
  { name: "tests/e2e.test.ts", status: "NO VERIFICATION", failAt: 275 },
];

export const S01CodingAgentHook: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const d = sceneDur(1);

  const isFailing = frame > 175;
  const shake =
    frame > 180 && frame < 290
      ? Math.sin(frame * 1.9) * interpolate(frame, [180, 290], [6, 0], { extrapolateRight: "clamp" })
      : 0;

  const reliability = Math.round(
    interpolate(frame, [20, 130, 175, 290], [0, 92, 92, 24], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const meterColor = reliability > 60 ? C.green : reliability > 40 ? C.amber : C.red;
  const buildFill = useProgress(20, 130);
  const verdictSpring = useSpring(315, { damping: 12, stiffness: 135, mass: 0.9 });

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={22} enabled={sfx} />
      <Sfx name="click" at={185} enabled={sfx} />
      <Sfx name="click" at={245} enabled={sfx} />
      <Sfx name="riser" at={285} enabled={sfx} />
      <Sfx name="chime" at={318} enabled={sfx} />

      <Center gap={24}>
        <Chip color={isFailing ? C.red : C.cyan} mono>
          {isFailing ? "RAW AI MODEL ONLY" : "AI CODING AGENT"}
        </Chip>

        <div style={{ transform: `translateX(${shake}px)` }}>
          <HarnessFrame
            color={isFailing ? C.red : C.cyan}
            label="AGENT WORKSPACE • PROJECT BUILD"
            rightLabel={isFailing ? "UNRELIABLE ✕" : "GENERATING..."}
            rightColor={isFailing ? C.red : C.green}
            delay={6}
          >
            {/* Top AI Model Core bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 18px",
                borderRadius: 16,
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${C.border}`,
                marginBottom: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${C.amber}, ${C.cyan})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                  }}
                >
                  ⚡
                </div>
                <div>
                  <div style={{ fontFamily: HE_DISPLAY, fontWeight: 700, fontSize: 28, color: C.text }}>
                    Powerful AI Model
                  </div>
                  <div style={{ fontFamily: HE_MONO, fontSize: 18, color: C.muted }}>
                    Full Software Project Task
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: HE_MONO, fontWeight: 700, fontSize: 32, color: meterColor }}>
                  {reliability}%
                </div>
                <div style={{ fontFamily: HE_MONO, fontSize: 16, color: C.muted }}>RELIABILITY</div>
              </div>
            </div>

            {/* Reliability bar */}
            <div
              style={{
                height: 12,
                borderRadius: 999,
                background: "rgba(255,255,255,0.08)",
                overflow: "hidden",
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  width: `${reliability}%`,
                  height: "100%",
                  borderRadius: 999,
                  background: meterColor,
                  boxShadow: `0 0 18px ${meterColor}`,
                }}
              />
            </div>

            {/* Project files list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {FILES.map((file, i) => {
                const rowSpring = useSpring(25 + i * 18);
                const failed = frame >= file.failAt;
                const badgeSpring = useSpring(file.failAt);
                return (
                  <div
                    key={file.name}
                    style={{
                      opacity: rowSpring,
                      transform: `translateY(${(1 - rowSpring) * 20}px)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "14px 18px",
                      borderRadius: 14,
                      background: failed ? "rgba(251,113,133,0.14)" : "rgba(34,211,238,0.08)",
                      border: `1.5px solid ${failed ? C.red : `${C.cyan}44`}`,
                    }}
                  >
                    <span style={{ fontFamily: HE_MONO, fontSize: 24, fontWeight: 700, color: C.text }}>
                      {failed ? "✕" : "📄"} {file.name}
                    </span>
                    {failed ? (
                      <span
                        style={{
                          opacity: badgeSpring,
                          transform: `scale(${0.75 + 0.25 * badgeSpring})`,
                          fontFamily: HE_MONO,
                          fontSize: 18,
                          fontWeight: 700,
                          color: C.red,
                          padding: "4px 12px",
                          borderRadius: 999,
                          background: "rgba(251,113,133,0.18)",
                          border: `1.5px solid ${C.red}`,
                        }}
                      >
                        {file.status}
                      </span>
                    ) : (
                      <div
                        style={{
                          width: 140,
                          height: 10,
                          borderRadius: 999,
                          background: "rgba(255,255,255,0.1)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${Math.min(100, buildFill * 120 - i * 10)}%`,
                            height: "100%",
                            background: C.cyan,
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </HarnessFrame>
        </div>

        {/* Kinetic Verdict */}
        <div
          style={{
            opacity: verdictSpring,
            transform: `scale(${0.72 + 0.28 * verdictSpring})`,
            textAlign: "center",
            marginTop: 6,
          }}
        >
          <div
            style={{
              fontFamily: HE_DISPLAY,
              fontWeight: 800,
              fontSize: 64,
              color: C.amber,
              letterSpacing: 1,
              textShadow: `0 0 42px ${C.amber}77`,
            }}
          >
            NOT THAT SIMPLE
          </div>
          <div
            style={{
              fontFamily: HE_BANGLA,
              fontWeight: 700,
              fontSize: 34,
              color: C.text,
              marginTop: 6,
            }}
          >
            শুধু Model একাই Reliable নয়!
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

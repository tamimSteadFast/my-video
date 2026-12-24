import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RA30_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  CodeWindow,
  DevBadge,
  FlowConnector,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S04WeatherApiObservation: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(4); // 176 frames (5.86s)

  // Exact audio beats:
  // 0.00 - 2.15s (f0..65): "এরপর Weather API Call করবে,"
  // 2.15 - 3.72s (f65..112): "Result পর্যবেক্ষণ করবে"
  // 3.72 - 5.86s (f112..176): "এবং পাওয়া Data বিশ্লেষণ করবে।"
  const apiProgress = interpolate(frame, [10, 56], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const apiDone = frame >= 56;
  const showObs = frame >= 63;
  const showAnalyze = frame >= 112;

  const obsS = springAt(frame, fps, 64, SNAPPY);
  const analyzeS = springAt(frame, fps, 113, PUNCH);

  return (
    <SceneShell duration={dur} direction="zoom">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={16} enabled={sfx} />
      <Sfx name="pop" at={64} enabled={sfx} />
      <Sfx name="chime" at={113} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <DevBadge label="ACTION + OBSERVATION" accent={C.purple} delay={0} />

        {/* Step 1: ACTION — Weather API Call (0.00s - 2.15s) */}
        <CodeWindow
          filename="weather_api.ts"
          statusLabel={apiDone ? "200 OK" : "CALLING..."}
          statusColor={apiDone ? C.green : C.purple}
          accent={C.purple}
          delay={3}
        >
          <div
            style={{
              fontFamily: RA30_MONO,
              fontSize: 34,
              fontWeight: 700,
              lineHeight: 1.4,
              color: C.text,
            }}
          >
            <span style={{ color: C.purple }}>GET</span>{" "}
            <span style={{ color: C.cyan }}>/weather?city=Dhaka</span>
          </div>
          {/* Animated network bar */}
          <div
            style={{
              height: 10,
              borderRadius: 999,
              background: "rgba(255,255,255,0.10)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${apiProgress}%`,
                height: "100%",
                background: apiDone
                  ? C.green
                  : `linear-gradient(90deg, ${C.purple}, ${C.cyan})`,
                boxShadow: `0 0 14px ${apiDone ? C.green : C.cyan}`,
              }}
            />
          </div>
        </CodeWindow>

        {/* Step 2: OBSERVATION — Live JSON Result (2.15s - 3.72s) */}
        {showObs && (
          <>
            <FlowConnector
              height={40}
              color={C.cyan}
              fromFrame={58}
              label="OBSERVE RESULT"
            />
            <div
              style={{
                opacity: obsS,
                transform: `translateY(${(1 - obsS) * 18}px)`,
              }}
            >
              <CodeWindow
                filename="response.json"
                statusLabel="LIVE RESULT"
                statusColor={C.cyan}
                accent={C.cyan}
                delay={63}
              >
                <div
                  style={{
                    fontFamily: RA30_MONO,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.45,
                    color: C.text,
                  }}
                >
                  {"{"}
                  <br />
                  {"  "}
                  <span style={{ color: C.muted }}>&quot;temp&quot;:</span>{" "}
                  <span style={{ color: C.cyan }}>&quot;29°C&quot;</span>,
                  <br />
                  {"  "}
                  <span style={{ color: C.muted }}>&quot;sky&quot;:</span>{" "}
                  <span style={{ color: C.purple }}>&quot;Clear&quot;</span>
                  <br />
                  {"}"}
                </div>
              </CodeWindow>
            </div>
          </>
        )}

        {/* Step 3: ANALYZE — Verified Answer (3.72s - 5.86s) */}
        {showAnalyze && (
          <div
            style={{
              opacity: analyzeS,
              transform: `scale(${0.9 + analyzeS * 0.1})`,
              marginTop: 4,
            }}
          >
            <Card accent={C.green} delay={112} highlighted>
              <div
                style={{
                  fontFamily: RA30_MONO,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: C.green,
                  marginBottom: 8,
                }}
              >
                ✓ DATA ANALYZED
              </div>
              <div
                style={{
                  fontFamily: RA30_MONO,
                  fontSize: 36,
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                Dhaka: <span style={{ color: C.cyan }}>29°C</span> • Clear Sky
              </div>
            </Card>
          </div>
        )}
      </div>
    </SceneShell>
  );
};

import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RA30_DISPLAY, RA30_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  DevBadge,
  FlowConnector,
  PUNCH,
  SceneShell,
  SNAPPY,
  springAt,
} from "../ui";

export const S02ReActReveal: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(2); // 213 frames (7.08s)

  // Exact audio beats:
  // 0.00 - 2.33s (f0..70): "ReAct মানে Reason and Act।"
  // 2.33 - 4.33s (f70..130): "এখানে AI চিন্তা করে,"
  // 4.33 - 7.08s (f130..213): "প্রয়োজন অনুযায়ী External Tools ব্যবহার করে।"
  const titleS = springAt(frame, fps, 4, PUNCH);
  const reasonActive = frame >= 68 && frame < 130;
  const actActive = frame >= 130;

  const toolChip1 = springAt(frame, fps, 140, SNAPPY);
  const toolChip2 = springAt(frame, fps, 156, SNAPPY);
  const toolChip3 = springAt(frame, fps, 172, SNAPPY);

  const pulseWidth = interpolate(
    (frame - 70) % 36,
    [0, 18, 35],
    [40, 100, 55],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <SceneShell duration={dur} direction="left">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="chime" at={10} enabled={sfx} />
      <Sfx name="pop" at={68} enabled={sfx} />
      <Sfx name="pop" at={130} enabled={sfx} />
      <Sfx name="click" at={156} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <DevBadge label="REACT FRAMEWORK" accent={C.cyan} delay={0} />

        {/* Kinetic ReAct = Reason + Act Split Header */}
        <div
          style={{
            opacity: titleS,
            transform: `scale(${0.92 + titleS * 0.08})`,
            padding: "22px 24px",
            borderRadius: 26,
            background:
              "linear-gradient(135deg, rgba(10, 20, 48, 0.94), rgba(24, 12, 52, 0.94))",
            border: `2px solid ${C.cyan}88`,
            boxShadow: `0 0 36px ${C.cyan}2A, 0 18px 46px rgba(0,0,0,0.6)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: RA30_DISPLAY,
              fontWeight: 800,
              fontSize: 78,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            <span
              style={{
                color: C.cyan,
                textShadow: `0 0 28px ${C.cyan}88`,
              }}
            >
              Re
            </span>
            <span
              style={{
                color: C.purple,
                textShadow: `0 0 28px ${C.purple}88`,
              }}
            >
              Act
            </span>
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: RA30_MONO,
              fontSize: 34,
              fontWeight: 700,
              color: C.text,
            }}
          >
            <span style={{ color: C.cyan }}>Reason</span>{" "}
            <span style={{ color: C.muted }}>+</span>{" "}
            <span style={{ color: C.purple }}>Act</span>
          </div>
        </div>

        {/* Step 1: REASON Card — lights up at 2.33s ("এখানে AI চিন্তা করে,") */}
        <Card accent={C.cyan} delay={24} highlighted={reasonActive}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontFamily: RA30_MONO,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 2,
                color: C.cyan,
              }}
            >
              01 // REASON
            </span>
            <span
              style={{
                fontFamily: RA30_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: reasonActive ? C.bg : C.cyan,
                background: reasonActive ? C.cyan : `${C.cyan}22`,
                padding: "4px 14px",
                borderRadius: 999,
              }}
            >
              {reasonActive ? "THINKING..." : "PLAN"}
            </span>
          </div>
          <div
            style={{
              fontFamily: RA30_MONO,
              fontSize: 34,
              fontWeight: 700,
              color: C.text,
              lineHeight: 1.35,
            }}
          >
            AI thinks step-by-step
          </div>
          {frame >= 68 && (
            <div
              style={{
                marginTop: 14,
                height: 8,
                borderRadius: 999,
                background: "rgba(255,255,255,0.10)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${reasonActive ? pulseWidth : 100}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${C.cyan}, ${C.purple})`,
                  boxShadow: `0 0 12px ${C.cyan}`,
                }}
              />
            </div>
          )}
        </Card>

        <FlowConnector
          height={48}
          color={actActive ? C.purple : C.cyan}
          fromFrame={122}
          label="DECIDE TOOL"
        />

        {/* Step 2: ACT Card — lights up at 4.33s ("প্রয়োজন অনুযায়ী External Tools ব্যবহার করে।") */}
        <Card accent={C.purple} delay={36} highlighted={actActive}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontFamily: RA30_MONO,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 2,
                color: C.purple,
              }}
            >
              02 // ACT
            </span>
            <span
              style={{
                fontFamily: RA30_MONO,
                fontSize: 18,
                fontWeight: 700,
                color: actActive ? C.bg : C.purple,
                background: actActive ? C.purple : `${C.purple}22`,
                padding: "4px 14px",
                borderRadius: 999,
              }}
            >
              EXTERNAL TOOLS
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 6,
            }}
          >
            {[
              { label: "REST API", s: toolChip1, color: C.cyan },
              { label: "Terminal", s: toolChip2, color: C.purple },
              { label: "Database", s: toolChip3, color: C.cyan },
            ].map((chip) => (
              <span
                key={chip.label}
                style={{
                  opacity: actActive ? Math.max(0.2, chip.s) : 0.45,
                  transform: `scale(${actActive ? 0.9 + chip.s * 0.1 : 0.96})`,
                  fontFamily: RA30_MONO,
                  fontSize: 30,
                  fontWeight: 700,
                  color: C.text,
                  padding: "10px 20px",
                  borderRadius: 16,
                  background: `${chip.color}22`,
                  border: `1.5px solid ${chip.color}99`,
                }}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

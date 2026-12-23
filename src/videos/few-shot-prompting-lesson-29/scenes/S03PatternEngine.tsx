import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, FS29_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  DevBadge,
  FlowConnector,
  PUNCH,
  SceneShell,
  SectionTitle,
  springAt,
} from "../ui";

export const S03PatternEngine: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(3);

  // Beat 1 (0 - 1.8s = f0..54): Examples Input -> Output
  // Beat 2 (1.8 - 4.12s = f54..124): AI Pattern Engine locks pattern
  // Beat 3 (4.12 - 6.35s = f124..191): New Input -> Accurate Response
  const stage1 = frame < 54;
  const stage2 = frame >= 54 && frame < 124;
  const stage3 = frame >= 124;

  const spin = frame * 2.2;
  const lockSpring = springAt(frame, fps, 72, PUNCH);
  const respSpring = springAt(frame, fps, 132, PUNCH);

  return (
    <SceneShell duration={dur} direction="up">
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={54} enabled={sfx} />
      <Sfx name="chime" at={124} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <DevBadge label="HOW AI LEARNS" accent={C.purple} delay={0} />
        <SectionTitle size={50} delay={2}>
          Input → Output <span style={{ color: C.cyan }}>Pattern</span>
        </SectionTitle>

        {/* Stage 1: Examples */}
        <Card
          accent={C.cyan}
          delay={6}
          highlighted={stage1}
          style={{ marginTop: 8 }}
        >
          <div
            style={{
              fontFamily: FS29_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: C.cyan,
              letterSpacing: 1.5,
              marginBottom: 10,
            }}
          >
            01 • EXAMPLES GIVEN
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: FS29_MONO,
              fontSize: 35,
              fontWeight: 700,
              color: C.text,
            }}
          >
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                background: `${C.cyan}1E`,
                border: `1.5px solid ${C.cyan}66`,
              }}
            >
              Input A
            </span>
            <span style={{ color: C.cyan }}>→</span>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                background: `${C.purple}24`,
                border: `1.5px solid ${C.purple}77`,
              }}
            >
              Output A
            </span>
          </div>
        </Card>

        <FlowConnector
          height={50}
          color={C.cyan}
          fromFrame={44}
          label="DETECT PATTERN"
        />

        {/* Stage 2: AI Pattern Engine */}
        <Card accent={C.purple} delay={52} highlighted={stage2}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <svg width={88} height={88} viewBox="0 0 88 88">
              <circle
                cx={44}
                cy={44}
                r={36}
                fill="none"
                stroke={`${C.purple}44`}
                strokeWidth={4}
              />
              <circle
                cx={44}
                cy={44}
                r={36}
                fill="none"
                stroke={C.cyan}
                strokeWidth={4}
                strokeDasharray="60 166"
                transform={`rotate(${spin} 44 44)`}
              />
              <circle
                cx={44}
                cy={44}
                r={22}
                fill={`${C.purple}33`}
                stroke={C.purple}
                strokeWidth={2.5}
              />
              <text
                x={44}
                y={51}
                textAnchor="middle"
                fill={C.text}
                fontSize={22}
                fontWeight={800}
                fontFamily={FS29_MONO}
              >
                AI
              </text>
            </svg>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: FS29_MONO,
                  fontSize: 20,
                  fontWeight: 700,
                  color: C.purple,
                  letterSpacing: 1.5,
                  marginBottom: 6,
                }}
              >
                02 • PATTERN ENGINE
              </div>
              <div
                style={{
                  fontFamily: FS29_MONO,
                  fontSize: 34,
                  fontWeight: 700,
                  color: C.text,
                  opacity: 0.4 + lockSpring * 0.6,
                }}
              >
                Pattern Locked ✓
              </div>
            </div>
          </div>
        </Card>

        <FlowConnector
          height={50}
          color={C.purple}
          fromFrame={114}
          label="NEW INPUT"
        />

        {/* Stage 3: New Input -> Accurate Response */}
        <Card accent={C.cyan} delay={122} highlighted={stage3}>
          <div
            style={{
              fontFamily: FS29_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: C.cyan,
              letterSpacing: 1.5,
              marginBottom: 10,
            }}
          >
            03 • NEW RESPONSE
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: FS29_MONO,
              fontSize: 35,
              fontWeight: 700,
              transform: `scale(${0.92 + respSpring * 0.08})`,
            }}
          >
            <span style={{ color: C.muted }}>New Input</span>
            <span style={{ color: C.cyan }}>→</span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 12,
                background: `${C.cyan}26`,
                border: `2px solid ${C.cyan}`,
                color: C.cyan,
                boxShadow: `0 0 24px ${C.cyan}44`,
              }}
            >
              Response ✓
            </span>
          </div>
        </Card>
      </div>
    </SceneShell>
  );
};

import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, CP26_DISPLAY, CP26_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import { Badge, SceneShell, SNAPPY, springAt, Title } from "../ui";

const LAYERS = [
  {
    step: "LAYER 01",
    name: "Input Validation",
    detail: "Sanitize & filter user prompts before LLM",
    color: C.cyan,
    delay: 175,
  },
  {
    step: "LAYER 02",
    name: "Output Validation",
    detail: "Schema, JSON & policy checks on response",
    color: C.amber,
    delay: 220,
  },
  {
    step: "LAYER 03",
    name: "Guardrails",
    detail: "Safety, toxicity & hallucination shields",
    color: C.violet,
    delay: 265,
  },
  {
    step: "LAYER 04",
    name: "Server-side Business Rules",
    detail: "Hard-coded backend authority & permissions",
    color: C.green,
    delay: 310,
  },
];

export const S07ProductionSecurityLayers: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = sceneDur(7);

  const warnSpring = springAt(frame, fps, 20, SNAPPY);

  return (
    <SceneShell duration={dur}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="click" at={20} enabled={sfx} />
      <Sfx name="pop" at={175} enabled={sfx} />
      <Sfx name="pop" at={220} enabled={sfx} />
      <Sfx name="pop" at={265} enabled={sfx} />
      <Sfx name="chime" at={310} enabled={sfx} />

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Badge color={C.red} delay={2}>
          PRODUCTION REALITY
        </Badge>

        <Title size={48} delay={6}>
          Prompts Alone Are{" "}
          <span style={{ color: C.red }}>Not Enough</span>
        </Title>

        {/* Caution Callout */}
        <div
          style={{
            padding: "18px 22px",
            borderRadius: 20,
            background: "rgba(251,113,133,0.14)",
            border: `1.5px solid ${C.red}77`,
            opacity: warnSpring,
            transform: `scale(${0.95 + warnSpring * 0.05})`,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span style={{ fontSize: 32 }}>⚠️</span>
          <div
            style={{
              fontFamily: CP26_MONO,
              fontSize: 20,
              fontWeight: 700,
              color: C.text,
              lineHeight: 1.35,
            }}
          >
            Prompt Constraint ≠ 100% Secure or Accurate
          </div>
        </div>

        {/* 4-Layer Defense Stack */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            marginTop: 6,
          }}
        >
          {LAYERS.map((layer) => {
            const s = springAt(frame, fps, layer.delay, SNAPPY);
            return (
              <div
                key={layer.name}
                style={{
                  padding: "18px 22px",
                  borderRadius: 20,
                  background: C.card,
                  borderLeft: `6px solid ${layer.color}`,
                  borderTop: `1px solid ${layer.color}44`,
                  borderRight: `1px solid ${layer.color}44`,
                  borderBottom: `1px solid ${layer.color}44`,
                  opacity: s,
                  transform: `translateY(${(1 - s) * 24}px)`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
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
                      fontFamily: CP26_DISPLAY,
                      fontWeight: 800,
                      fontSize: 27,
                      color: C.text,
                    }}
                  >
                    {layer.name}
                  </span>
                  <span
                    style={{
                      fontFamily: CP26_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      color: layer.color,
                    }}
                  >
                    {layer.step}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: CP26_MONO,
                    fontSize: 18,
                    color: C.muted,
                  }}
                >
                  {layer.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};

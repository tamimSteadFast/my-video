import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { C, INF24_DISPLAY, INF24_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  Center,
  Chip,
  EngineFrame,
  Label,
  SceneShell,
  Title,
  springAt,
  useProgress,
  useSpring,
} from "../ui";

const CODE_LINES = [
  { text: "from fastapi import FastAPI", color: C.cyan, at: 245 },
  { text: "from vllm import LLM, SamplingParams", color: C.amber, at: 270 },
  { text: "", color: C.muted, at: 285 },
  { text: 'app = FastAPI(title="LLM Inference API")', color: C.text, at: 295 },
  { text: 'llm = LLM(model="Qwen/Qwen2.5-7B")', color: C.violet, at: 320 },
  { text: "", color: C.muted, at: 335 },
  { text: '@app.post("/v1/generate")', color: C.green, at: 345 },
  { text: "def generate(prompt: str):", color: C.text, at: 370 },
  { text: "    return llm.generate(prompt)", color: C.green, at: 392 },
];

const NEXT_STACK = [
  { label: "Python", color: C.blue, at: 235 },
  { label: "FastAPI", color: C.green, at: 265 },
  { label: "vLLM", color: C.cyan, at: 295 },
  { label: "Docker", color: C.amber, at: 325 },
];

export const S08CareerOutro: React.FC<{ sfx: boolean }> = ({ sfx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(8);

  const skillBar = useProgress(45, 195);
  const outroSp = useSpring(415);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={55} enabled={sfx} />
      <Sfx name="riser" at={210} enabled={sfx} />
      <Sfx name="click" at={240} enabled={sfx} />
      <Sfx name="click" at={295} enabled={sfx} />
      <Sfx name="chime" at={420} enabled={sfx} />

      <Center gap={18}>
        <Label color={C.green} delay={0}>
          AI ENGINEER ROADMAP
        </Label>
        <Title size={58} delay={6}>
          Build <span style={{ color: C.green }}>Production-Ready</span> AI
        </Title>

        {/* AI Engineer Evolution Card (0..225f) */}
        <Card
          delay={28}
          color={C.green}
          tilt={4}
          style={{
            width: 860,
            padding: "18px 24px",
            border: `2px solid ${C.green}`,
            boxShadow: `0 0 38px ${C.green}28`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 17,
                  color: C.green,
                  fontWeight: 700,
                }}
              >
                CAREER UPGRADE
              </div>
              <div
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 30,
                  color: C.text,
                }}
              >
                Prototype → Production AI System
              </div>
            </div>
            <Chip color={C.green} mono size={17}>
              READY ✓
            </Chip>
          </div>
          <div
            style={{
              height: 12,
              borderRadius: 999,
              background: "rgba(255,255,255,0.1)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${skillBar * 100}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${C.cyan}, ${C.green}, ${C.amber})`,
              }}
            />
          </div>
        </Card>

        {/* Next Project Blueprint: Real-World LLM Inference API (225..505f) */}
        <EngineFrame
          color={C.cyan}
          label="NEXT BUILD • LLM INFERENCE API"
          rightLabel="DOCKERIZED"
          rightColor={C.amber}
          delay={215}
        >
          {/* Stack Badges */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              marginBottom: 16,
              flexWrap: "wrap",
            }}
          >
            {NEXT_STACK.map((item) => {
              const sp = springAt(frame, fps, item.at);
              return (
                <span
                  key={item.label}
                  style={{
                    opacity: sp,
                    transform: `scale(${0.7 + 0.3 * sp})`,
                    padding: "8px 18px",
                    borderRadius: 999,
                    background: `${item.color}22`,
                    border: `2px solid ${item.color}`,
                    color: item.color,
                    fontFamily: INF24_MONO,
                    fontWeight: 700,
                    fontSize: 21,
                  }}
                >
                  {item.label}
                </span>
              );
            })}
          </div>

          {/* Code Visual */}
          <div
            style={{
              padding: "16px 20px",
              borderRadius: 16,
              background: "rgba(4, 8, 20, 0.85)",
              border: `1px solid ${C.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {CODE_LINES.map((line, i) => {
              const sp = springAt(frame, fps, line.at);
              return (
                <div
                  key={i}
                  style={{
                    opacity: line.text ? sp : 1,
                    transform: `translateX(${(1 - sp) * 18}px)`,
                    fontFamily: INF24_MONO,
                    fontSize: 22,
                    fontWeight: 600,
                    color: line.color,
                    whiteSpace: "pre",
                    lineHeight: 1.38,
                    minHeight: line.text ? undefined : 10,
                  }}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        </EngineFrame>

        {/* Closing Branded Sign-off */}
        <div
          style={{
            opacity: outroSp,
            transform: `scale(${0.84 + 0.16 * outroSp})`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: INF24_DISPLAY,
              fontWeight: 800,
              fontSize: 32,
              color: C.amber,
              textShadow: `0 0 32px ${C.amber}66`,
            }}
          >
            NEXT GOAL: REAL-WORLD LLM INFERENCE API
          </div>
          <div
            style={{
              fontFamily: INF24_MONO,
              fontWeight: 700,
              fontSize: 20,
              color: C.cyan,
              letterSpacing: 3,
              marginTop: 6,
            }}
          >
            LESSON 24 • INFERENCE ENGINEERING
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

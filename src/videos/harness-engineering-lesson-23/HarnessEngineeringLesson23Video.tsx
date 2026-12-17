import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  HE_AUDIO,
  HE_BANGLA,
  HE_FPS,
  HE_MONO,
  HE_SAFE,
  HE_SCENES,
  HE_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type HarnessEngineeringLesson23Props,
} from "./config";
import { Background } from "./ui";
import { S01CodingAgentHook } from "./scenes/S01CodingAgentHook";
import { S02HarnessIntro } from "./scenes/S02HarnessIntro";
import { S03AgentLoop } from "./scenes/S03AgentLoop";
import { S04ToolDefinitions } from "./scenes/S04ToolDefinitions";
import { S05ContextMemory } from "./scenes/S05ContextMemory";
import { S06SecurityGuardrails } from "./scenes/S06SecurityGuardrails";
import { S07FeedbackMechanism } from "./scenes/S07FeedbackMechanism";
import { S08AuthAgentExample } from "./scenes/S08AuthAgentExample";
import { S09HarnessTakeaway } from "./scenes/S09HarnessTakeaway";
import { S10Outro } from "./scenes/S10Outro";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / HE_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: HE_SAFE.top - 52,
        left: HE_SAFE.left,
        right: HE_SAFE.right,
        zIndex: 82,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: HE_MONO,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: 3,
            color: C.cyan,
          }}
        >
          LESSON 23 • HARNESS ENGINEERING
        </span>
        <span style={{ fontFamily: HE_MONO, fontSize: 20, color: C.muted }}>
          {Math.round(pct)}%
        </span>
      </div>
      <div
        style={{
          height: 5,
          borderRadius: 999,
          background: "rgba(255,255,255,0.12)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${C.cyan}, ${C.amber})`,
            boxShadow: `0 0 12px ${C.cyan}`,
          }}
        />
      </div>
    </div>
  );
};

const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene =
    HE_SCENES.find((s) => t >= s.startSec && t < s.endSec) ?? HE_SCENES[HE_SCENES.length - 1];
  const totalChars = scene.cues.reduce((a, c) => a + c.length, 0);
  const localProgress = Math.max(
    0,
    Math.min(1, (t - scene.startSec) / (scene.endSec - scene.startSec))
  );
  let acc = 0;
  let cue = scene.cues[scene.cues.length - 1];
  for (const c of scene.cues) {
    acc += c.length / totalChars;
    if (localProgress < acc) {
      cue = c;
      break;
    }
  }
  return (
    <div
      style={{
        position: "absolute",
        left: HE_SAFE.left,
        right: HE_SAFE.right,
        bottom: HE_SAFE.bottom,
        padding: "16px 24px",
        borderRadius: 20,
        background: "rgba(0,0,0,0.78)",
        backdropFilter: "blur(10px)",
        border: `1.5px solid ${C.border}`,
        fontFamily: HE_BANGLA,
        fontWeight: 600,
        fontSize: 32,
        lineHeight: 1.42,
        color: C.text,
        textAlign: "center",
        zIndex: 85,
        boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
      }}
    >
      {cue}
    </div>
  );
};

const SafeGuides: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: HE_SAFE.top,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: HE_SAFE.bottom,
        background: "rgba(244,63,94,0.18)",
      }}
    />
  </AbsoluteFill>
);

export const HarnessEngineeringLesson23Video: React.FC<HarnessEngineeringLesson23Props> = ({
  hasVoiceover,
  hasSfx,
  showSubtitles,
  showSafeZoneGuides,
}) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01CodingAgentHook],
    [2, S02HarnessIntro],
    [3, S03AgentLoop],
    [4, S04ToolDefinitions],
    [5, S05ContextMemory],
    [6, S06SecurityGuardrails],
    [7, S07FeedbackMechanism],
    [8, S08AuthAgentExample],
    [9, S09HarnessTakeaway],
    [10, S10Outro],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: HE_BANGLA }}>
      <Background />
      {hasVoiceover ? <Html5Audio src={staticFile(HE_AUDIO)} volume={1} /> : null}
      {scenes.map(([id, Comp]) => (
        <Sequence
          key={id}
          from={sceneFrom(id)}
          durationInFrames={sceneDur(id)}
          name={`Scene ${id}`}
        >
          <Comp sfx={hasSfx} />
        </Sequence>
      ))}
      <TopBar />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 80,
          background: "radial-gradient(ellipse at center, transparent 58%, rgba(2,4,14,0.7) 100%)",
        }}
      />
      {showSubtitles ? <Subtitles /> : null}
      {showSafeZoneGuides ? <SafeGuides /> : null}
    </AbsoluteFill>
  );
};

export { HE_FPS };

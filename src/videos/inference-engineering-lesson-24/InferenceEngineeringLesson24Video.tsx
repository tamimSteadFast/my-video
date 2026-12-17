import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  C,
  INF24_AUDIO,
  INF24_BANGLA,
  INF24_FPS,
  INF24_MONO,
  INF24_SAFE,
  INF24_SCENES,
  INF24_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type InferenceEngineeringLesson24Props,
} from "./config";
import { Background } from "./ui";
import { S01ScaleHook } from "./scenes/S01ScaleHook";
import { S02DefinitionGoals } from "./scenes/S02DefinitionGoals";
import { S03TrainingVsInference } from "./scenes/S03TrainingVsInference";
import { S04GpuOptimization } from "./scenes/S04GpuOptimization";
import { S05OptimizationTrio } from "./scenes/S05OptimizationTrio";
import { S06ServingKubernetes } from "./scenes/S06ServingKubernetes";
import { S07MetricsObservability } from "./scenes/S07MetricsObservability";
import { S08CareerOutro } from "./scenes/S08CareerOutro";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / INF24_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: INF24_SAFE.top - 52,
        left: INF24_SAFE.left,
        right: INF24_SAFE.right,
        zIndex: 82,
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
            fontFamily: INF24_MONO,
            fontWeight: 700,
            fontSize: 21,
            letterSpacing: 3,
            color: C.cyan,
          }}
        >
          LESSON 24 • INFERENCE ENGINEERING
        </span>
        <span style={{ fontFamily: INF24_MONO, fontSize: 20, color: C.muted }}>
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
    INF24_SCENES.find((s) => t >= s.startSec && t < s.endSec) ??
    INF24_SCENES[INF24_SCENES.length - 1];
  const localT = Math.max(0, t - scene.startSec);
  const activeCue =
    scene.cues.find((c) => localT >= c.fromSec && localT < c.toSec) ??
    scene.cues[scene.cues.length - 1];

  return (
    <div
      style={{
        position: "absolute",
        left: INF24_SAFE.left,
        right: INF24_SAFE.right,
        bottom: INF24_SAFE.bottom,
        padding: "16px 24px",
        borderRadius: 20,
        background: "rgba(4, 8, 22, 0.84)",
        backdropFilter: "blur(12px)",
        border: `1.5px solid rgba(34, 211, 238, 0.28)`,
        fontFamily: INF24_BANGLA,
        fontWeight: 600,
        fontSize: 32,
        lineHeight: 1.44,
        color: C.text,
        textAlign: "center",
        zIndex: 85,
        boxShadow: "0 14px 36px rgba(0,0,0,0.58)",
      }}
    >
      {activeCue.text}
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
        height: INF24_SAFE.top,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: INF24_SAFE.bottom,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: INF24_SAFE.top,
        bottom: INF24_SAFE.bottom,
        right: 0,
        width: INF24_SAFE.right,
        background: "rgba(244,63,94,0.14)",
      }}
    />
  </AbsoluteFill>
);

export const InferenceEngineeringLesson24Video: React.FC<
  InferenceEngineeringLesson24Props
> = ({ hasVoiceover, hasSfx, showSubtitles, showSafeZoneGuides }) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01ScaleHook],
    [2, S02DefinitionGoals],
    [3, S03TrainingVsInference],
    [4, S04GpuOptimization],
    [5, S05OptimizationTrio],
    [6, S06ServingKubernetes],
    [7, S07MetricsObservability],
    [8, S08CareerOutro],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: INF24_BANGLA }}>
      <Background />
      {hasVoiceover ? (
        <Html5Audio src={staticFile(INF24_AUDIO)} volume={1} />
      ) : null}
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
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(2,4,14,0.72) 100%)",
        }}
      />
      {showSubtitles ? <Subtitles /> : null}
      {showSafeZoneGuides ? <SafeGuides /> : null}
    </AbsoluteFill>
  );
};

export { INF24_FPS };

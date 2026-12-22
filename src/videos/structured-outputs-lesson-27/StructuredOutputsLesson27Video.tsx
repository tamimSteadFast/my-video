import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  C,
  SO27_AUDIO,
  SO27_BANGLA,
  SO27_FPS,
  SO27_MONO,
  SO27_SAFE,
  SO27_SCENES,
  SO27_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type StructuredOutputsLesson27Props,
} from "./config";
import { Background } from "./ui";
import { S01InconsistentAiProblem } from "./scenes/S01InconsistentAiProblem";
import { S02StructuredOutputsReveal } from "./scenes/S02StructuredOutputsReveal";
import { S03NaturalVsMachineFormat } from "./scenes/S03NaturalVsMachineFormat";
import { S04IphoneBudgetDemo } from "./scenes/S04IphoneBudgetDemo";
import { S05ThreeStepWorkflow } from "./scenes/S05ThreeStepWorkflow";
import { S06ProductionEnforcement } from "./scenes/S06ProductionEnforcement";
import { S07RealWorldUseCases } from "./scenes/S07RealWorldUseCases";
import { S08AiEngineerOutro } from "./scenes/S08AiEngineerOutro";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / SO27_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: SO27_SAFE.top - 52,
        left: SO27_SAFE.left,
        right: SO27_SAFE.right,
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
            fontFamily: SO27_MONO,
            fontWeight: 700,
            fontSize: 21,
            letterSpacing: 2.4,
            color: C.cyan,
          }}
        >
          LESSON 27 • STRUCTURED OUTPUTS
        </span>
        <span style={{ fontFamily: SO27_MONO, fontSize: 20, color: C.muted }}>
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
    SO27_SCENES.find((s) => t >= s.startSec && t < s.endSec) ??
    SO27_SCENES[SO27_SCENES.length - 1];
  const localT = Math.max(0, t - scene.startSec);
  const activeCue =
    scene.cues.find((c) => localT >= c.fromSec && localT < c.toSec) ??
    scene.cues[scene.cues.length - 1];

  const cueAge = Math.max(0, localT - activeCue.fromSec);
  const cueOpacity = interpolate(cueAge, [0, 0.16], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cueLift = interpolate(cueAge, [0, 0.16], [6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: SO27_SAFE.left,
        right: SO27_SAFE.right,
        bottom: SO27_SAFE.bottom,
        padding: "16px 20px",
        borderRadius: 20,
        background: "rgba(4, 8, 22, 0.88)",
        backdropFilter: "blur(12px)",
        border: `1.5px solid rgba(34, 211, 238, 0.34)`,
        fontFamily: SO27_BANGLA,
        fontWeight: 600,
        fontSize: 30,
        lineHeight: 1.44,
        color: C.text,
        textAlign: "center",
        zIndex: 85,
        boxShadow: "0 14px 36px rgba(0,0,0,0.62)",
      }}
    >
      <div
        style={{
          opacity: cueOpacity,
          transform: `translateY(${cueLift}px)`,
        }}
      >
        {activeCue.text}
      </div>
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
        height: SO27_SAFE.top,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: SO27_SAFE.bottom,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: SO27_SAFE.top,
        bottom: SO27_SAFE.bottom,
        right: 0,
        width: SO27_SAFE.right,
        background: "rgba(244,63,94,0.14)",
      }}
    />
  </AbsoluteFill>
);

export const StructuredOutputsLesson27Video: React.FC<
  StructuredOutputsLesson27Props
> = ({ hasVoiceover, hasSfx, showSubtitles, showSafeZoneGuides }) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01InconsistentAiProblem],
    [2, S02StructuredOutputsReveal],
    [3, S03NaturalVsMachineFormat],
    [4, S04IphoneBudgetDemo],
    [5, S05ThreeStepWorkflow],
    [6, S06ProductionEnforcement],
    [7, S07RealWorldUseCases],
    [8, S08AiEngineerOutro],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: SO27_BANGLA }}>
      <Background />
      {hasVoiceover ? (
        <Html5Audio src={staticFile(SO27_AUDIO)} volume={1} />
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

export { SO27_FPS };

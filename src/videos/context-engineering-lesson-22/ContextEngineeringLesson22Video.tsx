import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  CE_BANGLA,
  CE_FPS,
  CE_MONO,
  CE_SAFE,
  CE_SCENES,
  CE_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type ContextEngineeringLesson22Props,
} from "./config";
import { Background } from "./ui";
import { S01Hook } from "./scenes/S01Hook";
import { S02Sources } from "./scenes/S02Sources";
import { S03Builder } from "./scenes/S03Builder";
import { S04Selection } from "./scenes/S04Selection";
import { S05LlmGeneration } from "./scenes/S05LlmGeneration";
import { S06Evaluation } from "./scenes/S06Evaluation";
import { S07PipelineMindset } from "./scenes/S07PipelineMindset";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / CE_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: CE_SAFE.top - 52,
        left: CE_SAFE.left,
        right: CE_SAFE.right,
        zIndex: 82,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: CE_MONO,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: 3,
            color: C.amber,
          }}
        >
          LESSON 22 • CONTEXT ENGINEERING
        </span>
        <span style={{ fontFamily: CE_MONO, fontSize: 20, color: C.muted }}>{Math.round(pct)}%</span>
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
            boxShadow: `0 0 12px ${C.amber}`,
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
  const scene = CE_SCENES.find((s) => t >= s.startSec && t < s.endSec) ?? CE_SCENES[CE_SCENES.length - 1];
  const total = scene.cues.reduce((a, c) => a + c.length, 0);
  const local = Math.max(0, Math.min(1, (t - scene.startSec) / (scene.endSec - scene.startSec)));
  let acc = 0;
  let cue = scene.cues[scene.cues.length - 1];
  for (const c of scene.cues) {
    acc += c.length / total;
    if (local < acc) {
      cue = c;
      break;
    }
  }
  return (
    <div
      style={{
        position: "absolute",
        left: CE_SAFE.left,
        right: CE_SAFE.right,
        bottom: CE_SAFE.bottom,
        padding: "16px 24px",
        borderRadius: 20,
        background: "rgba(0,0,0,0.84)",
        backdropFilter: "blur(10px)",
        border: `1.5px solid ${C.border}`,
        fontFamily: CE_BANGLA,
        fontWeight: 600,
        fontSize: 31,
        lineHeight: 1.42,
        color: C.text,
        textAlign: "center",
        zIndex: 85,
      }}
    >
      {cue}
    </div>
  );
};

const SafeGuides: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{ position: "absolute", top: 0, left: 0, right: 0, height: CE_SAFE.top, background: "rgba(244,63,94,0.18)" }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: CE_SAFE.bottom,
        background: "rgba(244,63,94,0.18)",
      }}
    />
  </AbsoluteFill>
);

export const ContextEngineeringLesson22Video: React.FC<ContextEngineeringLesson22Props> = ({
  hasVoiceover,
  hasSfx,
  showSubtitles,
  showSafeZoneGuides,
}) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01Hook],
    [2, S02Sources],
    [3, S03Builder],
    [4, S04Selection],
    [5, S05LlmGeneration],
    [6, S06Evaluation],
    [7, S07PipelineMindset],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: CE_BANGLA }}>
      <Background />
      {scenes.map(([id, Comp]) => {
        const sc = CE_SCENES[id - 1];
        return (
          <Sequence key={id} from={sceneFrom(id)} durationInFrames={sceneDur(id)} name={`Scene ${id}`}>
            {hasVoiceover ? <Html5Audio src={staticFile(sc.audioFile)} volume={1} /> : null}
            <Comp sfx={hasSfx} />
          </Sequence>
        );
      })}
      <TopBar />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 80,
          background: "radial-gradient(ellipse at center, transparent 58%, rgba(2,4,14,0.72) 100%)",
        }}
      />
      {showSubtitles ? <Subtitles /> : null}
      {showSafeZoneGuides ? <SafeGuides /> : null}
    </AbsoluteFill>
  );
};

export { CE_FPS };

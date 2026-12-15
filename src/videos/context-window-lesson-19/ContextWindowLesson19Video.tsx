import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  CW_AUDIO,
  CW_BANGLA,
  CW_FPS,
  CW_MONO,
  CW_SAFE,
  CW_SCENES,
  CW_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type ContextWindowLesson19Props,
} from "./config";
import { Background } from "./ui";
import { S01Hook } from "./scenes/S01Hook";
import { S02Definition } from "./scenes/S02Definition";
import { S03Anatomy128K } from "./scenes/S03Anatomy128K";
import { S04TokenExplainer } from "./scenes/S04TokenExplainer";
import { S05BigVsSmart } from "./scenes/S05BigVsSmart";
import { S06Management } from "./scenes/S06Management";
import { S07Outro } from "./scenes/S07Outro";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / CW_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: CW_SAFE.top - 52,
        left: CW_SAFE.left,
        right: CW_SAFE.right,
        zIndex: 82,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: CW_MONO,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: 3,
            color: C.cyan,
          }}
        >
          LESSON 19 • CONTEXT WINDOW
        </span>
        <span style={{ fontFamily: CW_MONO, fontSize: 20, color: C.muted }}>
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
  const scene = CW_SCENES.find((s) => t >= s.startSec && t < s.endSec) ?? CW_SCENES[CW_SCENES.length - 1];
  const total = scene.cues.reduce((a, c) => a + c.length, 0);
  const local = (t - scene.startSec) / (scene.endSec - scene.startSec);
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
        left: CW_SAFE.left,
        right: CW_SAFE.right,
        bottom: CW_SAFE.bottom,
        padding: "16px 24px",
        borderRadius: 20,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(10px)",
        border: `1.5px solid ${C.border}`,
        fontFamily: CW_BANGLA,
        fontWeight: 600,
        fontSize: 32,
        lineHeight: 1.4,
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
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: CW_SAFE.top, background: "rgba(244,63,94,0.18)" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: CW_SAFE.bottom, background: "rgba(244,63,94,0.18)" }} />
  </AbsoluteFill>
);

export const ContextWindowLesson19Video: React.FC<ContextWindowLesson19Props> = ({
  hasVoiceover,
  hasSfx,
  showSubtitles,
  showSafeZoneGuides,
}) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01Hook],
    [2, S02Definition],
    [3, S03Anatomy128K],
    [4, S04TokenExplainer],
    [5, S05BigVsSmart],
    [6, S06Management],
    [7, S07Outro],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: CW_BANGLA }}>
      <Background />
      {hasVoiceover ? <Html5Audio src={staticFile(CW_AUDIO)} volume={1} /> : null}
      {scenes.map(([id, Comp]) => (
        <Sequence key={id} from={sceneFrom(id)} durationInFrames={sceneDur(id)} name={`Scene ${id}`}>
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

export { CW_FPS };

import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  C,
  PE_BANGLA,
  PE_FPS,
  PE_MONO,
  PE_SAFE,
  PE_SCENES,
  PE_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type PromptEngineeringLesson21Props,
} from "./config";
import { Background } from "./ui";
import { S01Hook } from "./scenes/S01Hook";
import { S02Definition } from "./scenes/S02Definition";
import { S03Example } from "./scenes/S03Example";
import { S04Pillars } from "./scenes/S04Pillars";
import { S05Techniques } from "./scenes/S05Techniques";
import { S06Application } from "./scenes/S06Application";
import { S07Mindset } from "./scenes/S07Mindset";
import { S08Outro } from "./scenes/S08Outro";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / PE_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: PE_SAFE.top - 52,
        left: PE_SAFE.left,
        right: PE_SAFE.right,
        zIndex: 82,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span
          style={{
            fontFamily: PE_MONO,
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: 3,
            color: C.amber,
          }}
        >
          LESSON 21 • PROMPT ENGINEERING
        </span>
        <span style={{ fontFamily: PE_MONO, fontSize: 20, color: C.muted }}>{Math.round(pct)}%</span>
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
  const scene = PE_SCENES.find((s) => t >= s.startSec && t < s.endSec) ?? PE_SCENES[PE_SCENES.length - 1];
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
        left: PE_SAFE.left,
        right: PE_SAFE.right,
        bottom: PE_SAFE.bottom,
        padding: "16px 24px",
        borderRadius: 20,
        background: "rgba(0,0,0,0.82)",
        backdropFilter: "blur(10px)",
        border: `1.5px solid ${C.border}`,
        fontFamily: PE_BANGLA,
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
      style={{ position: "absolute", top: 0, left: 0, right: 0, height: PE_SAFE.top, background: "rgba(244,63,94,0.18)" }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: PE_SAFE.bottom,
        background: "rgba(244,63,94,0.18)",
      }}
    />
  </AbsoluteFill>
);

export const PromptEngineeringLesson21Video: React.FC<PromptEngineeringLesson21Props> = ({
  hasVoiceover,
  hasSfx,
  showSubtitles,
  showSafeZoneGuides,
}) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01Hook],
    [2, S02Definition],
    [3, S03Example],
    [4, S04Pillars],
    [5, S05Techniques],
    [6, S06Application],
    [7, S07Mindset],
    [8, S08Outro],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: PE_BANGLA }}>
      <Background />
      {scenes.map(([id, Comp]) => {
        const sc = PE_SCENES[id - 1];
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

export { PE_FPS };

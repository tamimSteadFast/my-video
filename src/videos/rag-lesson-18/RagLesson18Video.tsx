import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, RAG_AUDIO, RAG_BANGLA, RAG_FPS, RAG_SAFE, RAG_SCENES, sceneDur, sceneFrom, type RagLesson18Props } from "./config";
import { Background } from "./ui";
import { S01Hook } from "./scenes/S01Hook";
import { S02Definition } from "./scenes/S02Definition";
import { S03Indexing } from "./scenes/S03Indexing";
import { S04Embedding } from "./scenes/S04Embedding";
import { S05Retrieval } from "./scenes/S05Retrieval";
import { S06Generation } from "./scenes/S06Generation";
import { S07Stack } from "./scenes/S07Stack";
import { S08UseCases } from "./scenes/S08UseCases";
import { S09Challenge } from "./scenes/S09Challenge";

const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const scene = RAG_SCENES.find((s) => t >= s.startSec && t < s.endSec) ?? RAG_SCENES[0];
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
    <div style={{ position: "absolute", left: RAG_SAFE.left, right: RAG_SAFE.right, bottom: RAG_SAFE.bottom, padding: "16px 24px", borderRadius: 20, background: "rgba(0,0,0,0.75)", backdropFilter: "blur(10px)", border: `1.5px solid ${C.border}`, fontFamily: RAG_BANGLA, fontWeight: 600, fontSize: 32, lineHeight: 1.4, color: C.text, textAlign: "center", zIndex: 85 }}>
      {cue}
    </div>
  );
};

const SafeGuides: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: RAG_SAFE.top, background: "rgba(244,63,94,0.18)" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: RAG_SAFE.bottom, background: "rgba(244,63,94,0.18)" }} />
  </AbsoluteFill>
);

export const RagLesson18Video: React.FC<RagLesson18Props> = ({ hasVoiceover, hasSfx, showSubtitles, showSafeZoneGuides }) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01Hook], [2, S02Definition], [3, S03Indexing], [4, S04Embedding], [5, S05Retrieval],
    [6, S06Generation], [7, S07Stack], [8, S08UseCases], [9, S09Challenge],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: RAG_BANGLA }}>
      <Background />
      {hasVoiceover ? <Html5Audio src={staticFile(RAG_AUDIO)} volume={1} /> : null}
      {scenes.map(([id, Comp]) => (
        <Sequence key={id} from={sceneFrom(id)} durationInFrames={sceneDur(id)} name={`Scene ${id}`}>
          <Comp sfx={hasSfx} />
        </Sequence>
      ))}
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 80, background: "radial-gradient(ellipse at center, transparent 58%, rgba(2,4,14,0.7) 100%)" }} />
      {showSubtitles ? <Subtitles /> : null}
      {showSafeZoneGuides ? <SafeGuides /> : null}
    </AbsoluteFill>
  );
};
export { RAG_FPS };

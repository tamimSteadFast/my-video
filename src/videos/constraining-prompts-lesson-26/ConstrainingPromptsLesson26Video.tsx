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
  CP26_AUDIO,
  CP26_BANGLA,
  CP26_FPS,
  CP26_MONO,
  CP26_SAFE,
  CP26_SCENES,
  CP26_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type ConstrainingPromptsLesson26Props,
} from "./config";
import { Background } from "./ui";
import { S01UnconstrainedVsConstrained } from "./scenes/S01UnconstrainedVsConstrained";
import { S02RulesBoundariesLimits } from "./scenes/S02RulesBoundariesLimits";
import { S03EcommerceScopeConstraint } from "./scenes/S03EcommerceScopeConstraint";
import { S04SixConstraintTypes } from "./scenes/S04SixConstraintTypes";
import { S05SystemPromptDemo } from "./scenes/S05SystemPromptDemo";
import { S06RealWorldApplications } from "./scenes/S06RealWorldApplications";
import { S07ProductionSecurityLayers } from "./scenes/S07ProductionSecurityLayers";
import { S08ReliableAiOutro } from "./scenes/S08ReliableAiOutro";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / CP26_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: CP26_SAFE.top - 52,
        left: CP26_SAFE.left,
        right: CP26_SAFE.right,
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
            fontFamily: CP26_MONO,
            fontWeight: 700,
            fontSize: 21,
            letterSpacing: 2.4,
            color: C.cyan,
          }}
        >
          LESSON 26 • CONSTRAINING PROMPTS
        </span>
        <span style={{ fontFamily: CP26_MONO, fontSize: 20, color: C.muted }}>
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
    CP26_SCENES.find((s) => t >= s.startSec && t < s.endSec) ??
    CP26_SCENES[CP26_SCENES.length - 1];
  const localT = Math.max(0, t - scene.startSec);
  const activeCue =
    scene.cues.find((c) => localT >= c.fromSec && localT < c.toSec) ??
    scene.cues[scene.cues.length - 1];

  return (
    <div
      style={{
        position: "absolute",
        left: CP26_SAFE.left,
        right: CP26_SAFE.right,
        bottom: CP26_SAFE.bottom,
        padding: "16px 24px",
        borderRadius: 20,
        background: "rgba(4, 8, 22, 0.86)",
        backdropFilter: "blur(12px)",
        border: `1.5px solid rgba(34, 211, 238, 0.30)`,
        fontFamily: CP26_BANGLA,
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
        height: CP26_SAFE.top,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: CP26_SAFE.bottom,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: CP26_SAFE.top,
        bottom: CP26_SAFE.bottom,
        right: 0,
        width: CP26_SAFE.right,
        background: "rgba(244,63,94,0.14)",
      }}
    />
  </AbsoluteFill>
);

export const ConstrainingPromptsLesson26Video: React.FC<
  ConstrainingPromptsLesson26Props
> = ({ hasVoiceover, hasSfx, showSubtitles, showSafeZoneGuides }) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01UnconstrainedVsConstrained],
    [2, S02RulesBoundariesLimits],
    [3, S03EcommerceScopeConstraint],
    [4, S04SixConstraintTypes],
    [5, S05SystemPromptDemo],
    [6, S06RealWorldApplications],
    [7, S07ProductionSecurityLayers],
    [8, S08ReliableAiOutro],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: CP26_BANGLA }}>
      <Background />
      {hasVoiceover ? (
        <Html5Audio src={staticFile(CP26_AUDIO)} volume={1} />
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

export { CP26_FPS };

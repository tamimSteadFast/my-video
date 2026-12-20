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
  RB25_AUDIO,
  RB25_BANGLA,
  RB25_FPS,
  RB25_MONO,
  RB25_SAFE,
  RB25_SCENES,
  RB25_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type RoleBehaviorLesson25Props,
} from "./config";
import { Background } from "./ui";
import { S01OneModelManyRoles } from "./scenes/S01OneModelManyRoles";
import { S02WhatIsRoleBehavior } from "./scenes/S02WhatIsRoleBehavior";
import { S03RoleDefinition } from "./scenes/S03RoleDefinition";
import { S04PersonalityTone } from "./scenes/S04PersonalityTone";
import { S05BehaviorRules } from "./scenes/S05BehaviorRules";
import { S06EduPlatformExample } from "./scenes/S06EduPlatformExample";
import { S07BackendApiFlow } from "./scenes/S07BackendApiFlow";
import { S08ProductionGuardrails } from "./scenes/S08ProductionGuardrails";
import { S09TakeawaysOutro } from "./scenes/S09TakeawaysOutro";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / RB25_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: RB25_SAFE.top - 52,
        left: RB25_SAFE.left,
        right: RB25_SAFE.right,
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
            fontFamily: RB25_MONO,
            fontWeight: 700,
            fontSize: 21,
            letterSpacing: 2.6,
            color: C.cyan,
          }}
        >
          LESSON 25 • ROLE &amp; BEHAVIOR
        </span>
        <span style={{ fontFamily: RB25_MONO, fontSize: 20, color: C.muted }}>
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
    RB25_SCENES.find((s) => t >= s.startSec && t < s.endSec) ??
    RB25_SCENES[RB25_SCENES.length - 1];
  const localT = Math.max(0, t - scene.startSec);
  const activeCue =
    scene.cues.find((c) => localT >= c.fromSec && localT < c.toSec) ??
    scene.cues[scene.cues.length - 1];

  return (
    <div
      style={{
        position: "absolute",
        left: RB25_SAFE.left,
        right: RB25_SAFE.right,
        bottom: RB25_SAFE.bottom,
        padding: "16px 24px",
        borderRadius: 20,
        background: "rgba(4, 8, 22, 0.86)",
        backdropFilter: "blur(12px)",
        border: `1.5px solid rgba(34, 211, 238, 0.30)`,
        fontFamily: RB25_BANGLA,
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
        height: RB25_SAFE.top,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: RB25_SAFE.bottom,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: RB25_SAFE.top,
        bottom: RB25_SAFE.bottom,
        right: 0,
        width: RB25_SAFE.right,
        background: "rgba(244,63,94,0.14)",
      }}
    />
  </AbsoluteFill>
);

export const RoleBehaviorLesson25Video: React.FC<RoleBehaviorLesson25Props> = ({
  hasVoiceover,
  hasSfx,
  showSubtitles,
  showSafeZoneGuides,
}) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01OneModelManyRoles],
    [2, S02WhatIsRoleBehavior],
    [3, S03RoleDefinition],
    [4, S04PersonalityTone],
    [5, S05BehaviorRules],
    [6, S06EduPlatformExample],
    [7, S07BackendApiFlow],
    [8, S08ProductionGuardrails],
    [9, S09TakeawaysOutro],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: RB25_BANGLA }}>
      <Background />
      {hasVoiceover ? (
        <Html5Audio src={staticFile(RB25_AUDIO)} volume={1} />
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

export { RB25_FPS };

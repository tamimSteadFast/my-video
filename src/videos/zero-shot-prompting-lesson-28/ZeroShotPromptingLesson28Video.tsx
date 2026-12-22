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
  ZS28_AUDIO,
  ZS28_BANGLA,
  ZS28_FPS,
  ZS28_MONO,
  ZS28_SAFE,
  ZS28_SCENES,
  ZS28_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type ZeroShotPromptingLesson28Props,
} from "./config";
import { Background } from "./ui";
import { S01ZeroShotHook } from "./scenes/S01ZeroShotHook";
import { S02ZeroShotDefinition } from "./scenes/S02ZeroShotDefinition";
import { S03SentimentDemo } from "./scenes/S03SentimentDemo";
import { S04PretrainingHowItWorks } from "./scenes/S04PretrainingHowItWorks";
import { S05ZeroVsFewShot } from "./scenes/S05ZeroVsFewShot";
import { S06UseCasesBento } from "./scenes/S06UseCasesBento";
import { S07TakeawayAndNext } from "./scenes/S07TakeawayAndNext";

const TopBar: React.FC = () => {
  const frame = useCurrentFrame();
  const pct = Math.min(100, (frame / ZS28_TOTAL_FRAMES) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: ZS28_SAFE.top - 52,
        left: ZS28_SAFE.left,
        right: ZS28_SAFE.right,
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
            fontFamily: ZS28_MONO,
            fontWeight: 700,
            fontSize: 21,
            letterSpacing: 2.2,
            color: C.cyan,
          }}
        >
          LESSON 28 • ZERO-SHOT PROMPTING
        </span>
        <span style={{ fontFamily: ZS28_MONO, fontSize: 20, color: C.muted }}>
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
    ZS28_SCENES.find((s) => t >= s.startSec && t < s.endSec) ??
    ZS28_SCENES[ZS28_SCENES.length - 1];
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
        left: ZS28_SAFE.left,
        right: ZS28_SAFE.right,
        bottom: ZS28_SAFE.bottom,
        padding: "16px 20px",
        borderRadius: 20,
        background: "rgba(4, 8, 22, 0.88)",
        backdropFilter: "blur(12px)",
        border: `1.5px solid rgba(34, 211, 238, 0.34)`,
        fontFamily: ZS28_BANGLA,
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
        height: ZS28_SAFE.top,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: ZS28_SAFE.bottom,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: ZS28_SAFE.top,
        bottom: ZS28_SAFE.bottom,
        right: 0,
        width: ZS28_SAFE.right,
        background: "rgba(244,63,94,0.14)",
      }}
    />
  </AbsoluteFill>
);

export const ZeroShotPromptingLesson28Video: React.FC<
  ZeroShotPromptingLesson28Props
> = ({ hasVoiceover, hasSfx, showSubtitles, showSafeZoneGuides }) => {
  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01ZeroShotHook],
    [2, S02ZeroShotDefinition],
    [3, S03SentimentDemo],
    [4, S04PretrainingHowItWorks],
    [5, S05ZeroVsFewShot],
    [6, S06UseCasesBento],
    [7, S07TakeawayAndNext],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: ZS28_BANGLA }}>
      <Background />
      {hasVoiceover ? (
        <Html5Audio src={staticFile(ZS28_AUDIO)} volume={1} />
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

export { ZS28_FPS };

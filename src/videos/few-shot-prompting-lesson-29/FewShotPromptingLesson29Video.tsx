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
  FS29_AUDIO,
  FS29_BANGLA,
  FS29_BGM,
  FS29_FPS,
  FS29_SAFE,
  FS29_SCENES,
  FS29_TOTAL_FRAMES,
  sceneDur,
  sceneFrom,
  type FewShotPromptingLesson29Props,
} from "./config";
import { BrandLogo, StudioBackdrop } from "./ui";
import { S01HookOpenLoop } from "./scenes/S01HookOpenLoop";
import { S02FewShotReveal } from "./scenes/S02FewShotReveal";
import { S03PatternEngine } from "./scenes/S03PatternEngine";
import { S04FeedbackExamples } from "./scenes/S04FeedbackExamples";
import { S05LiveInference } from "./scenes/S05LiveInference";
import { S06ConsistencyAndLoop } from "./scenes/S06ConsistencyAndLoop";

/**
 * Burned-in Bangla karaoke captions:
 * - Verbatim SRT text, white bold Hind Siliguri with dark outline/shadow
 * - Max 2 lines, centered, clear of FB bottom 18% UI (bottom: 370px) & right action buttons (right: 136px)
 * - Highlights currently spoken word in neon cyan (#22D3EE) or warning yellow (#FACC15) on hook warning words
 */
const KaraokeSubtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const scene =
    FS29_SCENES.find((s) => t >= s.startSec && t < s.endSec) ??
    FS29_SCENES[FS29_SCENES.length - 1];
  const localT = Math.max(0, t - scene.startSec);
  const activeCue =
    scene.cues.find((c) => localT >= c.fromSec && localT < c.toSec) ??
    scene.cues[scene.cues.length - 1];

  const cueDur = Math.max(0.1, activeCue.toSec - activeCue.fromSec);
  const cueAge = Math.max(0, localT - activeCue.fromSec);
  const progress = Math.min(0.999, cueAge / cueDur);

  // Split verbatim cue text into words weighted by character length for natural speech tracking
  const words = activeCue.text.split(" ");
  const weights = words.map((w) => Math.max(2, w.length));
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  let acc = 0;
  let activeIdx = 0;
  for (let i = 0; i < words.length; i++) {
    acc += weights[i] / totalWeight;
    if (progress <= acc) {
      activeIdx = i;
      break;
    }
  }

  const cueOpacity = interpolate(cueAge, [0, 0.1], [0.55, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cueLift = interpolate(cueAge, [0, 0.1], [5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Hide captions in the final 0.35s loop-back transition so Frame 1237 matches Frame 0 cleanly
  const endLoopFade = interpolate(
    frame,
    [FS29_TOTAL_FRAMES - 12, FS29_TOTAL_FRAMES - 2],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        left: FS29_SAFE.left,
        right: FS29_SAFE.right,
        bottom: FS29_SAFE.bottom,
        zIndex: 86,
        display: "flex",
        justifyContent: "center",
        opacity: cueOpacity * endLoopFade,
        transform: `translateY(${cueLift}px)`,
      }}
    >
      <div
        style={{
          padding: "14px 22px",
          borderRadius: 20,
          background: "rgba(4, 8, 22, 0.86)",
          backdropFilter: "blur(10px)",
          border: "1.5px solid rgba(34, 211, 238, 0.32)",
          boxShadow: "0 14px 36px rgba(0,0,0,0.72)",
          fontFamily: FS29_BANGLA,
          fontWeight: 700,
          fontSize: 33,
          lineHeight: 1.38,
          textAlign: "center",
          color: C.text,
          maxWidth: "100%",
          textShadow:
            "0 3px 10px rgba(0,0,0,0.95), 0 0 2px rgba(0,0,0,1)",
        }}
      >
        {words.map((word, idx) => {
          const isCurrent = idx === activeIdx;
          const isWarn = activeCue.warnWords?.includes(word) ?? false;
          const highlightColor = isWarn ? C.yellow : C.cyan;

          return (
            <React.Fragment key={`${idx}-${word}`}>
              <span
                style={{
                  color: isCurrent ? highlightColor : C.text,
                  textShadow: isCurrent
                    ? `0 0 18px ${highlightColor}88, 0 3px 10px rgba(0,0,0,0.95)`
                    : "0 3px 10px rgba(0,0,0,0.95)",
                }}
              >
                {word}
              </span>
              {idx < words.length - 1 ? " " : ""}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const SafeGuides: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 95 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 192,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 346,
        background: "rgba(244,63,94,0.18)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: 192,
        bottom: 346,
        right: 0,
        width: 136,
        background: "rgba(244,63,94,0.14)",
      }}
    />
  </AbsoluteFill>
);

export const FewShotPromptingLesson29Video: React.FC<
  FewShotPromptingLesson29Props
> = ({ hasVoiceover, hasBgm, hasSfx, showSubtitles, showSafeZoneGuides }) => {
  const frame = useCurrentFrame();

  // Dynamic developer character backdrop visibility:
  // Prominent on Frame 0 (0.66) for immediate human connection + smoothly returns to 0.66
  // in the last 0.6s of Scene 6 so Facebook Reels replays loop seamlessly!
  const s1End = sceneFrom(2);
  const heroVisibility =
    frame < s1End
      ? interpolate(frame, [0, 14, s1End - 12, s1End], [0.66, 0.56, 0.52, 0.28], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : frame >= FS29_TOTAL_FRAMES - 24
        ? interpolate(
            frame,
            [FS29_TOTAL_FRAMES - 24, FS29_TOTAL_FRAMES - 1],
            [0.32, 0.66],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          )
        : 0.26;

  // Subtle progress bar at very bottom edge above FB UI
  const progressPct = Math.min(100, (frame / FS29_TOTAL_FRAMES) * 100);

  const scenes: [number, React.FC<{ sfx: boolean }>][] = [
    [1, S01HookOpenLoop],
    [2, S02FewShotReveal],
    [3, S03PatternEngine],
    [4, S04FeedbackExamples],
    [5, S05LiveInference],
    [6, S06ConsistencyAndLoop],
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, fontFamily: FS29_BANGLA }}>
      <StudioBackdrop heroVisibility={heroVisibility} />

      {/* Original uncut Bangla narration */}
      {hasVoiceover ? (
        <Html5Audio src={staticFile(FS29_AUDIO)} volume={1.0} />
      ) : null}

      {/* Low, ducked dark-tech ambient underscore */}
      {hasBgm ? (
        <Html5Audio
          src={staticFile(FS29_BGM)}
          volume={(f) => {
            const fadeOut = interpolate(
              f,
              [FS29_TOTAL_FRAMES - 24, FS29_TOTAL_FRAMES],
              [1, 0.25],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return 0.14 * fadeOut;
          }}
        />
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

      {/* Subtle corner branding: AI শিখি (no lesson number) */}
      <BrandLogo />

      {/* Thin neon progress indicator tucked neatly under logo bar */}
      <div
        style={{
          position: "absolute",
          top: 184,
          left: FS29_SAFE.left,
          right: FS29_SAFE.right,
          height: 4,
          borderRadius: 999,
          background: "rgba(255,255,255,0.10)",
          overflow: "hidden",
          zIndex: 82,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${C.cyan}, ${C.purple})`,
            boxShadow: `0 0 10px ${C.cyan}`,
          }}
        />
      </div>

      {/* Subtle cinematic vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 78,
          background:
            "radial-gradient(ellipse at center, transparent 56%, rgba(3,5,14,0.72) 100%)",
        }}
      />

      {showSubtitles ? <KaraokeSubtitles /> : null}
      {showSafeZoneGuides ? <SafeGuides /> : null}
    </AbsoluteFill>
  );
};

export { FS29_FPS };

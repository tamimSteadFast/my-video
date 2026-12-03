import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  TOPK_C,
  TOPK_DISPLAY,
  TOPK_MONO,
  TOPK_SAFE_ZONE,
  TOPK_SCENES,
  TOPK_SCENE_STARTS,
  TOPK_TRANSITION_FRAMES,
  getTopKScene,
  type TopKLesson10Props,
} from "./config";
import { TopKStage3D } from "./components/TopKStage3D";
import { Scene01TopKIntro } from "./scenes/Scene01TopKIntro";
import { Scene02PromptPredictions } from "./scenes/Scene02PromptPredictions";
import { Scene03CutoffFilter } from "./scenes/Scene03CutoffFilter";
import { Scene04Normalization } from "./scenes/Scene04Normalization";
import { Scene05RandomSampling } from "./scenes/Scene05RandomSampling";
import { Scene06LowVsHighK } from "./scenes/Scene06LowVsHighK";
import { Scene07TopKVsTopP } from "./scenes/Scene07TopKVsTopP";
import { Scene08OutroTopP } from "./scenes/Scene08OutroTopP";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: TOPK_SAFE_ZONE.top,
        background: "rgba(244, 63, 94, 0.16)",
        borderBottom: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: TOPK_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TOPK_SAFE_ZONE.top,
        bottom: TOPK_SAFE_ZONE.bottom,
        right: 0,
        width: TOPK_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TOPK_SAFE_ZONE.top,
        bottom: TOPK_SAFE_ZONE.bottom,
        left: 0,
        width: TOPK_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TOPK_SAFE_ZONE.top + 10,
        left: TOPK_SAFE_ZONE.left + 12,
        fontFamily: TOPK_MONO,
        fontSize: 16,
        fontWeight: 700,
        color: "#FDA4AF",
      }}
    >
      FACEBOOK / IG REELS SAFE ZONE (9:16)
    </div>
  </AbsoluteFill>
);

const SubtitlesOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  let activeSubtitle = TOPK_SCENES[0].subtitle;
  for (let i = TOPK_SCENES.length - 1; i >= 0; i--) {
    if (frame >= TOPK_SCENE_STARTS[TOPK_SCENES[i].id]) {
      activeSubtitle = TOPK_SCENES[i].subtitle;
      break;
    }
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 85 }}>
      <div
        style={{
          position: "absolute",
          bottom: TOPK_SAFE_ZONE.bottom - 110,
          left: TOPK_SAFE_ZONE.left,
          right: TOPK_SAFE_ZONE.right,
          padding: "14px 22px",
          borderRadius: 16,
          background: "rgba(2, 6, 23, 0.86)",
          border: `1px solid ${TOPK_C.cyan}55`,
          fontFamily: TOPK_DISPLAY,
          fontSize: 22,
          fontWeight: 600,
          lineHeight: 1.38,
          color: TOPK_C.text,
          textAlign: "center",
        }}
      >
        {activeSubtitle}
      </div>
    </AbsoluteFill>
  );
};

export const TopKLesson10Video: React.FC<TopKLesson10Props> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
  showSubtitles = false,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TOPK_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TOPK_C.bg, fontFamily: TOPK_DISPLAY }}>
      {/* Unbroken persistent 3D digital stage with scene-reactive camera & lighting */}
      <TopKStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getTopKScene("scene1").sceneFrames}>
          <Scene01TopKIntro {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopKScene("scene2").sceneFrames}>
          <Scene02PromptPredictions {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopKScene("scene3").sceneFrames}>
          <Scene03CutoffFilter {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopKScene("scene4").sceneFrames}>
          <Scene04Normalization {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopKScene("scene5").sceneFrames}>
          <Scene05RandomSampling {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopKScene("scene6").sceneFrames}>
          <Scene06LowVsHighK {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopKScene("scene7").sceneFrames}>
          <Scene07TopKVsTopP {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopKScene("scene8").sceneFrames}>
          <Scene08OutroTopP {...shared} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle cinematic radial vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(0, 0, 0, 0.72) 100%)",
          zIndex: 80,
        }}
      />

      {showSubtitles ? <SubtitlesOverlay /> : null}
      {showSafeZoneGuides ? <ReelsSafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};

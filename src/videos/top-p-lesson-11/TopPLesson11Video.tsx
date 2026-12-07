import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  TOPP_C,
  TOPP_DISPLAY,
  TOPP_MONO,
  TOPP_SAFE_ZONE,
  TOPP_SCENES,
  TOPP_SCENE_STARTS,
  TOPP_TRANSITION_FRAMES,
  getTopPScene,
  type TopPLesson11Props,
} from "./config";
import { TopPStage3D } from "./components/TopPStage3D";
import { Scene01ChatGptHook } from "./scenes/Scene01ChatGptHook";
import { Scene02NucleusConcept } from "./scenes/Scene02NucleusConcept";
import { Scene03TokenProbabilities } from "./scenes/Scene03TokenProbabilities";
import { Scene04CumulativeThreshold } from "./scenes/Scene04CumulativeThreshold";
import { Scene05DynamicAndNormalize } from "./scenes/Scene05DynamicAndNormalize";
import { Scene06TopKVsTopP } from "./scenes/Scene06TopKVsTopP";
import { Scene07TopPSpectrum } from "./scenes/Scene07TopPSpectrum";
import { Scene08EngineerUseCases } from "./scenes/Scene08EngineerUseCases";
import { Scene09OutroQuestion } from "./scenes/Scene09OutroQuestion";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: TOPP_SAFE_ZONE.top,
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
        height: TOPP_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TOPP_SAFE_ZONE.top,
        bottom: TOPP_SAFE_ZONE.bottom,
        right: 0,
        width: TOPP_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TOPP_SAFE_ZONE.top,
        bottom: TOPP_SAFE_ZONE.bottom,
        left: 0,
        width: TOPP_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TOPP_SAFE_ZONE.top + 10,
        left: TOPP_SAFE_ZONE.left + 12,
        fontFamily: TOPP_MONO,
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
  let activeSubtitle = TOPP_SCENES[0].subtitle;
  for (let i = TOPP_SCENES.length - 1; i >= 0; i--) {
    if (frame >= TOPP_SCENE_STARTS[TOPP_SCENES[i].id]) {
      activeSubtitle = TOPP_SCENES[i].subtitle;
      break;
    }
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 85 }}>
      <div
        style={{
          position: "absolute",
          bottom: TOPP_SAFE_ZONE.bottom - 110,
          left: TOPP_SAFE_ZONE.left,
          right: TOPP_SAFE_ZONE.right,
          padding: "14px 22px",
          borderRadius: 16,
          background: "rgba(3, 6, 22, 0.88)",
          border: `1px solid ${TOPP_C.violet}66`,
          fontFamily: TOPP_DISPLAY,
          fontSize: 22,
          fontWeight: 600,
          lineHeight: 1.38,
          color: TOPP_C.text,
          textAlign: "center",
        }}
      >
        {activeSubtitle}
      </div>
    </AbsoluteFill>
  );
};

export const TopPLesson11Video: React.FC<TopPLesson11Props> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
  showSubtitles = false,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TOPP_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TOPP_C.bg, fontFamily: TOPP_DISPLAY }}>
      {/* Unbroken persistent 3D orbital nucleus stage */}
      <TopPStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene1").sceneFrames}>
          <Scene01ChatGptHook {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene2").sceneFrames}>
          <Scene02NucleusConcept {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene3").sceneFrames}>
          <Scene03TokenProbabilities {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene4").sceneFrames}>
          <Scene04CumulativeThreshold {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene5").sceneFrames}>
          <Scene05DynamicAndNormalize {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene6").sceneFrames}>
          <Scene06TopKVsTopP {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene7").sceneFrames}>
          <Scene07TopPSpectrum {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene8").sceneFrames}>
          <Scene08EngineerUseCases {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTopPScene("scene9").sceneFrames}>
          <Scene09OutroQuestion {...shared} />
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

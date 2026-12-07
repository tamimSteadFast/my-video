import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  TRN_BANGLA,
  TRN_C,
  TRN_DISPLAY,
  TRN_MONO,
  TRN_SAFE_ZONE,
  TRN_SCENES,
  TRN_SCENE_STARTS,
  TRN_TRANSITION_FRAMES,
  getTrnScene,
  type TrainingLesson14Props,
} from "./config";
import { TrainingStage3D } from "./components/TrainingStage3D";
import { Scene01TrainingHook } from "./scenes/Scene01TrainingHook";
import { Scene02ModelNeuralFlow } from "./scenes/Scene02ModelNeuralFlow";
import { Scene03CatDogDataset } from "./scenes/Scene03CatDogDataset";
import { Scene04PredictionAndLoss } from "./scenes/Scene04PredictionAndLoss";
import { Scene05ParameterUpdate } from "./scenes/Scene05ParameterUpdate";
import { Scene06RepeatedTrainingEpoch } from "./scenes/Scene06RepeatedTrainingEpoch";
import { Scene07Generalization } from "./scenes/Scene07Generalization";
import { Scene08EngineerPillars } from "./scenes/Scene08EngineerPillars";
import { Scene09OutroJourney } from "./scenes/Scene09OutroJourney";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: TRN_SAFE_ZONE.top,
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
        height: TRN_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TRN_SAFE_ZONE.top,
        bottom: TRN_SAFE_ZONE.bottom,
        right: 0,
        width: TRN_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TRN_SAFE_ZONE.top,
        bottom: TRN_SAFE_ZONE.bottom,
        left: 0,
        width: TRN_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TRN_SAFE_ZONE.top + 10,
        left: TRN_SAFE_ZONE.left + 12,
        fontFamily: TRN_MONO,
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

  let activeScene = TRN_SCENES[0];
  let sceneStart = 0;
  for (let i = TRN_SCENES.length - 1; i >= 0; i--) {
    const start = TRN_SCENE_STARTS[TRN_SCENES[i].id];
    if (frame >= start) {
      activeScene = TRN_SCENES[i];
      sceneStart = start;
      break;
    }
  }

  const localRatio = Math.min(
    1,
    Math.max(0, (frame - sceneStart) / Math.max(1, activeScene.sceneFrames)),
  );

  let activeCue = activeScene.subtitleCues[0].text;
  for (let i = activeScene.subtitleCues.length - 1; i >= 0; i--) {
    if (localRatio >= activeScene.subtitleCues[i].startRatio) {
      activeCue = activeScene.subtitleCues[i].text;
      break;
    }
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 85 }}>
      <div
        style={{
          position: "absolute",
          bottom: TRN_SAFE_ZONE.bottom - 122,
          left: TRN_SAFE_ZONE.left,
          right: TRN_SAFE_ZONE.right,
          padding: "14px 22px",
          borderRadius: 18,
          background: "rgba(2, 8, 23, 0.90)",
          border: `1.5px solid ${TRN_C.cyan}77`,
          boxShadow: `0 12px 32px rgba(0, 0, 0, 0.65), 0 0 24px ${TRN_C.cyanGlow}`,
          fontFamily: TRN_BANGLA,
          fontSize: 24,
          fontWeight: 600,
          lineHeight: 1.42,
          color: TRN_C.text,
          textAlign: "center",
        }}
      >
        {activeCue}
      </div>
    </AbsoluteFill>
  );
};

export const TrainingLesson14Video: React.FC<TrainingLesson14Props> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
  showSubtitles = true,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TRN_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TRN_C.bg, fontFamily: TRN_DISPLAY }}>
      {/* Unbroken persistent 3D Dark Navy / Neon Blue / Cyan technology stage */}
      <TrainingStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene1").sceneFrames}>
          <Scene01TrainingHook {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene2").sceneFrames}>
          <Scene02ModelNeuralFlow {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene3").sceneFrames}>
          <Scene03CatDogDataset {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene4").sceneFrames}>
          <Scene04PredictionAndLoss {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene5").sceneFrames}>
          <Scene05ParameterUpdate {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene6").sceneFrames}>
          <Scene06RepeatedTrainingEpoch {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene7").sceneFrames}>
          <Scene07Generalization {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene8").sceneFrames}>
          <Scene08EngineerPillars {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTrnScene("scene9").sceneFrames}>
          <Scene09OutroJourney {...shared} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle cinematic radial vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(1, 4, 13, 0.74) 100%)",
          zIndex: 80,
        }}
      />

      {showSubtitles ? <SubtitlesOverlay /> : null}
      {showSafeZoneGuides ? <ReelsSafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};

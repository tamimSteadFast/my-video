import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  INF_BANGLA,
  INF_C,
  INF_DISPLAY,
  INF_MONO,
  INF_SAFE_ZONE,
  INF_SCENES,
  INF_SCENE_STARTS,
  INF_TRANSITION_FRAMES,
  getInfScene,
  type InferenceLesson15Props,
} from "./config";
import { InferenceStage3D } from "./components/InferenceStage3D";
import { Scene01AutonomousHook } from "./scenes/Scene01AutonomousHook";
import { Scene02InferenceDefinition } from "./scenes/Scene02InferenceDefinition";
import { Scene03TrafficSignTraining } from "./scenes/Scene03TrafficSignTraining";
import { Scene04LivePrediction } from "./scenes/Scene04LivePrediction";
import { Scene05TrainingVsInference } from "./scenes/Scene05TrainingVsInference";
import { Scene06BackendApiFlow } from "./scenes/Scene06BackendApiFlow";
import { Scene07ProductionMetrics } from "./scenes/Scene07ProductionMetrics";
import { Scene08InferenceOutro } from "./scenes/Scene08InferenceOutro";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: INF_SAFE_ZONE.top,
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
        height: INF_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: INF_SAFE_ZONE.top,
        bottom: INF_SAFE_ZONE.bottom,
        right: 0,
        width: INF_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: INF_SAFE_ZONE.top,
        bottom: INF_SAFE_ZONE.bottom,
        left: 0,
        width: INF_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: INF_SAFE_ZONE.top + 10,
        left: INF_SAFE_ZONE.left + 12,
        fontFamily: INF_MONO,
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

  let activeScene = INF_SCENES[0];
  let sceneStart = 0;
  for (let i = INF_SCENES.length - 1; i >= 0; i--) {
    const start = INF_SCENE_STARTS[INF_SCENES[i].id];
    if (frame >= start) {
      activeScene = INF_SCENES[i];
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
          bottom: INF_SAFE_ZONE.bottom - 122,
          left: INF_SAFE_ZONE.left,
          right: INF_SAFE_ZONE.right,
          padding: "14px 22px",
          borderRadius: 18,
          background: "rgba(2, 8, 23, 0.90)",
          border: `1.5px solid ${INF_C.cyan}77`,
          boxShadow: `0 12px 32px rgba(0, 0, 0, 0.65), 0 0 24px ${INF_C.cyanGlow}`,
          fontFamily: INF_BANGLA,
          fontSize: 24,
          fontWeight: 600,
          lineHeight: 1.42,
          color: INF_C.text,
          textAlign: "center",
        }}
      >
        {activeCue}
      </div>
    </AbsoluteFill>
  );
};

export const InferenceLesson15Video: React.FC<InferenceLesson15Props> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
  showSubtitles = true,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: INF_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: INF_C.bg, fontFamily: INF_DISPLAY }}>
      {/* Unbroken persistent 3D technology & sensor stage */}
      <InferenceStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getInfScene("scene1").sceneFrames}>
          <Scene01AutonomousHook {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getInfScene("scene2").sceneFrames}>
          <Scene02InferenceDefinition {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getInfScene("scene3").sceneFrames}>
          <Scene03TrafficSignTraining {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getInfScene("scene4").sceneFrames}>
          <Scene04LivePrediction {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getInfScene("scene5").sceneFrames}>
          <Scene05TrainingVsInference {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getInfScene("scene6").sceneFrames}>
          <Scene06BackendApiFlow {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getInfScene("scene7").sceneFrames}>
          <Scene07ProductionMetrics {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getInfScene("scene8").sceneFrames}>
          <Scene08InferenceOutro {...shared} />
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

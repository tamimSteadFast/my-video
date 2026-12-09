import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  VDB_BANGLA,
  VDB_C,
  VDB_DISPLAY,
  VDB_MONO,
  VDB_SAFE_ZONE,
  VDB_SCENES,
  VDB_SCENE_STARTS,
  VDB_TRANSITION_FRAMES,
  getVdbScene,
  type VectorDbLesson16Props,
} from "./config";
import { VectorDbStage3D } from "./components/VectorDbStage3D";
import { Scene01ChatbotHook } from "./scenes/Scene01ChatbotHook";
import { Scene02VectorDbDefinition } from "./scenes/Scene02VectorDbDefinition";
import { Scene03WhatIsVector } from "./scenes/Scene03WhatIsVector";
import { Scene04SemanticSimilarityDemo } from "./scenes/Scene04SemanticSimilarityDemo";
import { Scene05SimilarityMath } from "./scenes/Scene05SimilarityMath";
import { Scene06AnnIndexing } from "./scenes/Scene06AnnIndexing";
import { Scene07VectorDbEcosystem } from "./scenes/Scene07VectorDbEcosystem";
import { Scene08RagPipeline } from "./scenes/Scene08RagPipeline";
import { Scene09EngineerRoadmap } from "./scenes/Scene09EngineerRoadmap";
import { Scene10JourneyOutro } from "./scenes/Scene10JourneyOutro";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: VDB_SAFE_ZONE.top,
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
        height: VDB_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: VDB_SAFE_ZONE.top,
        bottom: VDB_SAFE_ZONE.bottom,
        right: 0,
        width: VDB_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: VDB_SAFE_ZONE.top,
        bottom: VDB_SAFE_ZONE.bottom,
        left: 0,
        width: VDB_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: VDB_SAFE_ZONE.top + 10,
        left: VDB_SAFE_ZONE.left + 12,
        fontFamily: VDB_MONO,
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

  let activeScene = VDB_SCENES[0];
  let sceneStart = 0;
  for (let i = VDB_SCENES.length - 1; i >= 0; i--) {
    const start = VDB_SCENE_STARTS[VDB_SCENES[i].id];
    if (frame >= start) {
      activeScene = VDB_SCENES[i];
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
          bottom: VDB_SAFE_ZONE.bottom - 122,
          left: VDB_SAFE_ZONE.left,
          right: VDB_SAFE_ZONE.right,
          padding: "14px 22px",
          borderRadius: 18,
          background: "rgba(3, 6, 20, 0.90)",
          border: `1.5px solid ${VDB_C.violetBright}77`,
          boxShadow: `0 12px 32px rgba(0, 0, 0, 0.65), 0 0 24px ${VDB_C.violetGlow}`,
          fontFamily: VDB_BANGLA,
          fontSize: 24,
          fontWeight: 600,
          lineHeight: 1.42,
          color: VDB_C.text,
          textAlign: "center",
        }}
      >
        {activeCue}
      </div>
    </AbsoluteFill>
  );
};

export const VectorDbLesson16Video: React.FC<VectorDbLesson16Props> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
  showSubtitles = true,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: VDB_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: VDB_C.bg, fontFamily: VDB_DISPLAY }}>
      {/* Unbroken persistent 3D vector-space lattice stage */}
      <VectorDbStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene1").sceneFrames}>
          <Scene01ChatbotHook {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene2").sceneFrames}>
          <Scene02VectorDbDefinition {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene3").sceneFrames}>
          <Scene03WhatIsVector {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene4").sceneFrames}>
          <Scene04SemanticSimilarityDemo {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene5").sceneFrames}>
          <Scene05SimilarityMath {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene6").sceneFrames}>
          <Scene06AnnIndexing {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene7").sceneFrames}>
          <Scene07VectorDbEcosystem {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene8").sceneFrames}>
          <Scene08RagPipeline {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene9").sceneFrames}>
          <Scene09EngineerRoadmap {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getVdbScene("scene10").sceneFrames}>
          <Scene10JourneyOutro {...shared} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle cinematic radial vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(2, 4, 14, 0.74) 100%)",
          zIndex: 80,
        }}
      />

      {showSubtitles ? <SubtitlesOverlay /> : null}
      {showSafeZoneGuides ? <ReelsSafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};

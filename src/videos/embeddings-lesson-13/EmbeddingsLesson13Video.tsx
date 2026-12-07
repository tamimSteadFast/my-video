import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  EMB_C,
  EMB_DISPLAY,
  EMB_MONO,
  EMB_SAFE_ZONE,
  EMB_SCENES,
  EMB_SCENE_STARTS,
  EMB_TRANSITION_FRAMES,
  getEmbScene,
  type EmbeddingsLesson13Props,
} from "./config";
import { EmbeddingsStage3D } from "./components/EmbeddingsStage3D";
import { Scene01MeaningHook } from "./scenes/Scene01MeaningHook";
import { Scene02EmbeddingConcept } from "./scenes/Scene02EmbeddingConcept";
import { Scene03KingQueenApple } from "./scenes/Scene03KingQueenApple";
import { Scene04SemanticSpace3D } from "./scenes/Scene04SemanticSpace3D";
import { Scene05VectorDimensions } from "./scenes/Scene05VectorDimensions";
import { Scene06CosineSimilarity } from "./scenes/Scene06CosineSimilarity";
import { Scene07UseCasesAndRag } from "./scenes/Scene07UseCasesAndRag";
import { Scene08RagPipeline } from "./scenes/Scene08RagPipeline";
import { Scene09EngineerStack } from "./scenes/Scene09EngineerStack";
import { Scene10VectorDbOutro } from "./scenes/Scene10VectorDbOutro";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: EMB_SAFE_ZONE.top,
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
        height: EMB_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: EMB_SAFE_ZONE.top,
        bottom: EMB_SAFE_ZONE.bottom,
        right: 0,
        width: EMB_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: EMB_SAFE_ZONE.top,
        bottom: EMB_SAFE_ZONE.bottom,
        left: 0,
        width: EMB_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: EMB_SAFE_ZONE.top + 10,
        left: EMB_SAFE_ZONE.left + 12,
        fontFamily: EMB_MONO,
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
  let activeSubtitle = EMB_SCENES[0].subtitle;
  for (let i = EMB_SCENES.length - 1; i >= 0; i--) {
    if (frame >= EMB_SCENE_STARTS[EMB_SCENES[i].id]) {
      activeSubtitle = EMB_SCENES[i].subtitle;
      break;
    }
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 85 }}>
      <div
        style={{
          position: "absolute",
          bottom: EMB_SAFE_ZONE.bottom - 110,
          left: EMB_SAFE_ZONE.left,
          right: EMB_SAFE_ZONE.right,
          padding: "14px 22px",
          borderRadius: 16,
          background: "rgba(3, 6, 20, 0.90)",
          border: `1px solid ${EMB_C.violet}66`,
          fontFamily: EMB_DISPLAY,
          fontSize: 22,
          fontWeight: 600,
          lineHeight: 1.38,
          color: EMB_C.text,
          textAlign: "center",
        }}
      >
        {activeSubtitle}
      </div>
    </AbsoluteFill>
  );
};

export const EmbeddingsLesson13Video: React.FC<EmbeddingsLesson13Props> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
  showSubtitles = false,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: EMB_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: EMB_C.bg, fontFamily: EMB_DISPLAY }}>
      {/* Unbroken persistent 3D Latent-Space Observatory stage */}
      <EmbeddingsStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene1").sceneFrames}>
          <Scene01MeaningHook {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene2").sceneFrames}>
          <Scene02EmbeddingConcept {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene3").sceneFrames}>
          <Scene03KingQueenApple {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene4").sceneFrames}>
          <Scene04SemanticSpace3D {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene5").sceneFrames}>
          <Scene05VectorDimensions {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene6").sceneFrames}>
          <Scene06CosineSimilarity {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene7").sceneFrames}>
          <Scene07UseCasesAndRag {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene8").sceneFrames}>
          <Scene08RagPipeline {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene9").sceneFrames}>
          <Scene09EngineerStack {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getEmbScene("scene10").sceneFrames}>
          <Scene10VectorDbOutro {...shared} />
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

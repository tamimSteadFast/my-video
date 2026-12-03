import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  SP_C,
  SP_DISPLAY,
  SP_MONO,
  SP_SAFE_ZONE,
  SP_TRANSITION_FRAMES,
  getSpScene,
  type SamplingParamsProps,
} from "./config";
import { NeuralStage3D } from "./components/NeuralStage3D";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Definition } from "./scenes/Scene02Definition";
import { Scene03Probabilities } from "./scenes/Scene03Probabilities";
import { Scene04Temperature } from "./scenes/Scene04Temperature";
import { Scene05TopK } from "./scenes/Scene05TopK";
import { Scene06TopP } from "./scenes/Scene06TopP";
import { Scene07ExtraParams } from "./scenes/Scene07ExtraParams";
import { Scene08Engineering } from "./scenes/Scene08Engineering";
import { Scene09Outro } from "./scenes/Scene09Outro";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    {/* Top Reels UI danger zone */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: SP_SAFE_ZONE.top,
        background: "rgba(244, 63, 94, 0.16)",
        borderBottom: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    {/* Bottom Reels UI danger zone */}
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: SP_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    {/* Right Reels action-rail danger zone */}
    <div
      style={{
        position: "absolute",
        top: SP_SAFE_ZONE.top,
        bottom: SP_SAFE_ZONE.bottom,
        right: 0,
        width: SP_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    {/* Left margin guide */}
    <div
      style={{
        position: "absolute",
        top: SP_SAFE_ZONE.top,
        bottom: SP_SAFE_ZONE.bottom,
        left: 0,
        width: SP_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: SP_SAFE_ZONE.top + 10,
        left: SP_SAFE_ZONE.left + 12,
        fontFamily: SP_MONO,
        fontSize: 16,
        fontWeight: 700,
        color: "#FDA4AF",
      }}
    >
      FACEBOOK REELS SAFE ZONE (9:16)
    </div>
  </AbsoluteFill>
);

export const SamplingParametersVideo: React.FC<SamplingParamsProps> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: SP_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: SP_C.bg, fontFamily: SP_DISPLAY }}>
      {/* Unbroken persistent 3D neural studio space across all 9 scenes */}
      <NeuralStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getSpScene("scene1").sceneFrames}>
          <Scene01Hook {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getSpScene("scene2").sceneFrames}>
          <Scene02Definition {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getSpScene("scene3").sceneFrames}>
          <Scene03Probabilities {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getSpScene("scene4").sceneFrames}>
          <Scene04Temperature {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getSpScene("scene5").sceneFrames}>
          <Scene05TopK {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getSpScene("scene6").sceneFrames}>
          <Scene06TopP {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getSpScene("scene7").sceneFrames}>
          <Scene07ExtraParams {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getSpScene("scene8").sceneFrames}>
          <Scene08Engineering {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getSpScene("scene9").sceneFrames}>
          <Scene09Outro {...shared} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle cinematic radial vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 60%, rgba(0, 0, 0, 0.72) 100%)",
          zIndex: 80,
        }}
      />

      {showSafeZoneGuides ? <ReelsSafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};

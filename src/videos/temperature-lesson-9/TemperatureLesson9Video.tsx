import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  TEMP_C,
  TEMP_DISPLAY,
  TEMP_MONO,
  TEMP_SAFE_ZONE,
  TEMP_TRANSITION_FRAMES,
  getTempScene,
  type TemperatureLesson9Props,
} from "./config";
import { TemperatureStage3D } from "./components/TemperatureStage3D";
import { Scene01ProcessorIntro } from "./scenes/Scene01ProcessorIntro";
import { Scene02SamplingCore } from "./scenes/Scene02SamplingCore";
import { Scene03LowTempBlue } from "./scenes/Scene03LowTempBlue";
import { Scene04HighTempOrange } from "./scenes/Scene04HighTempOrange";
import { Scene05ComparisonDual } from "./scenes/Scene05ComparisonDual";
import { Scene06ApiConfig } from "./scenes/Scene06ApiConfig";
import { Scene07OutroNext } from "./scenes/Scene07OutroNext";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: TEMP_SAFE_ZONE.top,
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
        height: TEMP_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TEMP_SAFE_ZONE.top,
        bottom: TEMP_SAFE_ZONE.bottom,
        right: 0,
        width: TEMP_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TEMP_SAFE_ZONE.top,
        bottom: TEMP_SAFE_ZONE.bottom,
        left: 0,
        width: TEMP_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: TEMP_SAFE_ZONE.top + 10,
        left: TEMP_SAFE_ZONE.left + 12,
        fontFamily: TEMP_MONO,
        fontSize: 16,
        fontWeight: 700,
        color: "#FDA4AF",
      }}
    >
      FACEBOOK REELS SAFE ZONE (9:16)
    </div>
  </AbsoluteFill>
);

export const TemperatureLesson9Video: React.FC<TemperatureLesson9Props> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: TEMP_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: TEMP_C.bg, fontFamily: TEMP_DISPLAY }}>
      {/* Unbroken persistent 3D dark-navy digital stage with scene-reactive camera & lighting */}
      <TemperatureStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getTempScene("scene1").sceneFrames}>
          <Scene01ProcessorIntro {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTempScene("scene2").sceneFrames}>
          <Scene02SamplingCore {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTempScene("scene3").sceneFrames}>
          <Scene03LowTempBlue {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTempScene("scene4").sceneFrames}>
          <Scene04HighTempOrange {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTempScene("scene5").sceneFrames}>
          <Scene05ComparisonDual {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTempScene("scene6").sceneFrames}>
          <Scene06ApiConfig {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getTempScene("scene7").sceneFrames}>
          <Scene07OutroNext {...shared} />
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

      {showSafeZoneGuides ? <ReelsSafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};

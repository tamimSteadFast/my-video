import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  REP_C,
  REP_DISPLAY,
  REP_MONO,
  REP_SAFE_ZONE,
  REP_SCENES,
  REP_SCENE_STARTS,
  REP_TRANSITION_FRAMES,
  getRepScene,
  type RepetitionPenaltiesLesson12Props,
} from "./config";
import { RepetitionStage3D } from "./components/RepetitionStage3D";
import { Scene01RepeatHook } from "./scenes/Scene01RepeatHook";
import { Scene02PenaltiesConcept } from "./scenes/Scene02PenaltiesConcept";
import { Scene03FrequencyPenalty } from "./scenes/Scene03FrequencyPenalty";
import { Scene04PresencePenalty } from "./scenes/Scene04PresencePenalty";
import { Scene05FreqVsPresence } from "./scenes/Scene05FreqVsPresence";
import { Scene06BlogWriterDemo } from "./scenes/Scene06BlogWriterDemo";
import { Scene07OverPenaltyWarning } from "./scenes/Scene07OverPenaltyWarning";
import { Scene08EngineerOutro } from "./scenes/Scene08EngineerOutro";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: REP_SAFE_ZONE.top,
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
        height: REP_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: REP_SAFE_ZONE.top,
        bottom: REP_SAFE_ZONE.bottom,
        right: 0,
        width: REP_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: REP_SAFE_ZONE.top,
        bottom: REP_SAFE_ZONE.bottom,
        left: 0,
        width: REP_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: REP_SAFE_ZONE.top + 10,
        left: REP_SAFE_ZONE.left + 12,
        fontFamily: REP_MONO,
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
  let activeSubtitle = REP_SCENES[0].subtitle;
  for (let i = REP_SCENES.length - 1; i >= 0; i--) {
    if (frame >= REP_SCENE_STARTS[REP_SCENES[i].id]) {
      activeSubtitle = REP_SCENES[i].subtitle;
      break;
    }
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 85 }}>
      <div
        style={{
          position: "absolute",
          bottom: REP_SAFE_ZONE.bottom - 110,
          left: REP_SAFE_ZONE.left,
          right: REP_SAFE_ZONE.right,
          padding: "14px 22px",
          borderRadius: 16,
          background: "rgba(4, 7, 18, 0.90)",
          border: `1px solid ${REP_C.amber}66`,
          fontFamily: REP_DISPLAY,
          fontSize: 22,
          fontWeight: 600,
          lineHeight: 1.38,
          color: REP_C.text,
          textAlign: "center",
        }}
      >
        {activeSubtitle}
      </div>
    </AbsoluteFill>
  );
};

export const RepetitionPenaltiesLesson12Video: React.FC<
  RepetitionPenaltiesLesson12Props
> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
  showSubtitles = false,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: REP_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: REP_C.bg, fontFamily: REP_DISPLAY }}>
      {/* Unbroken persistent 3D acoustic damping stage */}
      <RepetitionStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getRepScene("scene1").sceneFrames}>
          <Scene01RepeatHook {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getRepScene("scene2").sceneFrames}>
          <Scene02PenaltiesConcept {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getRepScene("scene3").sceneFrames}>
          <Scene03FrequencyPenalty {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getRepScene("scene4").sceneFrames}>
          <Scene04PresencePenalty {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getRepScene("scene5").sceneFrames}>
          <Scene05FreqVsPresence {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getRepScene("scene6").sceneFrames}>
          <Scene06BlogWriterDemo {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getRepScene("scene7").sceneFrames}>
          <Scene07OverPenaltyWarning {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getRepScene("scene8").sceneFrames}>
          <Scene08EngineerOutro {...shared} />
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

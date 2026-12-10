import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  AGT_BANGLA,
  AGT_C,
  AGT_DISPLAY,
  AGT_MONO,
  AGT_SAFE_ZONE,
  AGT_SCENES,
  AGT_SCENE_STARTS,
  AGT_TRANSITION_FRAMES,
  getAgtScene,
  type AiAgentLesson17Props,
} from "./config";
import { AiAgentStage3D } from "./components/AiAgentStage3D";
import { Scene01ResearchHook } from "./scenes/Scene01ResearchHook";
import { Scene02AutonomousDef } from "./scenes/Scene02AutonomousDef";
import { Scene03AgentLoop } from "./scenes/Scene03AgentLoop";
import { Scene04CoreComponents } from "./scenes/Scene04CoreComponents";
import { Scene05ChatbotVsAgent } from "./scenes/Scene05ChatbotVsAgent";
import { Scene06UseCasesStack } from "./scenes/Scene06UseCasesStack";
import { Scene07ProductionOutro } from "./scenes/Scene07ProductionOutro";

const ReelsSafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90 }}>
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: AGT_SAFE_ZONE.top,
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
        height: AGT_SAFE_ZONE.bottom,
        background: "rgba(244, 63, 94, 0.16)",
        borderTop: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: AGT_SAFE_ZONE.top,
        bottom: AGT_SAFE_ZONE.bottom,
        right: 0,
        width: AGT_SAFE_ZONE.right,
        background: "rgba(244, 63, 94, 0.16)",
        borderLeft: "2px dashed rgba(244, 63, 94, 0.8)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: AGT_SAFE_ZONE.top,
        bottom: AGT_SAFE_ZONE.bottom,
        left: 0,
        width: AGT_SAFE_ZONE.left,
        background: "rgba(244, 63, 94, 0.12)",
        borderRight: "2px dashed rgba(244, 63, 94, 0.6)",
      }}
    />
    <div
      style={{
        position: "absolute",
        top: AGT_SAFE_ZONE.top + 10,
        left: AGT_SAFE_ZONE.left + 12,
        fontFamily: AGT_MONO,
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

  let activeScene = AGT_SCENES[0];
  let sceneStart = 0;
  for (let i = AGT_SCENES.length - 1; i >= 0; i--) {
    const start = AGT_SCENE_STARTS[AGT_SCENES[i].id];
    if (frame >= start) {
      activeScene = AGT_SCENES[i];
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
          bottom: AGT_SAFE_ZONE.bottom - 122,
          left: AGT_SAFE_ZONE.left,
          right: AGT_SAFE_ZONE.right,
          padding: "14px 22px",
          borderRadius: 18,
          background: "rgba(4, 7, 18, 0.92)",
          border: `1.5px solid ${AGT_C.tealBright}77`,
          boxShadow: `0 12px 32px rgba(0, 0, 0, 0.65), 0 0 24px ${AGT_C.tealGlow}`,
          fontFamily: AGT_BANGLA,
          fontSize: 24,
          fontWeight: 600,
          lineHeight: 1.42,
          color: AGT_C.text,
          textAlign: "center",
        }}
      >
        {activeCue}
      </div>
    </AbsoluteFill>
  );
};

export const AiAgentLesson17Video: React.FC<AiAgentLesson17Props> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSafeZoneGuides = false,
  showSubtitles = true,
}) => {
  const shared = { hasVoiceover, hasSfx };
  const transition = (
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: AGT_TRANSITION_FRAMES })}
    />
  );

  return (
    <AbsoluteFill style={{ backgroundColor: AGT_C.bg, fontFamily: AGT_DISPLAY }}>
      {/* Unbroken persistent 3D Autonomous Orbital Command stage */}
      <AiAgentStage3D />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={getAgtScene("scene1").sceneFrames}>
          <Scene01ResearchHook {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getAgtScene("scene2").sceneFrames}>
          <Scene02AutonomousDef {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getAgtScene("scene3").sceneFrames}>
          <Scene03AgentLoop {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getAgtScene("scene4").sceneFrames}>
          <Scene04CoreComponents {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getAgtScene("scene5").sceneFrames}>
          <Scene05ChatbotVsAgent {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getAgtScene("scene6").sceneFrames}>
          <Scene06UseCasesStack {...shared} />
        </TransitionSeries.Sequence>
        {transition}

        <TransitionSeries.Sequence durationInFrames={getAgtScene("scene7").sceneFrames}>
          <Scene07ProductionOutro {...shared} />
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

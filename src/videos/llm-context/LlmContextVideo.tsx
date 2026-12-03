import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  CTX_C,
  CTX_FONT,
  getCtxScene,
  getCtxSceneStart,
  type LlmContextProps,
} from "./config";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02Definition } from "./scenes/Scene02Definition";
import { Scene03Example } from "./scenes/Scene03Example";
import { Scene04Sources } from "./scenes/Scene04Sources";
import { Scene05ContextWindow } from "./scenes/Scene05ContextWindow";
import { Scene06ContextVsMemory } from "./scenes/Scene06ContextVsMemory";
import { Scene07ApiAnalogy } from "./scenes/Scene07ApiAnalogy";
import { Scene08SkillsRoadmap } from "./scenes/Scene08SkillsRoadmap";
import { Scene09Outro } from "./scenes/Scene09Outro";

export const LlmContextVideo: React.FC<LlmContextProps> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const shared = { showSubtitles, showHud, hasVoiceover, hasSfx };

  return (
    <AbsoluteFill style={{ backgroundColor: CTX_C.bg, fontFamily: CTX_FONT }}>
      <Sequence
        name="01 · Hook — What is Context?"
        from={getCtxSceneStart("scene1")}
        durationInFrames={getCtxScene("scene1").sceneFrames}
      >
        <Scene01Hook {...shared} />
      </Sequence>

      <Sequence
        name="02 · Definition — Context in LLMs"
        from={getCtxSceneStart("scene2")}
        durationInFrames={getCtxScene("scene2").sceneFrames}
      >
        <Scene02Definition {...shared} />
      </Sequence>

      <Sequence
        name="03 · Example — Without vs With Context"
        from={getCtxSceneStart("scene3")}
        durationInFrames={getCtxScene("scene3").sceneFrames}
      >
        <Scene03Example {...shared} />
      </Sequence>

      <Sequence
        name="04 · Architecture — 5 Context Sources"
        from={getCtxSceneStart("scene4")}
        durationInFrames={getCtxScene("scene4").sceneFrames}
      >
        <Scene04Sources {...shared} />
      </Sequence>

      <Sequence
        name="05 · Token Limits — Context Window"
        from={getCtxSceneStart("scene5")}
        durationInFrames={getCtxScene("scene5").sceneFrames}
      >
        <Scene05ContextWindow {...shared} />
      </Sequence>

      <Sequence
        name="06 · Distinction — Context vs Memory"
        from={getCtxSceneStart("scene6")}
        durationInFrames={getCtxScene("scene6").sceneFrames}
      >
        <Scene06ContextVsMemory {...shared} />
      </Sequence>

      <Sequence
        name="07 · Engineering — API Payload Analogy"
        from={getCtxSceneStart("scene7")}
        durationInFrames={getCtxScene("scene7").sceneFrames}
      >
        <Scene07ApiAnalogy {...shared} />
      </Sequence>

      <Sequence
        name="08 · Roadmap — Core AI Engineer Skills"
        from={getCtxSceneStart("scene8")}
        durationInFrames={getCtxScene("scene8").sceneFrames}
      >
        <Scene08SkillsRoadmap {...shared} />
      </Sequence>

      <Sequence
        name="09 · Outro — Up Next: Tokenization"
        from={getCtxSceneStart("scene9")}
        durationInFrames={getCtxScene("scene9").sceneFrames}
      >
        <Scene09Outro {...shared} />
      </Sequence>

      {/* Subtle cinematic vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 62%, rgba(0, 0, 0, 0.7) 100%)",
          zIndex: 80,
        }}
      />
    </AbsoluteFill>
  );
};

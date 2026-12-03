import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { AbsoluteFill, staticFile } from "remotion";
import { z } from "zod";
import {
  maskWipe,
  ProgressFooter,
  ReelsSafeZoneOverlay,
  SubtitleOverlay,
} from "./components/SceneTransition";
import { Scene01Problem } from "./scenes/Scene01Problem";
import { Scene02RemoteControl } from "./scenes/Scene02RemoteControl";
import { Scene03SshReveal } from "./scenes/Scene03SshReveal";
import { Scene04Architecture } from "./scenes/Scene04Architecture";
import { Scene05Encryption } from "./scenes/Scene05Encryption";
import { Scene06Authentication } from "./scenes/Scene06Authentication";
import { Scene07TerminalDemo } from "./scenes/Scene07TerminalDemo";
import { Scene08UseCases } from "./scenes/Scene08UseCases";
import { Scene09Security } from "./scenes/Scene09Security";
import { Scene10Conclusion } from "./scenes/Scene10Conclusion";
import { SSH_COLORS } from "./theme";
import {
  secToFrames,
  SSH_SCENES,
  SSH_TRANSITION_FRAMES,
  SshSceneMeta,
} from "./timing";

export const sshExplainedSchema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});

export type SshExplainedProps = z.infer<typeof sshExplainedSchema>;

export const SSH_DEFAULT_PROPS: SshExplainedProps = {
  hasVoiceover: true,
  hasSfx: true,
  showSubtitles: true,
  showSafeZoneGuides: false,
};

const SceneAudioAndSubtitle: React.FC<{
  scene: SshSceneMeta;
  hasVoiceover: boolean;
  showSubtitles: boolean;
}> = ({ scene, hasVoiceover, showSubtitles }) => {
  const offsetFrames = secToFrames(scene.audioOffsetSec);
  return (
    <>
      {hasVoiceover ? (
        <Audio
          from={offsetFrames}
          src={staticFile(scene.audioFile)}
          volume={1}
        />
      ) : null}
      {showSubtitles ? <SubtitleOverlay scene={scene} /> : null}
    </>
  );
};

export const MainComposition: React.FC<SshExplainedProps> = ({
  hasVoiceover = true,
  hasSfx = true,
  showSubtitles = true,
  showSafeZoneGuides = false,
}) => {
  const timing = linearTiming({
    durationInFrames: SSH_TRANSITION_FRAMES,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SSH_COLORS.bg }}>
      <TransitionSeries>
        <TransitionSeries.Sequence
          name={SSH_SCENES[0].label}
          durationInFrames={SSH_SCENES[0].durationFrames}
        >
          <Scene01Problem hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[0]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={maskWipe("left")} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[1].label}
          durationInFrames={SSH_SCENES[1].durationFrames}
        >
          <Scene02RemoteControl hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[1]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[2].label}
          durationInFrames={SSH_SCENES[2].durationFrames}
        >
          <Scene03SshReveal hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[2]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={maskWipe("up")} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[3].label}
          durationInFrames={SSH_SCENES[3].durationFrames}
        >
          <Scene04Architecture hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[3]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={maskWipe("left")} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[4].label}
          durationInFrames={SSH_SCENES[4].durationFrames}
        >
          <Scene05Encryption hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[4]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={maskWipe("left")} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[5].label}
          durationInFrames={SSH_SCENES[5].durationFrames}
        >
          <Scene06Authentication hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[5]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[6].label}
          durationInFrames={SSH_SCENES[6].durationFrames}
        >
          <Scene07TerminalDemo hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[6]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={maskWipe("up")} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[7].label}
          durationInFrames={SSH_SCENES[7].durationFrames}
        >
          <Scene08UseCases hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[7]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={maskWipe("left")} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[8].label}
          durationInFrames={SSH_SCENES[8].durationFrames}
        >
          <Scene09Security hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[8]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence
          name={SSH_SCENES[9].label}
          durationInFrames={SSH_SCENES[9].durationFrames}
        >
          <Scene10Conclusion hasSfx={hasSfx} />
          <SceneAudioAndSubtitle
            scene={SSH_SCENES[9]}
            hasVoiceover={hasVoiceover}
            showSubtitles={showSubtitles}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <ProgressFooter />
      {showSafeZoneGuides ? <ReelsSafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};

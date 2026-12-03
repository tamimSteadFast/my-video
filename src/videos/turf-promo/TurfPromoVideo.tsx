import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { z } from "zod";
import { Scene01PhoneChaos } from "./scenes/Scene01PhoneChaos";
import { Scene02DoubleBooking } from "./scenes/Scene02DoubleBooking";
import { Scene03LiveSlots } from "./scenes/Scene03LiveSlots";
import { Scene04PaymentTicket } from "./scenes/Scene04PaymentTicket";
import { Scene05WaitlistAi } from "./scenes/Scene05WaitlistAi";
import { Scene06TodayRoles } from "./scenes/Scene06TodayRoles";
import { Scene07ReportsHeatmap } from "./scenes/Scene07ReportsHeatmap";
import { Scene08CalmOutro } from "./scenes/Scene08CalmOutro";
import { TURF_THEME } from "./theme";
import { TURF_SCENES, TURF_SFX } from "./timing";

export const turfPromoSchema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
});

export type TurfPromoProps = z.infer<typeof turfPromoSchema>;

export const TURF_PROMO_DEFAULT_PROPS: TurfPromoProps = {
  hasVoiceover: true,
  hasSfx: true,
};

const SCENE_COMPONENTS = [
  Scene01PhoneChaos,
  Scene02DoubleBooking,
  Scene03LiveSlots,
  Scene04PaymentTicket,
  Scene05WaitlistAi,
  Scene06TodayRoles,
  Scene07ReportsHeatmap,
  Scene08CalmOutro,
] as const;

export const TurfPromoVideo: React.FC<TurfPromoProps> = ({
  hasVoiceover = true,
  hasSfx = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: TURF_THEME.bg }}>
      {TURF_SCENES.map((scene, index) => {
        const SceneComponent = SCENE_COMPONENTS[index];
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
            name={`Scene ${scene.scene}: ${scene.id}`}
          >
            <SceneComponent />

            {hasVoiceover && (
              <Sequence from={scene.audioOffsetFrames}>
                <Audio src={staticFile(scene.audioFile)} volume={0.96} />
              </Sequence>
            )}

            {hasSfx && index > 0 && (
              <Sequence durationInFrames={45}>
                <Audio src={staticFile(TURF_SFX.whoosh)} volume={0.22} />
              </Sequence>
            )}
          </Sequence>
        );
      })}

      {/* Scene-specific subtle SFX accents */}
      {hasSfx && (
        <>
          {/* Scene 1 notification pops */}
          <Sequence from={30} durationInFrames={30}>
            <Audio src={staticFile(TURF_SFX.pop)} volume={0.24} />
          </Sequence>
          <Sequence from={110} durationInFrames={30}>
            <Audio src={staticFile(TURF_SFX.pop)} volume={0.22} />
          </Sequence>
          <Sequence from={195} durationInFrames={30}>
            <Audio src={staticFile(TURF_SFX.pop)} volume={0.22} />
          </Sequence>
          {/* Scene 3 slot lock click + chime */}
          <Sequence from={TURF_SCENES[2].startFrame + 390} durationInFrames={30}>
            <Audio src={staticFile(TURF_SFX.click)} volume={0.35} />
          </Sequence>
          <Sequence from={TURF_SCENES[2].startFrame + 410} durationInFrames={60}>
            <Audio src={staticFile(TURF_SFX.chime)} volume={0.28} />
          </Sequence>
          {/* Scene 4 confirm click + QR ticket chime */}
          <Sequence from={TURF_SCENES[3].startFrame + 460} durationInFrames={30}>
            <Audio src={staticFile(TURF_SFX.click)} volume={0.35} />
          </Sequence>
          <Sequence from={TURF_SCENES[3].startFrame + 675} durationInFrames={60}>
            <Audio src={staticFile(TURF_SFX.chime)} volume={0.32} />
          </Sequence>
          {/* Scene 8 calm outro chime */}
          <Sequence from={TURF_SCENES[7].startFrame + 520} durationInFrames={90}>
            <Audio src={staticFile(TURF_SFX.chime)} volume={0.24} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};

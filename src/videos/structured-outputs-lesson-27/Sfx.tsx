import React from "react";
import { Html5Audio, Sequence, staticFile } from "remotion";

const VOL = {
  whoosh: 0.22,
  pop: 0.24,
  click: 0.24,
  chime: 0.22,
  riser: 0.2,
} as const;

/** Plays a subtle UI/motion SFX at a scene-local frame */
export const Sfx: React.FC<{
  name: keyof typeof VOL;
  at: number;
  enabled?: boolean;
}> = ({ name, at, enabled = true }) =>
  enabled ? (
    <Sequence from={at} durationInFrames={60} layout="none">
      <Html5Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={VOL[name]} />
    </Sequence>
  ) : null;

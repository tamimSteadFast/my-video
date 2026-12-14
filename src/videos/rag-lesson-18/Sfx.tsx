import React from "react";
import { Html5Audio, Sequence, staticFile } from "remotion";

const VOL = { whoosh: 0.25, pop: 0.3, click: 0.3, chime: 0.25, riser: 0.25 } as const;

/** Plays an SFX at a scene-local frame */
export const Sfx: React.FC<{ name: keyof typeof VOL; at: number; enabled?: boolean }> = ({ name, at, enabled = true }) =>
  enabled ? (
    <Sequence from={at} durationInFrames={60} layout="none">
      <Html5Audio src={staticFile(`audio/sfx/${name}.wav`)} volume={VOL[name]} />
    </Sequence>
  ) : null;

import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SSH_SPRING } from "../theme";

interface TextRevealProps {
  children: React.ReactNode;
  delayFrames?: number;
  durationFrames?: number;
  yOffset?: number;
  style?: React.CSSProperties;
}

/** Smooth mask-clipped upward reveal for headlines & technical callouts */
export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  delayFrames = 0,
  durationFrames = 28,
  yOffset = 38,
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - delayFrames;

  const progress = interpolate(localFrame, [0, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const translateY = interpolate(progress, [0, 1], [yOffset, 0]);
  const opacity = interpolate(localFrame, [0, Math.min(14, durationFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ overflow: "hidden", display: "inline-block", ...style }}>
      <div
        style={{
          translate: `0px ${translateY}px`,
          opacity,
        }}
      >
        {children}
      </div>
    </div>
  );
};

interface WordRevealProps {
  text: string;
  startFrame?: number;
  staggerFrames?: number;
  style?: React.CSSProperties;
  wordStyle?: React.CSSProperties;
  highlightWords?: readonly string[];
  highlightColor?: string;
}

/** Staggered word-by-word spring reveal */
export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  startFrame = 0,
  staggerFrames = 6,
  style,
  wordStyle,
  highlightWords = [],
  highlightColor = "#22D3EE",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "0.28em",
        ...style,
      }}
    >
      {words.map((word, idx) => {
        const wFrame = Math.max(0, frame - (startFrame + idx * staggerFrames));
        const prog = spring({
          frame: wFrame,
          fps,
          config: SSH_SPRING.snappy,
        });
        const isHighlighted = highlightWords.some(
          (hw) => word.toLowerCase().includes(hw.toLowerCase()),
        );
        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: "inline-block",
              overflow: "hidden",
              paddingBottom: "0.08em",
            }}
          >
            <span
              style={{
                display: "inline-block",
                translate: `0px ${(1 - prog) * 36}px`,
                opacity: interpolate(prog, [0, 0.4, 1], [0, 1, 1]),
                color: isHighlighted ? highlightColor : undefined,
                ...wordStyle,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};

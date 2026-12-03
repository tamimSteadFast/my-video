import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SSH_COLORS, SSH_FONTS, SSH_SHADOWS, SSH_SPRING } from "../theme";

export interface TerminalEntry {
  kind: "command" | "output" | "success" | "info" | "accent";
  /** Prompt prefix for command lines, e.g. "dev@laptop:~$" */
  prompt?: string;
  text: string;
  /** Frame when this entry begins appearing */
  startFrame: number;
  /** Typing speed in chars per second (for kind === "command") */
  charsPerSec?: number;
}

interface TerminalWindowProps {
  title?: string;
  entries: readonly TerminalEntry[];
  width?: number | string;
  height?: number;
  appearFrame?: number;
  activePrompt?: string;
  showActiveCursor?: boolean;
  borderAccent?: string;
  fontSize?: number;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title = "zsh — developer@laptop",
  entries,
  width = 1320,
  height = 640,
  appearFrame = 0,
  activePrompt,
  showActiveCursor = true,
  borderAccent = SSH_COLORS.primaryBorder,
  fontSize = 25,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: Math.max(0, frame - appearFrame),
    fps,
    config: SSH_SPRING.smooth,
  });

  const cursorBlink = Math.floor(frame / 26) % 2 === 0;
  const compact = fontSize <= 22;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 20,
        backgroundColor: SSH_COLORS.bgTerminal,
        border: `1.5px solid ${borderAccent}`,
        boxShadow: SSH_SHADOWS.card,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        opacity: appear,
        scale: `${interpolate(appear, [0, 1], [0.94, 1])}`,
        translate: `0px ${interpolate(appear, [0, 1], [28, 0])}px`,
      }}
    >
      {/* Title Bar */}
      <div
        style={{
          height: compact ? 46 : 52,
          padding: compact ? "0 18px" : "0 22px",
          backgroundColor: "rgba(18, 27, 48, 0.95)",
          borderBottom: `1px solid ${SSH_COLORS.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 9, flexShrink: 0 }}>
          <div style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#F43F5E" }} />
          <div style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
          <div style={{ width: 13, height: 13, borderRadius: "50%", backgroundColor: "#10B981" }} />
        </div>

        <div
          style={{
            fontFamily: SSH_FONTS.mono,
            fontSize: compact ? 13 : 15,
            fontWeight: 500,
            color: SSH_COLORS.textSecondary,
            letterSpacing: "0.03em",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </div>

        <div
          style={{
            padding: "4px 10px",
            borderRadius: 6,
            backgroundColor: SSH_COLORS.accentSoft,
            border: `1px solid ${SSH_COLORS.accentBorder}`,
            fontFamily: SSH_FONTS.mono,
            fontSize: 11.5,
            fontWeight: 700,
            color: SSH_COLORS.accentBright,
            flexShrink: 0,
          }}
        >
          SSH · TLS
        </div>
      </div>

      {/* Terminal Body */}
      <div
        style={{
          flex: 1,
          padding: compact ? "22px 24px" : "30px 36px",
          fontFamily: SSH_FONTS.mono,
          fontSize,
          lineHeight: compact ? 1.58 : 1.68,
          display: "flex",
          flexDirection: "column",
          gap: compact ? 5 : 6,
          overflow: "hidden",
          overflowWrap: "anywhere",
        }}
      >
        {entries.map((entry, idx) => {
          if (frame < entry.startFrame) return null;

          const elapsed = frame - entry.startFrame;

          if (entry.kind === "command") {
            const cps = entry.charsPerSec ?? 12;
            const visibleChars = Math.min(
              entry.text.length,
              Math.floor((elapsed / fps) * cps),
            );
            const shown = entry.text.slice(0, visibleChars);
            const isTyping = visibleChars < entry.text.length;
            const nextEntry = entries[idx + 1];
            const isLastActive =
              isTyping || (!nextEntry || frame < nextEntry.startFrame);

            const isRemote = (entry.prompt ?? "").includes("ubuntu");
            return (
              <div key={idx} style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                <span
                  style={{
                    color: isRemote ? SSH_COLORS.successBright : SSH_COLORS.accentBright,
                    fontWeight: 700,
                    marginRight: 10,
                  }}
                >
                  {entry.prompt ?? "dev@laptop:~$"}
                </span>
                <span style={{ color: SSH_COLORS.text, fontWeight: 500 }}>{shown}</span>
                {isLastActive && showActiveCursor ? (
                  <span
                    style={{
                      display: "inline-block",
                      width: compact ? 11 : 13,
                      height: compact ? 23 : 28,
                      marginLeft: 3,
                      borderRadius: 2,
                      backgroundColor: SSH_COLORS.accentBright,
                      opacity: isTyping || cursorBlink ? 1 : 0,
                      verticalAlign: "middle",
                    }}
                  />
                ) : null}
              </div>
            );
          }

          const lineOpacity = interpolate(elapsed, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const textColor =
            entry.kind === "success"
              ? SSH_COLORS.successBright
              : entry.kind === "accent"
                ? SSH_COLORS.accentBright
                : entry.kind === "info"
                  ? SSH_COLORS.primaryBright
                  : SSH_COLORS.textSecondary;

          return (
            <div
              key={idx}
              style={{
                color: textColor,
                opacity: lineOpacity,
                translate: `0px ${interpolate(lineOpacity, [0, 1], [6, 0])}px`,
                whiteSpace: "pre-wrap",
              }}
            >
              {entry.text}
            </div>
          );
        })}

        {/* Idle prompt before first command starts */}
        {activePrompt && entries.every((e) => frame < e.startFrame) ? (
          <div style={{ display: "flex", alignItems: "center" }}>
            <span
              style={{
                color: SSH_COLORS.accentBright,
                fontWeight: 700,
                marginRight: 10,
              }}
            >
              {activePrompt}
            </span>
            <span
              style={{
                display: "inline-block",
                width: compact ? 11 : 13,
                height: compact ? 23 : 28,
                borderRadius: 2,
                backgroundColor: SSH_COLORS.accentBright,
                opacity: cursorBlink ? 1 : 0,
              }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

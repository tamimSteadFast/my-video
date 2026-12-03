import React from "react";
import { interpolate, spring } from "remotion";
import {
  CTX_ASSETS,
  CTX_C,
  CTX_DISPLAY,
  CTX_FONT,
  CTX_MONO,
  type LlmContextProps,
} from "../config";
import {
  CinematicShell,
  useCtxVoice,
  useIsVertical,
} from "../components/CinematicShell";
import { EngineerPlate } from "../components/EngineerPlate";
import {
  DataPulseSvg,
  GlassPanel,
  GlowingBadge,
  SPRING_CINEMATIC,
  SPRING_SNAP,
} from "../components/GlassPrimitives";

export const Scene01Hook: React.FC<Partial<LlmContextProps>> = ({
  showSubtitles = true,
  showHud = true,
  hasVoiceover = true,
  hasSfx = true,
}) => {
  const { frame, fps, voiceSec } = useCtxVoice("scene1");
  const isVertical = useIsVertical();

  const plateEnter = spring({ frame, fps, config: SPRING_CINEMATIC });
  const msg1Enter = spring({
    frame: Math.max(0, frame - Math.round(1.4 * fps)),
    fps,
    config: SPRING_SNAP,
  });
  const threadProgress = interpolate(voiceSec, [3.2, 5.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const msg2Enter = spring({
    frame: Math.max(0, frame - Math.round(4.1 * fps)),
    fps,
    config: SPRING_SNAP,
  });
  const contextReveal = spring({
    frame: Math.max(0, frame - Math.round(7.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const floatY = Math.sin(frame / 18) * 6;

  return (
    <CinematicShell
      sceneId="scene1"
      showSubtitles={showSubtitles}
      showHud={showHud}
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={[
        { atSec: 0.25, type: "whoosh", volume: 0.22 },
        { atSec: 1.5, type: "pop", volume: 0.24 },
        { atSec: 4.2, type: "click", volume: 0.26 },
        { atSec: 7.5, type: "chime", volume: 0.28 },
      ]}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          gap: isVertical ? 28 : 42,
          alignItems: "stretch",
          justifyContent: "center",
        }}
      >
        {/* Top / Left: Bangladeshi Engineer Hero Plate */}
        <div
          style={{
            flex: isVertical ? "0 0 auto" : "0 0 46%",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            opacity: interpolate(plateEnter, [0, 1], [0, 1]),
            translate: `0px ${interpolate(plateEnter, [0, 1], [24, 0])}px`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <GlowingBadge label="LARGE LANGUAGE MODELS" />
            <span
              style={{
                fontFamily: CTX_MONO,
                fontSize: 16,
                color: CTX_C.textDim,
              }}
            >
              AI ENGINEERING SERIES
            </span>
          </div>

          <EngineerPlate
            src={CTX_ASSETS.engineerCurious}
            height={isVertical ? 470 : 540}
            badge="AI ENGINEER · STUDIO"
            sublabel="LLM FUNDAMENTALS"
            zoomFrom={1.04}
            zoomTo={1.13}
            panXFrom={6}
            panXTo={-10}
          />
        </div>

        {/* Bottom / Right: Realistic ChatGPT Context Thread + 3D CONTEXT Prism */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
            perspective: "1100px",
          }}
        >
          <GlassPanel
            glow
            style={{
              padding: "26px 28px",
              transform: `rotateX(${interpolate(plateEnter, [0, 1], [8, 2])}deg)`,
            }}
          >
            {/* Realistic Chat Window Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 18,
                marginBottom: 20,
                borderBottom: `1px solid ${CTX_C.borderSubtle}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    backgroundColor: CTX_C.electric,
                    boxShadow: `0 0 12px ${CTX_C.electric}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: CTX_MONO,
                    fontSize: 18,
                    fontWeight: 700,
                    color: CTX_C.text,
                    letterSpacing: "0.06em",
                  }}
                >
                  CHATGPT · SESSION THREAD
                </span>
              </div>
              <span
                style={{
                  fontFamily: CTX_MONO,
                  fontSize: 15,
                  color: CTX_C.electric,
                  padding: "4px 10px",
                  borderRadius: 8,
                  background: "rgba(0, 212, 255, 0.14)",
                }}
              >
                ACTIVE CONTEXT
              </span>
            </div>

            {/* Turn 1 */}
            <div
              style={{
                opacity: interpolate(msg1Enter, [0, 1], [0, 1]),
                translate: `0px ${interpolate(msg1Enter, [0, 1], [16, 0])}px`,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div
                style={{
                  alignSelf: "flex-end",
                  padding: "14px 20px",
                  borderRadius: "18px 18px 4px 18px",
                  background: "rgba(37, 99, 235, 0.28)",
                  border: `1px solid ${CTX_C.blueSoft}66`,
                  fontFamily: CTX_FONT,
                  fontSize: 23,
                  fontWeight: 500,
                  color: CTX_C.text,
                }}
              >
                Turn 1: &quot;Python-এ FastAPI কীভাবে সেটআপ করব?&quot;
              </div>
              <div
                style={{
                  alignSelf: "flex-start",
                  padding: "12px 18px",
                  borderRadius: "18px 18px 18px 4px",
                  background: "rgba(15, 23, 42, 0.85)",
                  border: `1px solid ${CTX_C.borderSubtle}`,
                  fontFamily: CTX_MONO,
                  fontSize: 18,
                  color: CTX_C.textMuted,
                }}
              >
                Assistant: pip install fastapi uvicorn → app = FastAPI()
              </div>
            </div>

            {/* Glowing Context Memory Link */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                margin: "14px 0",
                paddingLeft: 18,
              }}
            >
              <DataPulseSvg
                width={44}
                height={52}
                pathD="M 22 0 L 22 52"
                progress={threadProgress}
                active={threadProgress > 0.05}
              />
              <div
                style={{
                  opacity: threadProgress,
                  fontFamily: CTX_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  color: CTX_C.electric,
                  letterSpacing: "0.08em",
                  padding: "6px 14px",
                  borderRadius: 10,
                  background: "rgba(0, 212, 255, 0.12)",
                  border: `1px solid ${CTX_C.borderElectric}`,
                }}
              >
                CARRIES PREVIOUS TURN →
              </div>
            </div>

            {/* Turn 2 */}
            <div
              style={{
                opacity: interpolate(msg2Enter, [0, 1], [0, 1]),
                translate: `0px ${interpolate(msg2Enter, [0, 1], [16, 0])}px`,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div
                style={{
                  alignSelf: "flex-end",
                  padding: "14px 20px",
                  borderRadius: "18px 18px 4px 18px",
                  background: "rgba(0, 212, 255, 0.2)",
                  border: `1.5px solid ${CTX_C.electric}88`,
                  fontFamily: CTX_FONT,
                  fontSize: 23,
                  fontWeight: 600,
                  color: CTX_C.text,
                }}
              >
                Turn 2: &quot;এতে JWT Auth যোগ করো&quot;
              </div>
              <div
                style={{
                  alignSelf: "flex-start",
                  padding: "12px 18px",
                  borderRadius: "18px 18px 18px 4px",
                  background: "rgba(16, 185, 129, 0.14)",
                  border: `1px solid ${CTX_C.emerald}66`,
                  fontFamily: CTX_MONO,
                  fontSize: 18,
                  color: CTX_C.text,
                }}
              >
                ✓ Understands &quot;এতে&quot; = FastAPI App
              </div>
            </div>
          </GlassPanel>

          {/* Hero 3D Concept Reveal: CONTEXT */}
          <GlassPanel
            glow
            accent={CTX_C.electric}
            style={{
              padding: "26px 32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: interpolate(contextReveal, [0, 1], [0, 1]),
              scale: interpolate(contextReveal, [0, 1], [0.9, 1]),
              translate: `0px ${interpolate(contextReveal, [0, 1], [24, 0]) + floatY}px`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: CTX_MONO,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: CTX_C.electric,
                  marginBottom: 6,
                }}
              >
                CORE CONCEPT
              </div>
              <div
                style={{
                  fontFamily: CTX_DISPLAY,
                  fontSize: 64,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: CTX_C.text,
                  textShadow: `0 0 32px ${CTX_C.cyanGlow}`,
                }}
              >
                CONTEXT
              </div>
            </div>

            {/* 3D Isometric Cube Icon */}
            <svg width={108} height={108} viewBox="0 0 110 110">
              <defs>
                <linearGradient id="cubeTop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38E8FF" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
                <linearGradient id="cubeLeft" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="cubeRight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#020617" stopOpacity="0.95" />
                </linearGradient>
              </defs>
              <polygon
                points="55,10 98,34 55,58 12,34"
                fill="url(#cubeTop)"
                stroke="#7DD3FC"
                strokeWidth="1.5"
              />
              <polygon
                points="12,34 55,58 55,102 12,78"
                fill="url(#cubeLeft)"
                stroke="#38BDF8"
                strokeWidth="1.2"
              />
              <polygon
                points="98,34 55,58 55,102 98,78"
                fill="url(#cubeRight)"
                stroke="#38BDF8"
                strokeWidth="1.2"
              />
            </svg>
          </GlassPanel>
        </div>
      </div>
    </CinematicShell>
  );
};

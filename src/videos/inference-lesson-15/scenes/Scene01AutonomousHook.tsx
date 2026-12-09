import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AutonomousCarHud,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useInfVoice,
} from "../components/InferencePrimitives3D";
import { INF_C, INF_DISPLAY, INF_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.2, type: "whoosh", volume: 0.22 },
  { atSec: 3.6, type: "pop", volume: 0.26 },
  { atSec: 7.8, type: "chime", volume: 0.34 },
];

export const Scene01AutonomousHook: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useInfVoice("scene1");

  const hudEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const signPhaseEnter = spring({
    frame: Math.max(0, frame - Math.round(3.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const questionEnter = spring({
    frame: Math.max(0, frame - Math.round(7.6 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isSignDetected = voiceSec >= 3.3;
  const isQuestionPhase = voiceSec >= 7.6;

  return (
    <SceneFrame
      sceneId="scene1"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.986, 1.022]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 0",
        }}
      >
        <SceneTitleBlock
          badge="LESSON 15 · AI ENGINEERING"
          title="HOW DOES A SELF-DRIVING CAR KNOW?"
          subtitle="AUTONOMOUS PERCEPTION ON AN UNSEEN ROAD"
          accent={
            isQuestionPhase
              ? INF_C.cyanNeon
              : isSignDetected
                ? INF_C.crimson
                : INF_C.cyan
          }
        />

        {/* Hero Autonomous Vehicle & Road LiDAR HUD */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            opacity: interpolate(hudEnter, [0, 1], [0, 1]),
            transform: `scale(${interpolate(hudEnter, [0, 1], [0.9, 1])})`,
          }}
        >
          <AutonomousCarHud
            width={780}
            height={410}
            stopSignActive={isSignDetected}
            locked={isQuestionPhase}
          />

          <div style={{ display: "flex", gap: 12 }}>
            <PillTag text="NEW ROAD" accent={INF_C.cyan} active />
            <PillTag text="STOP SIGN AHEAD" accent={INF_C.crimson} active={isSignDetected} />
            <PillTag text="REAL-TIME VISION" accent={INF_C.emerald} active={isQuestionPhase} />
          </div>
        </div>

        {/* Two-Step Perception Strip */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            opacity: interpolate(signPhaseEnter, [0, 1], [0.25, 1]),
            transform: `translateY(${interpolate(signPhaseEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <HoloPanel3D
            accent={INF_C.cyan}
            glow={voiceSec < 3.4}
            style={{ padding: "18px 20px" }}
          >
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: INF_C.cyanBright,
                marginBottom: 6,
              }}
            >
              SENSOR INPUT
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 24,
                fontWeight: 700,
                color: INF_C.text,
                lineHeight: 1.2,
              }}
            >
              Unseen Street Camera Feed
            </div>
          </HoloPanel3D>

          <HoloPanel3D
            accent={INF_C.crimson}
            glow={isSignDetected}
            style={{ padding: "18px 20px" }}
          >
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: INF_C.crimsonBright,
                marginBottom: 6,
              }}
            >
              TARGET DETECTED
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 24,
                fontWeight: 700,
                color: INF_C.text,
                lineHeight: 1.2,
              }}
            >
              Red Octagon: Stop Sign
            </div>
          </HoloPanel3D>
        </div>

        {/* Bottom Hook Question Card */}
        <HoloPanel3D
          accent={INF_C.cyanNeon}
          glow={isQuestionPhase}
          style={{
            width: "100%",
            padding: "24px 28px",
            textAlign: "center",
            opacity: interpolate(questionEnter, [0, 1], [0.18, 1]),
            transform: `translateY(${interpolate(questionEnter, [0, 1], [24, 0])}px) scale(${interpolate(questionEnter, [0, 1], [0.95, 1])})`,
          }}
        >
          <div
            style={{
              fontFamily: INF_MONO,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: INF_C.cyanBright,
              marginBottom: 6,
            }}
          >
            THE CORE MYSTERY
          </div>
          <div
            style={{
              fontFamily: INF_DISPLAY,
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: "0.02em",
              color: INF_C.text,
              textShadow: `0 0 32px ${INF_C.cyanGlow}`,
            }}
          >
            HOW DID IT RECOGNIZE IT?
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

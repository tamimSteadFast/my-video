import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  HoloLabel,
  SPRING_CRISP,
  SPRING_DOC,
  SceneFrame,
  useSpVoice,
} from "../components/HoloPrimitives3D";
import { SP_C, SP_DISPLAY, SP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.3, type: "whoosh", volume: 0.22 },
  { atSec: 3.4, type: "click", volume: 0.24 },
  { atSec: 7.4, type: "pop", volume: 0.26 },
];

const MiniDial: React.FC<{
  readonly label: string;
  readonly value: string;
  readonly angle: number;
  readonly accent: string;
}> = ({ label, value, angle, accent }) => {
  const r = 46;
  const circ = 2 * Math.PI * r;
  const dash = circ * (0.25 + (angle / 360) * 0.6);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 116,
          height: 116,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width={116} height={116} viewBox="0 0 116 116">
          <circle
            cx={58}
            cy={58}
            r={r}
            fill="rgba(4, 11, 30, 0.9)"
            stroke="rgba(148, 163, 184, 0.2)"
            strokeWidth={6}
          />
          <circle
            cx={58}
            cy={58}
            r={r}
            fill="none"
            stroke={accent}
            strokeWidth={6}
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            transform="rotate(-90 58 58)"
          />
        </svg>
        <div
          style={{
            position: "absolute",
            fontFamily: SP_MONO,
            fontSize: 22,
            fontWeight: 700,
            color: SP_C.text,
          }}
        >
          {value}
        </div>
      </div>
      <div
        style={{
          fontFamily: SP_MONO,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: accent,
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const Scene02Definition: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useSpVoice("scene2");

  const coreEnter = spring({ frame, fps, config: SPRING_DOC });
  const matrixEnter = spring({
    frame: Math.max(0, frame - Math.round(2.4 * fps)),
    fps,
    config: SPRING_DOC,
  });
  const tokenEnter = spring({
    frame: Math.max(0, frame - Math.round(6.6 * fps)),
    fps,
    config: SPRING_CRISP,
  });

  const pulseOffset = -(frame * 4);
  const dialSweep = Math.sin(voiceSec * 1.4) * 55 + 145;
  const emittedTokens = ["The", "future", "looks", "Bright"];

  return (
    <SceneFrame sceneId="scene2" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 0",
        }}
      >
        <HoloLabel text="GENERATION PIPELINE" accent={SP_C.cyan} size="md" />

        {/* Stage 1: LLM Neural Engine */}
        <HoloCard3D
          accent={SP_C.skyBlue}
          glow={voiceSec < 4.5}
          style={{
            width: 740,
            padding: "26px 34px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(coreEnter, [0, 1], [0, 1]),
            translate: `0px ${interpolate(coreEnter, [0, 1], [20, 0])}px`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: SP_MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: SP_C.skyBlue,
              }}
            >
              STAGE 01
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: SP_DISPLAY,
                fontSize: 38,
                fontWeight: 700,
                color: SP_C.text,
              }}
            >
              LLM NEURAL CORE
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 8,
              alignItems: "flex-end",
              height: 54,
            }}
          >
            {[0.45, 0.85, 0.65, 1, 0.55, 0.78].map((h, i) => {
              const barScale = 0.55 + 0.45 * Math.sin(voiceSec * 3.2 + i * 1.1);
              return (
                <div
                  key={i}
                  style={{
                    width: 12,
                    height: Math.round(54 * h * barScale),
                    borderRadius: 6,
                    background: `linear-gradient(180deg, ${SP_C.cyanBright}, ${SP_C.neonBlue})`,
                    boxShadow: `0 0 12px ${SP_C.cyan}66`,
                  }}
                />
              );
            })}
          </div>
        </HoloCard3D>

        {/* Energy Conduit 1 */}
        <svg width={60} height={68} viewBox="0 0 60 68">
          <line
            x1={30}
            y1={0}
            x2={30}
            y2={68}
            stroke={SP_C.cyan}
            strokeWidth={4}
            strokeDasharray="10 10"
            strokeDashoffset={pulseOffset}
            strokeLinecap="round"
          />
        </svg>

        {/* Stage 2: 3D Sampling Configuration Console */}
        <HoloCard3D
          accent={SP_C.cyan}
          glow={voiceSec >= 2.4 && voiceSec < 8.5}
          style={{
            width: 780,
            padding: "32px 36px",
            opacity: interpolate(matrixEnter, [0, 1], [0, 1]),
            scale: `${interpolate(matrixEnter, [0, 1], [0.92, 1])}`,
          }}
        >
          <div
            style={{
              textAlign: "center",
              fontFamily: SP_MONO,
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: SP_C.cyan,
              marginBottom: 24,
            }}
          >
            SAMPLING CONFIGURATION
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
            }}
          >
            <MiniDial label="TEMP" value="0.7" angle={dialSweep} accent={SP_C.cyan} />
            <MiniDial label="TOP-K" value="40" angle={210} accent={SP_C.skyBlue} />
            <MiniDial label="TOP-P" value="0.9" angle={290} accent={SP_C.neonBlue} />
          </div>
        </HoloCard3D>

        {/* Energy Conduit 2 */}
        <svg width={60} height={68} viewBox="0 0 60 68">
          <line
            x1={30}
            y1={0}
            x2={30}
            y2={68}
            stroke={SP_C.cyanBright}
            strokeWidth={4}
            strokeDasharray="10 10"
            strokeDashoffset={pulseOffset}
            strokeLinecap="round"
          />
        </svg>

        {/* Stage 3: Next-Token Selector Output Stream */}
        <HoloCard3D
          accent={SP_C.cyanBright}
          glow={voiceSec >= 6.6}
          style={{
            width: 780,
            padding: "26px 32px",
            opacity: interpolate(tokenEnter, [0, 1], [0, 1]),
            translate: `0px ${interpolate(tokenEnter, [0, 1], [22, 0])}px`,
          }}
        >
          <div
            style={{
              fontFamily: SP_MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.16em",
              color: SP_C.cyanBright,
              marginBottom: 16,
              textAlign: "center",
            }}
          >
            NEXT TOKEN SELECTION
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 16,
              flexWrap: "wrap",
            }}
          >
            {emittedTokens.map((tok, i) => {
              const isSelected = i === emittedTokens.length - 1;
              const chipPop = spring({
                frame: Math.max(0, frame - Math.round((7.2 + i * 0.45) * fps)),
                fps,
                config: SPRING_CRISP,
              });
              return (
                <div
                  key={tok}
                  style={{
                    padding: "12px 22px",
                    borderRadius: 14,
                    background: isSelected
                      ? `linear-gradient(135deg, ${SP_C.cyan}40, ${SP_C.neonBlue}40)`
                      : "rgba(7, 19, 48, 0.85)",
                    border: `1.5px solid ${isSelected ? SP_C.cyanBright : SP_C.borderBlue}`,
                    boxShadow: isSelected ? `0 0 28px ${SP_C.cyan}66` : "none",
                    fontFamily: SP_MONO,
                    fontSize: 26,
                    fontWeight: 700,
                    color: SP_C.text,
                    opacity: interpolate(chipPop, [0, 1], [0, 1]),
                    scale: `${interpolate(chipPop, [0, 1], [0.8, 1])}`,
                  }}
                >
                  {tok}
                </div>
              );
            })}
          </div>
        </HoloCard3D>
      </div>
    </SceneFrame>
  );
};

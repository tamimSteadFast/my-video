import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useRepVoice,
} from "../components/RepetitionPrimitives3D";
import { REP_C, REP_DISPLAY, REP_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 3.2, type: "riser", volume: 0.26 },
  { atSec: 6.2, type: "click", volume: 0.28 },
];

export const Scene07OverPenaltyWarning: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useRepVoice("scene7");

  const gaugeEnter = spring({
    frame: Math.max(0, frame - Math.round(0.45 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const warnEnter = spring({
    frame: Math.max(0, frame - Math.round(4.6 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  // Penalty gauge needle pushes from safe 0.5 into extreme danger 1.95
  const penaltyLevel = interpolate(voiceSec, [1.2, 4.8, 8.5], [0.45, 1.75, 1.95], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const needlePct = (penaltyLevel / 2.0) * 100;
  const isDanger = penaltyLevel >= 1.25;
  const pulse = 0.65 + 0.35 * Math.sin(frame * 0.32);

  return (
    <SceneFrame
      sceneId="scene7"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.99, 1.022]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 0",
        }}
      >
        <SceneTitleBlock
          badge="CRITICAL WARNING"
          title="TOO MUCH PENALTY"
          subtitle="HIGHER PENALTY ≠ BETTER OUTPUT"
          accent={REP_C.crimson}
        />

        {/* Penalty Calibration Gauge */}
        <HoloPanel3D
          accent={isDanger ? REP_C.crimson : REP_C.emerald}
          glow={isDanger}
          style={{
            width: "100%",
            padding: "26px 26px",
            opacity: interpolate(gaugeEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(gaugeEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: isDanger ? REP_C.crimsonBright : REP_C.emeraldBright,
                }}
              >
                CALIBRATION SPECTRUM
              </div>
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 42,
                  fontWeight: 700,
                  color: isDanger ? REP_C.crimsonBright : REP_C.text,
                  marginTop: 4,
                }}
              >
                penalty = {penaltyLevel.toFixed(2)}
              </div>
            </div>
            <PillTag
              text={isDanger ? "⚠ OVER-PENALIZED" : "BALANCED"}
              accent={isDanger ? REP_C.crimson : REP_C.emerald}
            />
          </div>

          {/* 3-Zone Spectrum Bar */}
          <div style={{ position: "relative", paddingTop: 18, paddingBottom: 12 }}>
            <div
              style={{
                width: "100%",
                height: 28,
                borderRadius: 999,
                display: "grid",
                gridTemplateColumns: "35% 25% 40%",
                overflow: "hidden",
                border: `1.5px solid ${REP_C.borderSubtle}`,
              }}
            >
              <div style={{ background: `${REP_C.emerald}88` }} />
              <div style={{ background: `${REP_C.amber}88` }} />
              <div
                style={{
                  background: `rgba(244, 63, 94, ${(0.55 + (isDanger ? pulse * 0.35 : 0)).toFixed(2)})`,
                }}
              />
            </div>

            {/* Moving Needle */}
            <div
              style={{
                position: "absolute",
                top: 8,
                left: `calc(${needlePct.toFixed(1)}% - 5px)`,
                width: 10,
                height: 48,
                borderRadius: 6,
                background: "#FFFFFF",
                boxShadow: `0 0 22px ${isDanger ? REP_C.crimson : REP_C.emerald}`,
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: REP_MONO,
              fontSize: 14,
              fontWeight: 700,
              marginTop: 8,
            }}
          >
            <span style={{ color: REP_C.emeraldBright }}>0.0 – 0.7 SWEET SPOT</span>
            <span style={{ color: REP_C.amberBright }}>0.8 – 1.2 CAREFUL</span>
            <span style={{ color: REP_C.crimsonBright }}>1.5 – 2.0 DANGER</span>
          </div>
        </HoloPanel3D>

        {/* Corrupted Technical Terms Preview */}
        <HoloPanel3D
          accent={REP_C.crimson}
          glow={isDanger}
          style={{
            width: "100%",
            padding: "24px 26px",
            opacity: interpolate(warnEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(warnEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: REP_MONO,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: REP_C.crimsonBright,
              marginBottom: 14,
            }}
          >
            WHAT GOES WRONG AT HIGH PENALTY
          </div>

          {/* Broken Technical Terms Box */}
          <div
            style={{
              padding: "18px 20px",
              borderRadius: 16,
              background: "rgba(4, 7, 18, 0.85)",
              border: `1.5px solid ${REP_C.crimson}66`,
              fontFamily: REP_MONO,
              fontSize: 20,
              lineHeight: 1.6,
              color: REP_C.textMuted,
              marginBottom: 18,
            }}
          >
            Call the{" "}
            <span style={{ textDecoration: "line-through", color: REP_C.crimson }}>API</span>{" "}
            <span style={{ color: REP_C.amberBright }}>widget-gateway</span> to parse{" "}
            <span style={{ textDecoration: "line-through", color: REP_C.crimson }}>JSON</span>{" "}
            <span style={{ color: REP_C.amberBright }}>curly-text</span>{" "}
            <span style={{ textDecoration: "line-through", color: REP_C.crimson }}>tokens</span>.
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            <div
              style={{
                padding: "16px 14px",
                borderRadius: 16,
                background: `${REP_C.crimson}1A`,
                border: `1.5px solid ${REP_C.crimson}88`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 13,
                  fontWeight: 700,
                  color: REP_C.crimsonBright,
                }}
              >
                RISK 01
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 24,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 4,
                }}
              >
                Unnatural Phrasing
              </div>
            </div>

            <div
              style={{
                padding: "16px 14px",
                borderRadius: 16,
                background: `${REP_C.crimson}1A`,
                border: `1.5px solid ${REP_C.crimson}88`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: REP_MONO,
                  fontSize: 13,
                  fontWeight: 700,
                  color: REP_C.crimsonBright,
                }}
              >
                RISK 02
              </div>
              <div
                style={{
                  fontFamily: REP_DISPLAY,
                  fontSize: 24,
                  fontWeight: 700,
                  color: REP_C.text,
                  marginTop: 4,
                }}
              >
                Avoids Tech Terms
              </div>
            </div>
          </div>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

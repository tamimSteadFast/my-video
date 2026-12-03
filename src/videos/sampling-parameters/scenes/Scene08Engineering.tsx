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
  { atSec: 0.35, type: "riser", volume: 0.22 },
  { atSec: 5.5, type: "click", volume: 0.24 },
  { atSec: 11.2, type: "chime", volume: 0.28 },
];

export const Scene08Engineering: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useSpVoice("scene8");

  const splitEnter = spring({ frame, fps, config: SPRING_DOC });
  const converge = spring({
    frame: Math.max(0, frame - Math.round(10.5 * fps)),
    fps,
    config: SPRING_CRISP,
  });

  const precisionLit = voiceSec >= 2.0 && voiceSec < 6.2;
  const creativeLit = voiceSec >= 6.2 && voiceSec < 10.5;
  const unifiedLit = voiceSec >= 10.5;

  const ringOffset = interpolate(converge, [0, 1], [150, 96]);
  const spin = (frame * 0.7) % 360;

  return (
    <SceneFrame sceneId="scene8" hasVoiceover={hasVoiceover} hasSfx={hasSfx} sfx={SFX_CUES}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 0",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <HoloLabel text="AI ENGINEERING" accent={SP_C.cyan} size="sm" />
          <div
            style={{
              fontFamily: SP_DISPLAY,
              fontSize: 48,
              fontWeight: 700,
              color: SP_C.text,
              textShadow: `0 0 28px ${SP_C.cyan}55`,
            }}
          >
            RESPONSE CONTROL
          </div>
        </div>

        {/* Dual-Mode Calibration Cards */}
        <div
          style={{
            width: 820,
            display: "flex",
            gap: 22,
            opacity: interpolate(splitEnter, [0, 1], [0, 1]),
          }}
        >
          <HoloCard3D
            accent={SP_C.cyan}
            glow={precisionLit || unifiedLit}
            style={{
              flex: 1,
              padding: "28px 24px",
              textAlign: "center",
              opacity: creativeLit ? 0.55 : 1,
              scale: precisionLit ? "1.04" : "1",
            }}
          >
            <div style={{ fontFamily: SP_MONO, fontSize: 16, fontWeight: 700, color: SP_C.cyan, letterSpacing: "0.14em" }}>
              LOW TEMP
            </div>
            <div style={{ marginTop: 10, fontFamily: SP_DISPLAY, fontSize: 36, fontWeight: 700, color: SP_C.text }}>
              PRECISION
            </div>
            <div style={{ marginTop: 16, fontFamily: SP_MONO, fontSize: 22, fontWeight: 700, color: SP_C.cyanBright }}>
              0.1 — 0.3
            </div>
          </HoloCard3D>

          <HoloCard3D
            accent={SP_C.skyBlue}
            glow={creativeLit || unifiedLit}
            style={{
              flex: 1,
              padding: "28px 24px",
              textAlign: "center",
              opacity: precisionLit ? 0.55 : 1,
              scale: creativeLit ? "1.04" : "1",
            }}
          >
            <div style={{ fontFamily: SP_MONO, fontSize: 16, fontWeight: 700, color: SP_C.skyBlue, letterSpacing: "0.14em" }}>
              HIGH TEMP
            </div>
            <div style={{ marginTop: 10, fontFamily: SP_DISPLAY, fontSize: 36, fontWeight: 700, color: SP_C.text }}>
              CREATIVE
            </div>
            <div style={{ marginTop: 16, fontFamily: SP_MONO, fontSize: 22, fontWeight: 700, color: SP_C.skyBlue }}>
              0.8 — 1.2
            </div>
          </HoloCard3D>
        </div>

        {/* Interlocking 3D Rings: MODEL + CONFIGURATION */}
        <div
          style={{
            position: "relative",
            width: 820,
            height: 430,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Ambient fusion bloom */}
          <div
            style={{
              position: "absolute",
              width: 340,
              height: 340,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${SP_C.cyan}42 0%, transparent 70%)`,
              filter: "blur(28px)",
              opacity: interpolate(converge, [0, 1], [0.25, 1]),
            }}
          />

          {/* Left Ring: MODEL */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              width: 320,
              height: 320,
              marginLeft: -160 - ringOffset,
              borderRadius: "50%",
              border: `3px solid ${SP_C.skyBlue}`,
              background: "radial-gradient(circle, rgba(37, 99, 235, 0.22), rgba(4, 11, 30, 0.65))",
              boxShadow: `0 0 36px ${SP_C.neonBlue}66`,
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              paddingLeft: 44,
            }}
          >
            <div
              style={{
                fontFamily: SP_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: SP_C.text,
              }}
            >
              MODEL
            </div>
          </div>

          {/* Right Ring: CONFIGURATION */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              width: 320,
              height: 320,
              marginLeft: -160 + ringOffset,
              borderRadius: "50%",
              border: `3px solid ${SP_C.cyan}`,
              background: "radial-gradient(circle, rgba(0, 212, 255, 0.24), rgba(4, 11, 30, 0.65))",
              boxShadow: `0 0 36px ${SP_C.cyan}66`,
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingRight: 42,
            }}
          >
            <div
              style={{
                fontFamily: SP_DISPLAY,
                fontSize: 30,
                fontWeight: 700,
                color: SP_C.text,
              }}
            >
              CONFIG
            </div>
          </div>

          {/* Center Fusion Core */}
          <div
            style={{
              position: "relative",
              zIndex: 5,
              width: 112,
              height: 112,
              borderRadius: "50%",
              border: `2px dashed ${SP_C.cyanBright}`,
              background: `radial-gradient(circle, ${SP_C.cyanBright}55 0%, ${SP_C.bgDeep}EE 75%)`,
              boxShadow: `0 0 34px ${SP_C.cyan}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: interpolate(converge, [0, 1], [0, 1]),
              scale: `${interpolate(converge, [0, 1], [0.5, 1])}`,
              rotate: `${spin * 0.2}deg`,
            }}
          >
            <span
              style={{
                fontFamily: SP_MONO,
                fontSize: 28,
                fontWeight: 700,
                color: SP_C.text,
                rotate: `${-spin * 0.2}deg`,
              }}
            >
              AI
            </span>
          </div>
        </div>

        {/* Bottom Unified Result Badge */}
        <HoloCard3D
          accent={SP_C.cyanBright}
          glow={unifiedLit}
          style={{
            padding: "20px 44px",
            opacity: interpolate(converge, [0, 1], [0, 1]),
            translate: `0px ${interpolate(converge, [0, 1], [20, 0])}px`,
          }}
        >
          <div
            style={{
              fontFamily: SP_DISPLAY,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: SP_C.text,
              textShadow: `0 0 24px ${SP_C.cyan}66`,
            }}
          >
            PRODUCTION AI SYSTEM
          </div>
        </HoloCard3D>
      </div>
    </SceneFrame>
  );
};

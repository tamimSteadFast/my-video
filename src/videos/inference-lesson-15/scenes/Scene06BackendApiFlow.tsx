import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  AiProcessorCore,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_LASER,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  StopSignVector,
  useInfVoice,
} from "../components/InferencePrimitives3D";
import { INF_C, INF_DISPLAY, INF_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.5, type: "click", volume: 0.24 },
  { atSec: 7.4, type: "pop", volume: 0.24 },
  { atSec: 10.2, type: "chime", volume: 0.34 },
];

export const Scene06BackendApiFlow: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useInfVoice("scene6");
  const t = frame / fps;

  const flowEnter = spring({
    frame: Math.max(0, frame - Math.round(0.4 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const apiEnter = spring({
    frame: Math.max(0, frame - Math.round(4.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const jsonEnter = spring({
    frame: Math.max(0, frame - Math.round(8.6 * fps)),
    fps,
    config: SPRING_LASER,
  });

  const isUploadActive = voiceSec >= 4.2 && voiceSec < 7.2;
  const isModelActive = voiceSec >= 7.0 && voiceSec < 9.5;
  const isJsonActive = voiceSec >= 9.2;

  const packetPhase = (t * 0.78) % 1;

  const jsonRevealLines = Math.floor(
    interpolate(voiceSec, [8.8, 12.2], [1, 6.9], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <SceneFrame
      sceneId="scene6"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.986, 1.02]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 0",
        }}
      >
        <SceneTitleBlock
          badge="SOFTWARE ENGINEERING"
          title="BACKEND API INTEGRATION"
          subtitle="FROM IMAGE UPLOAD TO JSON INFERENCE RESPONSE"
          accent={isJsonActive ? INF_C.emeraldBright : INF_C.skyBright}
        />

        {/* 3-Node Backend Pipeline */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            opacity: interpolate(flowEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(flowEnter, [0, 1], [16, 0])}px)`,
          }}
        >
          {/* Node 1: User Upload */}
          <HoloPanel3D
            accent={INF_C.cyanNeon}
            glow={isUploadActive}
            style={{
              width: 230,
              padding: "18px 14px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              textAlign: "center",
            }}
          >
            <PillTag text="01 · USER" accent={INF_C.cyanNeon} />
            <StopSignVector size={84} showReticle />
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 21,
                fontWeight: 700,
                color: INF_C.text,
              }}
            >
              Image Upload
            </div>
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 12,
                color: INF_C.cyanBright,
              }}
            >
              stop_sign.jpg
            </div>
          </HoloPanel3D>

          {/* Request Arrow 1 */}
          <svg width={44} height={24} viewBox="0 0 44 24" style={{ flexShrink: 0 }}>
            <line x1={2} y1={12} x2={34} y2={12} stroke={INF_C.cyanNeon} strokeWidth={2.8} strokeDasharray="5 4" />
            <polygon points="30,6 42,12 30,18" fill={INF_C.cyanBright} />
            <circle cx={4 + packetPhase * 28} cy={12} r={4} fill={INF_C.text} />
          </svg>

          {/* Node 2: Backend API */}
          <HoloPanel3D
            accent={INF_C.skyBright}
            glow={isUploadActive || isModelActive}
            style={{
              width: 245,
              padding: "18px 14px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              textAlign: "center",
              opacity: interpolate(apiEnter, [0, 1], [0.35, 1]),
            }}
          >
            <PillTag text="02 · BACKEND" accent={INF_C.skyBright} />
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 20,
                background: "rgba(14, 165, 233, 0.16)",
                border: `2px solid ${INF_C.skyBright}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: INF_MONO,
                  fontSize: 14,
                  fontWeight: 700,
                  color: INF_C.skyBright,
                }}
              >
                POST
              </span>
              <span
                style={{
                  fontFamily: INF_MONO,
                  fontSize: 11,
                  color: INF_C.text,
                }}
              >
                /predict
              </span>
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 21,
                fontWeight: 700,
                color: INF_C.text,
              }}
            >
              API Gateway
            </div>
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 12,
                color: INF_C.textMuted,
              }}
            >
              FastAPI / REST
            </div>
          </HoloPanel3D>

          {/* Request Arrow 2 */}
          <svg width={44} height={24} viewBox="0 0 44 24" style={{ flexShrink: 0 }}>
            <line x1={2} y1={12} x2={34} y2={12} stroke={INF_C.emeraldBright} strokeWidth={2.8} strokeDasharray="5 4" />
            <polygon points="30,6 42,12 30,18" fill={INF_C.emeraldBright} />
            <circle cx={4 + ((packetPhase + 0.5) % 1) * 28} cy={12} r={4} fill={INF_C.emeraldBright} />
          </svg>

          {/* Node 3: Trained Model */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <AiProcessorCore
              size={225}
              mode={isJsonActive ? "predict" : "api"}
              statusLabel={isJsonActive ? "200 OK" : "ML MODEL"}
              particleSpeed={1.6}
            />
          </div>
        </div>

        {/* Live JSON Response Terminal */}
        <HoloPanel3D
          accent={isJsonActive ? INF_C.emeraldBright : INF_C.skyBright}
          glow={isJsonActive}
          style={{
            width: "100%",
            padding: "24px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
            opacity: interpolate(jsonEnter, [0, 1], [0.25, 1]),
            transform: `translateY(${interpolate(jsonEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${INF_C.borderSubtle}`,
              paddingBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: INF_C.crimson }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: INF_C.amber }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: INF_C.emerald }} />
              <span
                style={{
                  fontFamily: INF_MONO,
                  fontSize: 15,
                  fontWeight: 700,
                  color: INF_C.textMuted,
                  marginLeft: 8,
                }}
              >
                JSON INFERENCE RESPONSE
              </span>
            </div>
            <PillTag
              text={isJsonActive ? "HTTP 200 OK" : "AWAITING RESULT"}
              accent={isJsonActive ? INF_C.emerald : INF_C.skyBright}
            />
          </div>

          <div
            style={{
              fontFamily: INF_MONO,
              fontSize: 22,
              lineHeight: 1.6,
              color: INF_C.text,
              background: "rgba(2, 8, 23, 0.85)",
              borderRadius: 16,
              padding: "18px 22px",
              border: `1px solid ${INF_C.emerald}33`,
            }}
          >
            <div style={{ color: INF_C.textDim }}>{"{"}</div>
            {jsonRevealLines >= 2 ? (
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: INF_C.cyanBright }}>"status"</span>:{" "}
                <span style={{ color: INF_C.emeraldBright }}>"success"</span>,
              </div>
            ) : null}
            {jsonRevealLines >= 3 ? (
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: INF_C.cyanBright }}>"prediction"</span>:{" "}
                <span style={{ color: INF_C.amberBright }}>"stop_sign"</span>,
              </div>
            ) : null}
            {jsonRevealLines >= 4 ? (
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: INF_C.cyanBright }}>"confidence"</span>:{" "}
                <span style={{ color: INF_C.emeraldBright }}>0.994</span>,
              </div>
            ) : null}
            {jsonRevealLines >= 5 ? (
              <div style={{ paddingLeft: 24 }}>
                <span style={{ color: INF_C.cyanBright }}>"latency_ms"</span>:{" "}
                <span style={{ color: INF_C.skyBright }}>18</span>
              </div>
            ) : null}
            <div style={{ color: INF_C.textDim }}>{"}"}</div>
          </div>
        </HoloPanel3D>

        {/* Bottom Production Loop Summary */}
        <HoloPanel3D
          accent={INF_C.emerald}
          glow={isJsonActive}
          style={{
            width: "100%",
            padding: "18px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: INF_MONO,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: INF_C.emeraldBright,
              }}
            >
              PRODUCTION WORKFLOW
            </div>
            <div
              style={{
                fontFamily: INF_DISPLAY,
                fontSize: 26,
                fontWeight: 700,
                color: INF_C.text,
              }}
            >
              Client → Backend API → Model → JSON Result
            </div>
          </div>
          <PillTag text="REST API ✓" accent={INF_C.emerald} />
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

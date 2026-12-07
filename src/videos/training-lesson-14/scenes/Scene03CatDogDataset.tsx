import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  CatDogGlyph,
  HoloPanel3D,
  PillTag,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useTrnVoice,
} from "../components/TrainingPrimitives3D";
import { TRN_C, TRN_DISPLAY, TRN_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 4.4, type: "click", volume: 0.22 },
  { atSec: 8.8, type: "pop", volume: 0.26 },
  { atSec: 12.6, type: "chime", volume: 0.3 },
];

const DATASET_ITEMS: readonly {
  readonly id: string;
  readonly kind: "cat" | "dog";
  readonly label: string;
  readonly variant: number;
}[] = [
  { id: "IMG_001", kind: "cat", label: "CAT", variant: 0 },
  { id: "IMG_002", kind: "dog", label: "DOG", variant: 1 },
  { id: "IMG_003", kind: "cat", label: "CAT", variant: 1 },
  { id: "IMG_004", kind: "dog", label: "DOG", variant: 0 },
  { id: "IMG_005", kind: "dog", label: "DOG", variant: 1 },
  { id: "IMG_006", kind: "cat", label: "CAT", variant: 0 },
];

export const Scene03CatDogDataset: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps, voiceSec } = useTrnVoice("scene3");

  // Labels lock onto each card sequentially starting around 7.5s
  const labelPhaseStart = 7.4;
  const labelActive = voiceSec >= labelPhaseStart;
  const countUp = Math.min(
    10000,
    Math.floor(interpolate(voiceSec, [3.2, 8.2], [120, 10000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })),
  );

  const footerEnter = spring({
    frame: Math.max(0, frame - Math.round(11.6 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  return (
    <SceneFrame
      sceneId="scene3"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      // Slow cinematic zoom in as specified in Scene 1 (Dataset)
      camZoom={[0.96, 1.055]}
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
          badge="SCENE 01 · LABELED DATASET"
          title="CAT & DOG DATASET"
          subtitle="COLLECTING IMAGES WITH GROUND-TRUTH LABELS"
          accent={TRN_C.cyan}
        />

        {/* Telemetry Header Strip */}
        <div
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 20px",
            borderRadius: 18,
            background: "rgba(6, 18, 44, 0.82)",
            border: `1px solid ${TRN_C.cyan}44`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: TRN_C.cyanNeon,
                boxShadow: `0 0 12px ${TRN_C.cyanNeon}`,
              }}
            />
            <span
              style={{
                fontFamily: TRN_MONO,
                fontSize: 16,
                fontWeight: 700,
                color: TRN_C.text,
                letterSpacing: "0.08em",
              }}
            >
              SAMPLES: {countUp.toLocaleString()}+
            </span>
          </div>
          <PillTag
            text={labelActive ? "LABELS EXTRACTED ✓" : "LOADING IMAGES..."}
            accent={labelActive ? TRN_C.cyanNeon : TRN_C.blueBright}
          />
        </div>

        {/* 3x2 Holographic Cat & Dog Dataset Grid */}
        <div
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          {DATASET_ITEMS.map((item, idx) => {
            const cardEnter = spring({
              frame: Math.max(0, frame - Math.round((0.8 + idx * 0.28) * fps)),
              fps,
              config: SPRING_SNAPPY,
            });
            const labelEnter = spring({
              frame: Math.max(
                0,
                frame - Math.round((labelPhaseStart + idx * 0.26) * fps),
              ),
              fps,
              config: SPRING_SNAPPY,
            });
            const isCat = item.kind === "cat";
            const accent = isCat ? TRN_C.cyanNeon : TRN_C.blueBright;

            // Animated holographic scanline sweeping vertically on each card
            const scanY = ((frame * 3 + idx * 24) % 160) - 20;

            return (
              <HoloPanel3D
                key={item.id}
                accent={accent}
                glow={labelEnter > 0.7}
                style={{
                  padding: "16px 18px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  opacity: interpolate(cardEnter, [0, 1], [0, 1]),
                  transform: `translateY(${interpolate(cardEnter, [0, 1], [24, 0])}px) scale(${interpolate(cardEnter, [0, 1], [0.92, 1])})`,
                }}
              >
                {/* Scan beam */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: scanY,
                    height: 2,
                    background: `linear-gradient(90deg, transparent, ${accent}AA, transparent)`,
                    opacity: 0.55,
                    pointerEvents: "none",
                  }}
                />

                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 13,
                      fontWeight: 700,
                      color: TRN_C.textDim,
                    }}
                  >
                    {item.id}
                  </span>
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 12,
                      fontWeight: 700,
                      color: accent,
                    }}
                  >
                    224×224
                  </span>
                </div>

                <CatDogGlyph
                  kind={item.kind}
                  size={96}
                  accent={accent}
                  variant={item.variant}
                />

                {/* Animated Ground-Truth Data Label */}
                <div
                  style={{
                    width: "100%",
                    padding: "8px 12px",
                    borderRadius: 12,
                    background: labelEnter > 0.1 ? `${accent}24` : "rgba(2, 8, 23, 0.72)",
                    border: `1.5px solid ${labelEnter > 0.1 ? accent : "rgba(100,130,173,0.28)"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: interpolate(labelEnter, [0, 1], [0.45, 1]),
                    transform: `scale(${interpolate(labelEnter, [0, 1], [0.94, 1])})`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 13,
                      fontWeight: 600,
                      color: TRN_C.textMuted,
                    }}
                  >
                    LABEL
                  </span>
                  <span
                    style={{
                      fontFamily: TRN_MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: labelEnter > 0.1 ? TRN_C.text : TRN_C.textDim,
                    }}
                  >
                    {labelEnter > 0.1 ? item.label : "PENDING"}
                  </span>
                </div>
              </HoloPanel3D>
            );
          })}
        </div>

        {/* Bottom Training Launch Strip */}
        <HoloPanel3D
          accent={TRN_C.cyanNeon}
          glow={voiceSec >= 11.8}
          style={{
            width: "100%",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(footerEnter, [0, 1], [0.2, 1]),
            transform: `translateY(${interpolate(footerEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TRN_DISPLAY,
              fontSize: 22,
              fontWeight: 700,
              color: TRN_C.text,
            }}
          >
            Labeled Dataset → Training Pipeline
          </div>
          <span
            style={{
              fontFamily: TRN_MONO,
              fontSize: 15,
              fontWeight: 700,
              color: TRN_C.cyanBright,
            }}
          >
            READY →
          </span>
        </HoloPanel3D>
      </div>
    </SceneFrame>
  );
};

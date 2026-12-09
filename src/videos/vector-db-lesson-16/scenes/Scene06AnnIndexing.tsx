import React from "react";
import { interpolate, spring } from "remotion";
import type { SfxCue } from "../../../components/SfxLayer";
import {
  HoloCard3D,
  PillTag,
  SPRING_BOUNCY,
  SPRING_CINEMATIC,
  SPRING_SNAPPY,
  SceneFrame,
  SceneTitleBlock,
  useVecVoice,
} from "../components/VectorDbPrimitives3D";
import { VDB_C, VDB_DISPLAY, VDB_MONO } from "../config";

const SFX_CUES: readonly SfxCue[] = [
  { atSec: 0.25, type: "whoosh", volume: 0.22 },
  { atSec: 5.5, type: "pop", volume: 0.26 },
  { atSec: 9.2, type: "chime", volume: 0.32 },
];

export const Scene06AnnIndexing: React.FC<{
  readonly hasVoiceover?: boolean;
  readonly hasSfx?: boolean;
}> = ({ hasVoiceover = true, hasSfx = true }) => {
  const { frame, fps } = useVecVoice("scene6");

  const annEnter = spring({
    frame: Math.max(0, frame - Math.round(0.35 * fps)),
    fps,
    config: SPRING_CINEMATIC,
  });

  const hnswEnter = spring({
    frame: Math.max(0, frame - Math.round(5.4 * fps)),
    fps,
    config: SPRING_SNAPPY,
  });

  const ivfEnter = spring({
    frame: Math.max(0, frame - Math.round(7.4 * fps)),
    fps,
    config: SPRING_BOUNCY,
  });

  return (
    <SceneFrame
      sceneId="scene6"
      hasVoiceover={hasVoiceover}
      hasSfx={hasSfx}
      sfx={SFX_CUES}
      camZoom={[0.988, 1.02]}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 0",
        }}
      >
        <SceneTitleBlock
          badge="HIGH-SCALE INDEXING"
          title="FAST SEARCH ON MILLIONS OF VECTORS"
          subtitle="ANN · APPROXIMATE NEAREST NEIGHBOR"
          accent={VDB_C.cyanNeon}
        />

        {/* Brute Force vs ANN Speed Card */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(annEnter, [0, 1], [0, 1]),
            transform: `translateY(${interpolate(annEnter, [0, 1], [20, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.cyanNeon} padding="20px 24px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <PillTag label="ANN SEARCH ACCELERATION" accent={VDB_C.cyanNeon} />
              <span style={{ fontFamily: VDB_MONO, fontSize: 17, fontWeight: 700, color: VDB_C.emeraldBright }}>
                100× FASTER
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: VDB_MONO, fontSize: 17, color: VDB_C.crimsonBright }}>
                  Exact Brute-Force (O(N))
                </span>
                <div style={{ width: 320, height: 12, borderRadius: 99, background: "rgba(255,255,255,0.08)" }}>
                  <div style={{ width: "92%", height: "100%", borderRadius: 99, background: VDB_C.crimson }} />
                </div>
                <span style={{ fontFamily: VDB_MONO, fontSize: 16, color: VDB_C.textMuted }}>840ms</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: VDB_MONO, fontSize: 17, color: VDB_C.emeraldBright }}>
                  ANN Index (O(log N))
                </span>
                <div style={{ width: 320, height: 12, borderRadius: 99, background: "rgba(255,255,255,0.08)" }}>
                  <div style={{ width: "12%", height: "100%", borderRadius: 99, background: VDB_C.emeraldBright }} />
                </div>
                <span style={{ fontFamily: VDB_MONO, fontSize: 16, color: VDB_C.emeraldBright }}>8ms</span>
              </div>
            </div>
          </HoloCard3D>
        </div>

        {/* HNSW Multi-Layer Graph */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(hnswEnter, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(hnswEnter, [0, 1], [-24, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.violetBright} padding="20px 24px">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
              <div style={{ flex: 1 }}>
                <PillTag label="INDEXING #1 · GRAPH" accent={VDB_C.violetBright} />
                <div style={{ fontFamily: VDB_DISPLAY, fontSize: 32, fontWeight: 700, color: VDB_C.text, marginTop: 10 }}>
                  HNSW
                </div>
                <div style={{ fontFamily: VDB_MONO, fontSize: 15, color: VDB_C.violetBright, marginBottom: 6 }}>
                  Hierarchical Navigable Small World
                </div>
                <div style={{ fontFamily: VDB_DISPLAY, fontSize: 18, color: VDB_C.textMuted, lineHeight: 1.35 }}>
                  Multi-layer highway graph skips directly to dense neighbor clusters.
                </div>
              </div>
              <svg width="200" height="140" viewBox="0 0 200 140">
                <line x1="25" y1="25" x2="175" y2="25" stroke={VDB_C.violetBright} strokeWidth="2" strokeOpacity="0.6" />
                <line x1="25" y1="70" x2="175" y2="70" stroke={VDB_C.cyanNeon} strokeWidth="2" strokeOpacity="0.6" />
                <line x1="25" y1="115" x2="175" y2="115" stroke={VDB_C.emeraldBright} strokeWidth="2" strokeOpacity="0.6" />
                <path d="M 35 25 L 105 25 L 105 70 L 145 70 L 145 115" fill="none" stroke={VDB_C.amberBright} strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="35" cy="25" r="7" fill={VDB_C.violetBright} />
                <circle cx="105" cy="25" r="7" fill={VDB_C.amberBright} />
                <circle cx="105" cy="70" r="7" fill={VDB_C.cyanNeon} />
                <circle cx="145" cy="70" r="7" fill={VDB_C.amberBright} />
                <circle cx="145" cy="115" r="9" fill={VDB_C.emeraldBright} />
              </svg>
            </div>
          </HoloCard3D>
        </div>

        {/* IVF Clustered Partitions */}
        <div
          style={{
            width: "100%",
            opacity: interpolate(ivfEnter, [0, 1], [0, 1]),
            transform: `translateX(${interpolate(ivfEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <HoloCard3D accent={VDB_C.emeraldBright} padding="20px 24px">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
              <div style={{ flex: 1 }}>
                <PillTag label="INDEXING #2 · CLUSTERS" accent={VDB_C.emeraldBright} />
                <div style={{ fontFamily: VDB_DISPLAY, fontSize: 32, fontWeight: 700, color: VDB_C.text, marginTop: 10 }}>
                  IVF
                </div>
                <div style={{ fontFamily: VDB_MONO, fontSize: 15, color: VDB_C.emeraldBright, marginBottom: 6 }}>
                  Inverted File Index
                </div>
                <div style={{ fontFamily: VDB_DISPLAY, fontSize: 18, color: VDB_C.textMuted, lineHeight: 1.35 }}>
                  Partitions space into Voronoi cells & searches only the closest buckets.
                </div>
              </div>
              <svg width="200" height="140" viewBox="0 0 200 140">
                <circle cx="55" cy="48" r="36" fill="rgba(139,92,246,0.12)" stroke={VDB_C.violetBright} strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="142" cy="48" r="36" fill="rgba(16,185,129,0.22)" stroke={VDB_C.emeraldBright} strokeWidth="3" />
                <circle cx="98" cy="102" r="34" fill="rgba(34,211,238,0.12)" stroke={VDB_C.cyanNeon} strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="142" cy="48" r="6" fill={VDB_C.amberBright} />
                <circle cx="132" cy="38" r="4" fill={VDB_C.emeraldBright} />
                <circle cx="154" cy="56" r="4" fill={VDB_C.emeraldBright} />
                <circle cx="136" cy="60" r="4" fill={VDB_C.emeraldBright} />
              </svg>
            </div>
          </HoloCard3D>
        </div>
      </div>
    </SceneFrame>
  );
};

import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, INF24_DISPLAY, INF24_MONO, sceneDur } from "../config";
import { Sfx } from "../Sfx";
import {
  Card,
  Center,
  Chip,
  Label,
  SceneShell,
  Title,
  springAt,
  useProgress,
} from "../ui";

const GENERATED_OUTPUT = "def serve_llm(prompt): return stream(tokens)";

export const S03TrainingVsInference: React.FC<{ sfx: boolean }> = ({
  sfx,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = sceneDur(3);

  // Beat timings:
  // 0-98: Training vs Inference comparison setup
  // 98-185: Training -> teaching Model with Data, updating weights
  // 185-288: Inference -> using Trained Model
  // 288-372: User Input -> New Output generation

  const trainingActive = frame >= 92 && frame < 190;
  const inferenceActive = frame >= 185;

  const lossProgress = useProgress(98, 178);
  const transferProgress = useProgress(180, 225);
  const outputChars = Math.floor(
    interpolate(frame, [265, 355], [0, GENERATED_OUTPUT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Animated SVG loss curve points
  const lossPath =
    "M 10 18 Q 55 22, 85 52 T 165 82 T 230 92";
  const lossStrokeOffset = interpolate(lossProgress, [0, 1], [280, 0]);

  return (
    <SceneShell duration={d}>
      <Sfx name="whoosh" at={0} enabled={sfx} />
      <Sfx name="pop" at={98} enabled={sfx} />
      <Sfx name="riser" at={182} enabled={sfx} />
      <Sfx name="pop" at={240} enabled={sfx} />
      <Sfx name="chime" at={315} enabled={sfx} />

      <Center gap={18}>
        <Label color={C.amber} delay={0}>
          CORE DISTINCTION
        </Label>
        <Title size={60} delay={6}>
          <span style={{ color: C.violet }}>Training</span> vs{" "}
          <span style={{ color: C.cyan }}>Inference</span>
        </Title>

        {/* TOP CARD: TRAINING */}
        <Card
          delay={24}
          color={C.violet}
          tilt={4}
          style={{
            width: 860,
            border: `2.5px solid ${trainingActive ? C.violet : `${C.violet}66`}`,
            boxShadow: trainingActive
              ? `0 0 46px ${C.violet}55`
              : "0 16px 36px rgba(0,0,0,0.5)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 32 }}>📚</span>
              <span
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 32,
                  color: C.violet,
                }}
              >
                01. TRAINING
              </span>
            </div>
            <Chip color={C.violet} mono size={17}>
              {frame >= 175 ? "MODEL TRAINED ✓" : "LEARNING FROM DATA"}
            </Chip>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            {/* Dataset Blocks */}
            <div
              style={{
                flex: 1,
                padding: "14px 16px",
                borderRadius: 16,
                background: "rgba(167,139,250,0.12)",
                border: `1.5px solid ${C.violet}55`,
              }}
            >
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 16,
                  color: C.violet,
                  fontWeight: 700,
                }}
              >
                DATASET (TB)
              </div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 20,
                  color: C.text,
                  marginTop: 6,
                }}
              >
                Text + Code + Docs
              </div>
            </div>

            <div
              style={{
                fontFamily: INF24_MONO,
                fontSize: 28,
                color: C.violet,
                fontWeight: 700,
              }}
            >
              →
            </div>

            {/* Loss Curve Mini SVG */}
            <div
              style={{
                width: 260,
                padding: "10px 14px",
                borderRadius: 16,
                background: "rgba(0,0,0,0.35)",
                border: `1px solid ${C.border}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: INF24_MONO,
                  fontSize: 15,
                  color: C.muted,
                }}
              >
                <span>LOSS ↓</span>
                <span style={{ color: C.green }}>
                  {(2.8 - lossProgress * 2.45).toFixed(2)}
                </span>
              </div>
              <svg width={236} height={100}>
                <path
                  d={lossPath}
                  fill="none"
                  stroke={C.violet}
                  strokeWidth={4}
                  strokeDasharray={280}
                  strokeDashoffset={lossStrokeOffset}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </Card>

        {/* TRANSFER CONNECTOR: Trained Model */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            opacity: springAt(frame, fps, 180),
          }}
        >
          <div
            style={{
              height: 4,
              width: 90,
              background: `linear-gradient(90deg, ${C.violet}, ${C.cyan})`,
              transform: `scaleX(${transferProgress})`,
            }}
          />
          <Chip color={C.amber} mono size={20}>
            ⬇ TRAINED MODEL WEIGHTS
          </Chip>
          <div
            style={{
              height: 4,
              width: 90,
              background: `linear-gradient(90deg, ${C.cyan}, ${C.green})`,
              transform: `scaleX(${transferProgress})`,
            }}
          />
        </div>

        {/* BOTTOM CARD: INFERENCE */}
        <Card
          delay={40}
          color={C.cyan}
          tilt={4}
          style={{
            width: 860,
            border: `2.5px solid ${inferenceActive ? C.cyan : `${C.cyan}55`}`,
            boxShadow: inferenceActive
              ? `0 0 46px ${C.cyan}55`
              : "0 16px 36px rgba(0,0,0,0.5)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 32 }}>⚡</span>
              <span
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontWeight: 800,
                  fontSize: 32,
                  color: C.cyan,
                }}
              >
                02. INFERENCE
              </span>
            </div>
            <Chip color={C.green} mono size={17}>
              INPUT → NEW OUTPUT
            </Chip>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {/* User Input */}
            <div
              style={{
                opacity: springAt(frame, fps, 230),
                padding: "12px 16px",
                borderRadius: 14,
                background: "rgba(34,211,238,0.10)",
                border: `1.5px solid ${C.cyan}66`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 18,
                  color: C.cyan,
                  fontWeight: 700,
                }}
              >
                USER INPUT:
              </span>
              <span
                style={{
                  fontFamily: INF24_DISPLAY,
                  fontSize: 24,
                  fontWeight: 600,
                  color: C.text,
                }}
              >
                "Write a FastAPI LLM endpoint"
              </span>
            </div>

            {/* Frozen Weights + Forward Pass */}
            <div
              style={{
                opacity: springAt(frame, fps, 255),
                padding: "10px 16px",
                borderRadius: 14,
                background: "rgba(251,191,36,0.12)",
                border: `1.5px solid ${C.amber}66`,
                textAlign: "center",
                fontFamily: INF24_MONO,
                fontSize: 19,
                fontWeight: 700,
                color: C.amber,
              }}
            >
              ❄️ FROZEN TRAINED WEIGHTS • FORWARD PASS ONLY
            </div>

            {/* Generated Output */}
            <div
              style={{
                opacity: springAt(frame, fps, 275),
                padding: "14px 16px",
                borderRadius: 14,
                background: "rgba(52,211,153,0.12)",
                border: `1.5px solid ${C.green}`,
              }}
            >
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 16,
                  color: C.green,
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                NEW OUTPUT GENERATED:
              </div>
              <div
                style={{
                  fontFamily: INF24_MONO,
                  fontSize: 22,
                  fontWeight: 700,
                  color: C.text,
                }}
              >
                {GENERATED_OUTPUT.slice(0, outputChars)}
                {frame >= 265 && frame < 360 ? (
                  <span style={{ color: C.green }}>▌</span>
                ) : null}
              </div>
            </div>
          </div>
        </Card>
      </Center>
    </SceneShell>
  );
};

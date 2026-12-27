import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import {
  C,
  FC31_BANGLA,
  FC31_DEV_HERO,
  FC31_DISPLAY,
  FC31_MONO,
  FC31_SAFE,
  THUMBNAIL_TEXT,
} from "./config";
import { BrandLogo } from "./ui";

export const FunctionCallingLesson31Thumbnail: React.FC = () => {
  // Exact THUMBNAIL_TEXT: "ভুল Fix কেন?"
  // Render "ভুল" in warning yellow (#FACC15), "Fix" in neon cyan (#22D3EE), "কেন?" in bold white
  const [warnWord, rest] = THUMBNAIL_TEXT.split(" Fix ");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.bg,
        overflow: "hidden",
        fontFamily: FC31_BANGLA,
      }}
    >
      {/* Hero Bangladeshi developer visual at full cinematic punch */}
      <AbsoluteFill>
        <Img
          src={staticFile(FC31_DEV_HERO)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 34%",
            transform: "scale(1.04)",
          }}
        />
      </AbsoluteFill>

      {/* Rich dark navy gradient framing for ultra-high thumbnail contrast */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(5,9,22,0.92) 0%, rgba(5,9,22,0.48) 36%, rgba(5,9,22,0.18) 60%, rgba(5,9,22,0.94) 100%)",
        }}
      />

      {/* Neon cyan & purple rim glow */}
      <div
        style={{
          position: "absolute",
          width: 680,
          height: 680,
          left: -220,
          top: 220,
          borderRadius: "50%",
          background: C.cyan,
          opacity: 0.19,
          filter: "blur(120px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 680,
          height: 680,
          right: -220,
          top: 780,
          borderRadius: "50%",
          background: C.purple,
          opacity: 0.22,
          filter: "blur(120px)",
        }}
      />

      {/* Subtle corner brand mark */}
      <BrandLogo />

      {/* Massive Scroll-Stopping Thumbnail Headline */}
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 22,
          zIndex: 40,
        }}
      >
        <div
          style={{
            fontFamily: FC31_BANGLA,
            fontWeight: 700,
            fontSize: 124,
            lineHeight: 1.08,
            color: C.text,
            textShadow: "0 12px 36px rgba(0,0,0,0.95)",
          }}
        >
          <span
            style={{
              color: C.yellow,
              textShadow: `0 0 38px ${C.yellow}88, 0 10px 28px rgba(0,0,0,0.95)`,
            }}
          >
            {warnWord}
          </span>{" "}
          <span
            style={{
              fontFamily: FC31_DISPLAY,
              fontWeight: 800,
              color: C.cyan,
              textShadow: `0 0 34px ${C.cyan}88, 0 10px 28px rgba(0,0,0,0.95)`,
            }}
          >
            Fix
          </span>{" "}
          <span>{rest}</span>
        </div>

        {/* High-contrast topic pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "14px 30px",
            borderRadius: 999,
            background: "rgba(6, 11, 26, 0.90)",
            border: `2px solid ${C.purple}`,
            boxShadow: `0 0 32px ${C.purple}55, 0 12px 30px rgba(0,0,0,0.65)`,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: C.cyan,
              boxShadow: `0 0 12px ${C.cyan}`,
            }}
          />
          <span
            style={{
              fontFamily: FC31_MONO,
              fontSize: 34,
              fontWeight: 800,
              color: C.text,
              letterSpacing: 1,
            }}
          >
            Function Calling
          </span>
        </div>
      </div>

      {/* Bottom code/tool contrast callout above Reels safe zone */}
      <div
        style={{
          position: "absolute",
          bottom: FC31_SAFE.bottom - 50,
          left: 64,
          right: 64,
          padding: "22px 26px",
          borderRadius: 24,
          background: "rgba(6, 11, 26, 0.92)",
          border: `2px solid ${C.cyan}88`,
          boxShadow: "0 20px 50px rgba(0,0,0,0.78)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: FC31_MONO,
              fontSize: 30,
              fontWeight: 700,
              color: C.yellow,
            }}
          >
            ✕ Text Only
          </span>
          <span
            style={{
              fontFamily: FC31_MONO,
              fontSize: 28,
              fontWeight: 800,
              color: C.purple,
            }}
          >
            ──▶
          </span>
          <span
            style={{
              fontFamily: FC31_MONO,
              fontSize: 30,
              fontWeight: 800,
              color: C.cyan,
            }}
          >
            ✓ Tool Execution
          </span>
        </div>
        <div
          style={{
            padding: "10px 16px",
            borderRadius: 14,
            background: "rgba(34, 211, 238, 0.14)",
            border: `1.5px solid ${C.cyan}66`,
            fontFamily: FC31_MONO,
            fontSize: 28,
            fontWeight: 700,
            color: C.text,
            textAlign: "center",
          }}
        >
          get_weather({"{"} <span style={{ color: C.cyan }}>city</span>:{" "}
          <span style={{ color: C.green }}>&quot;Dhaka&quot;</span> {"}"})
        </div>
      </div>
    </AbsoluteFill>
  );
};

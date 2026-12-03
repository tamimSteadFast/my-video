import { loadFont as loadHindSiliguri } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const hindSiliguri = loadHindSiliguri("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
});

const inter = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const SSH_FONTS = {
  bangla: `${hindSiliguri.fontFamily}, ${inter.fontFamily}, sans-serif`,
  english: `${inter.fontFamily}, ${hindSiliguri.fontFamily}, sans-serif`,
  mono: `${jetBrainsMono.fontFamily}, monospace`,
} as const;

export const SSH_COLORS = {
  bg: "#0B1020",
  bgDeep: "#060913",
  bgCard: "rgba(15, 23, 42, 0.78)",
  bgCardElevated: "rgba(22, 33, 62, 0.88)",
  bgTerminal: "#090E1B",

  primary: "#6366F1",
  primaryBright: "#818CF8",
  primarySoft: "rgba(99, 102, 241, 0.16)",
  primaryBorder: "rgba(99, 102, 241, 0.45)",
  primaryGlow: "rgba(99, 102, 241, 0.38)",

  accent: "#06B6D4",
  accentBright: "#22D3EE",
  accentSoft: "rgba(6, 182, 212, 0.15)",
  accentBorder: "rgba(6, 182, 212, 0.45)",
  accentGlow: "rgba(6, 182, 212, 0.36)",

  text: "#F8FAFC",
  textSecondary: "#94A3B8",
  textDim: "#64748B",

  border: "rgba(148, 163, 184, 0.18)",
  borderBright: "rgba(148, 163, 184, 0.34)",

  success: "#10B981",
  successBright: "#34D399",
  successSoft: "rgba(16, 185, 129, 0.16)",
  successBorder: "rgba(16, 185, 129, 0.45)",

  danger: "#F43F5E",
  dangerBright: "#FB7185",
  dangerSoft: "rgba(244, 63, 94, 0.16)",
  dangerBorder: "rgba(244, 63, 94, 0.48)",

  warning: "#F59E0B",
  warningBright: "#FBBF24",
  warningSoft: "rgba(245, 158, 11, 0.16)",
  warningBorder: "rgba(245, 158, 11, 0.46)",
} as const;

export const SSH_SPRING = {
  snappy: { damping: 18, stiffness: 180, mass: 0.85 },
  smooth: { damping: 24, stiffness: 120, mass: 0.95 },
  bouncy: { damping: 12, stiffness: 170, mass: 0.85 },
  slam: { damping: 14, stiffness: 220, mass: 0.9 },
  gentle: { damping: 28, stiffness: 90, mass: 1.0 },
} as const;

export const SSH_LAYOUT = {
  width: 1920,
  height: 1080,
  padX: 108,
  padTop: 72,
  padBottom: 96,
} as const;

export interface SshLayoutMetrics {
  isVertical: boolean;
  width: number;
  height: number;
  padTop: number;
  padBottom: number;
  padLeft: number;
  padRight: number;
  safeWidth: number;
  titleSize: number;
  subtitleSize: number;
  bodySize: number;
  monoSize: number;
}

export const getSshLayout = (width: number, height: number): SshLayoutMetrics => {
  const isVertical = height > width;
  if (isVertical) {
    return {
      isVertical: true,
      width,
      height,
      padTop: 210,
      padBottom: 495, // Clears FB Reels bottom UI (360px) + Bangla subtitle safe band (135px)
      padLeft: 56,
      padRight: 128, // Clears FB Reels right-side Like/Comment/Share/Audio rail
      safeWidth: width - 56 - 128, // 896px guaranteed zero-crop width
      titleSize: 42,
      subtitleSize: 22,
      bodySize: 21,
      monoSize: 17,
    };
  }
  return {
    isVertical: false,
    width,
    height,
    padTop: 72,
    padBottom: 96,
    padLeft: 108,
    padRight: 108,
    safeWidth: width - 216,
    titleSize: 54,
    subtitleSize: 25,
    bodySize: 24,
    monoSize: 20,
  };
};

export const SSH_SHADOWS = {
  card: "0 24px 60px rgba(0, 0, 0, 0.52), 0 4px 16px rgba(0, 0, 0, 0.32)",
  glowPrimary: "0 0 36px rgba(99, 102, 241, 0.32), 0 12px 32px rgba(0, 0, 0, 0.45)",
  glowAccent: "0 0 36px rgba(6, 182, 212, 0.30), 0 12px 32px rgba(0, 0, 0, 0.45)",
  glowSuccess: "0 0 36px rgba(16, 185, 129, 0.30), 0 12px 32px rgba(0, 0, 0, 0.45)",
  glowDanger: "0 0 36px rgba(244, 63, 94, 0.34), 0 12px 32px rgba(0, 0, 0, 0.45)",
} as const;

import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: spaceGrotesk } = loadSpaceGrotesk("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: jetBrainsMono } = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const TOPK_DISPLAY = `${spaceGrotesk}, sans-serif`;
export const TOPK_MONO = `${jetBrainsMono}, monospace`;

export const TOPK_FPS = 30;
export const TOPK_WIDTH = 1080;
export const TOPK_HEIGHT = 1920;
export const TOPK_LEAD_SEC = 0.2;
export const TOPK_TAIL_SEC = 0.3;
export const TOPK_TRANSITION_FRAMES = 12;

// Strict Facebook/Instagram Reels 9:16 (1080x1920) safe zone -> 880x1360 usable area
export const TOPK_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const topKLesson10Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
  showSubtitles: z.boolean().default(false),
});

export type TopKLesson10Props = z.infer<typeof topKLesson10Schema>;

export const TOPK_LESSON_10_DEFAULT_PROPS: TopKLesson10Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
  showSubtitles: false,
};

// Dark Obsidian-Navy + Electric Cyan (Active Top-K) + Neon Emerald (Normalized/Picked)
// + Laser Rose (Filtered Out / Caution) + Electric Violet (High-K / Top-P)
export const TOPK_C = {
  bg: "#020617",
  bgDeep: "#040B1F",
  navy: "#071433",
  navyCard: "rgba(6, 15, 38, 0.9)",
  navyGlass: "rgba(9, 21, 52, 0.78)",

  cyan: "#00D4FF",
  cyanBright: "#67E8F9",
  cyanDeep: "#0284C7",
  cyanGlow: "rgba(0, 212, 255, 0.38)",

  emerald: "#10B981",
  emeraldBright: "#6EE7B7",
  emeraldDeep: "#059669",
  emeraldGlow: "rgba(16, 185, 129, 0.4)",

  rose: "#F43F5E",
  roseBright: "#FDA4AF",
  roseGlow: "rgba(244, 63, 94, 0.38)",

  amber: "#F59E0B",
  amberBright: "#FCD34D",

  violet: "#A855F7",
  violetBright: "#D8B4FE",
  violetGlow: "rgba(168, 85, 247, 0.38)",

  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#7C93B8",
  borderSubtle: "rgba(148, 163, 184, 0.18)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 10 (Top K)";

export type TopKSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8";

export type TopKSceneMeta = {
  readonly id: TopKSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly subtitle: string;
};

const toFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + TOPK_LEAD_SEC + TOPK_TAIL_SEC) * TOPK_FPS);

export const TOPK_SCENES: readonly TopKSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Intro · Vocabulary to Top-K",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 13.99,
    sceneFrames: toFrames(13.99), // 435
    subtitle:
      "Top-K Sampling হলো Large Language Model-এর একটি Text Generation Strategy। Model সম্পূর্ণ Vocabulary থেকে নয়, সবচেয়ে বেশি Probability থাকা K সংখ্যক Candidate নির্বাচন করে।",
  },
  {
    id: "scene2",
    number: 2,
    title: "Prompt · Raw Token Predictions",
    audioFile: `${AUDIO_BASE}/scene_03_analytical_scene_3.wav`,
    voiceSec: 14.83,
    sceneFrames: toFrames(14.83), // 460
    subtitle:
      "Prompt: 'I love programming because' → Model predict করল: it (40%), programming (25%), coding (15%) এবং আরও অনেক Candidate।",
  },
  {
    id: "scene3",
    number: 3,
    title: "Filter · K = 3 Laser Cutoff",
    audioFile: `${AUDIO_BASE}/scene_04_educational_scene_4.wav`,
    voiceSec: 12.59,
    sceneFrames: toFrames(12.59), // 393
    subtitle:
      "K = 3 নির্ধারণ করলে শুধু শীর্ষ ৩টি Candidate (it, programming, coding) রাখা হবে; বাকি Candidate-গুলো বাদ দেওয়া হবে।",
  },
  {
    id: "scene4",
    number: 4,
    title: "Math · Probability Normalization",
    audioFile: `${AUDIO_BASE}/scene_05_explanatory_scene_5.wav`,
    voiceSec: 13.54,
    sceneFrames: toFrames(13.54), // 422
    subtitle:
      "এই তিনটি Candidate-এর Probability আবার Normalize করা হয় → নতুন Probability: 50%, 31.25% এবং 18.75%।",
  },
  {
    id: "scene5",
    number: 5,
    title: "Sampling · Weighted Random Pick",
    audioFile: `${AUDIO_BASE}/scene_06_engaging_scene_6.wav`,
    voiceSec: 10.75,
    sceneFrames: toFrames(10.75), // 338
    subtitle:
      "Model এই Probability অনুযায়ী Random Sampling করে একটি Token নির্বাচন করবে। শীর্ষ Probability-এর Token সবসময় নির্বাচিত হবে এমন নিশ্চয়তা নেই।",
  },
  {
    id: "scene6",
    number: 6,
    title: "Tradeoff · Low K vs High K",
    audioFile: `${AUDIO_BASE}/scene_07_analytical_scene_7.wav`,
    voiceSec: 17.58,
    sceneFrames: toFrames(17.58), // 543
    subtitle:
      "Low K → Conservative Generation, High K → Diverse Output। তবে Low K মানেই Factually Correct Output নয়।",
  },
  {
    id: "scene7",
    number: 7,
    title: "Compare · Top-K vs Top-P",
    audioFile: `${AUDIO_BASE}/scene_08_educational_scene_8.wav`,
    voiceSec: 11.84,
    sceneFrames: toFrames(11.84), // 371
    subtitle:
      "Top-K নির্দিষ্ট সংখ্যক Candidate নির্বাচন করে; Top-P Cumulative Probability-এর ভিত্তিতে Candidate নির্বাচন করে।",
  },
  {
    id: "scene8",
    number: 8,
    title: "Outro · Next Up Top-P",
    audioFile: `${AUDIO_BASE}/scene_09_inspirational_scene_9.wav`,
    voiceSec: 13.36,
    sceneFrames: toFrames(13.36), // 416
    subtitle:
      "একজন AI Engineer হিসেবে Top-K Sampling বোঝা গুরুত্বপূর্ণ। পরবর্তী ভিডিওতে আমরা শিখব Top-P Sampling।",
  },
] as const;

export const getTopKScene = (id: TopKSceneId): TopKSceneMeta => {
  const found = TOPK_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 10 scene: ${id}`);
  }
  return found;
};

export const TOPK_SCENE_STARTS: Record<TopKSceneId, number> = (() => {
  const map = {} as Record<TopKSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < TOPK_SCENES.length; i++) {
    const s = TOPK_SCENES[i];
    map[s.id] = cursor;
    cursor += s.sceneFrames - TOPK_TRANSITION_FRAMES;
  }
  return map;
})();

export const TOPK_TOTAL_FRAMES =
  TOPK_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (TOPK_SCENES.length - 1) * TOPK_TRANSITION_FRAMES;

export type TokenCandidate = {
  readonly rank: number;
  readonly label: string;
  readonly rawProb: number;
  readonly normProb: number;
  readonly color: string;
  readonly isTopK: boolean;
};

export const TOPK_CANDIDATES: readonly TokenCandidate[] = [
  {
    rank: 1,
    label: "it",
    rawProb: 40,
    normProb: 50,
    color: TOPK_C.emerald,
    isTopK: true,
  },
  {
    rank: 2,
    label: "programming",
    rawProb: 25,
    normProb: 31.25,
    color: TOPK_C.cyan,
    isTopK: true,
  },
  {
    rank: 3,
    label: "coding",
    rawProb: 15,
    normProb: 18.75,
    color: "#38BDF8",
    isTopK: true,
  },
  {
    rank: 4,
    label: "building",
    rawProb: 8,
    normProb: 0,
    color: TOPK_C.textDim,
    isTopK: false,
  },
  {
    rank: 5,
    label: "logic",
    rawProb: 5,
    normProb: 0,
    color: TOPK_C.textDim,
    isTopK: false,
  },
  {
    rank: 6,
    label: "others...",
    rawProb: 7,
    normProb: 0,
    color: TOPK_C.textDim,
    isTopK: false,
  },
] as const;

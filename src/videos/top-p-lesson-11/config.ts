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

export const TOPP_DISPLAY = `${spaceGrotesk}, sans-serif`;
export const TOPP_MONO = `${jetBrainsMono}, monospace`;

export const TOPP_FPS = 30;
export const TOPP_WIDTH = 1080;
export const TOPP_HEIGHT = 1920;
export const TOPP_LEAD_SEC = 0.2;
export const TOPP_TAIL_SEC = 0.3;
export const TOPP_TRANSITION_FRAMES = 12;

// Strict Facebook/Instagram Reels 9:16 (1080x1920) safe zone -> 880x1360 usable area
export const TOPP_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const topPLesson11Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
  showSubtitles: z.boolean().default(false),
});

export type TopPLesson11Props = z.infer<typeof topPLesson11Schema>;

export const TOPP_LESSON_11_DEFAULT_PROPS: TopPLesson11Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
  showSubtitles: false,
};

// Deep Obsidian-Indigo + Electric Violet/Magenta (Nucleus / Top-P Hero)
// + Neon Emerald (Selected / Normalized) + Warm Amber (70% Threshold Laser)
// + Electric Cyan (Top-K Contrast / Precision Data) + Laser Rose (Excluded)
export const TOPP_C = {
  bg: "#030616",
  bgDeep: "#060B22",
  indigo: "#0C1438",
  card: "rgba(9, 15, 42, 0.90)",
  glass: "rgba(13, 21, 56, 0.78)",

  violet: "#A855F7",
  violetBright: "#D8B4FE",
  violetDeep: "#7E22CE",
  violetGlow: "rgba(168, 85, 247, 0.42)",

  magenta: "#EC4899",
  magentaBright: "#F9A8D4",
  magentaGlow: "rgba(236, 72, 153, 0.38)",

  cyan: "#00D4FF",
  cyanBright: "#67E8F9",
  cyanGlow: "rgba(0, 212, 255, 0.36)",

  emerald: "#10B981",
  emeraldBright: "#6EE7B7",
  emeraldGlow: "rgba(16, 185, 129, 0.40)",

  amber: "#F59E0B",
  amberBright: "#FCD34D",
  amberGlow: "rgba(245, 158, 11, 0.42)",

  rose: "#F43F5E",
  roseBright: "#FDA4AF",
  roseGlow: "rgba(244, 63, 94, 0.36)",

  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#7C93B8",
  borderSubtle: "rgba(148, 163, 184, 0.18)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 11(Top P)";

export type TopPSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8"
  | "scene9";

export type TopPSceneMeta = {
  readonly id: TopPSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly subtitle: string;
};

const toFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + TOPP_LEAD_SEC + TOPP_TAIL_SEC) * TOPP_FPS);

export const TOPP_SCENES: readonly TopPSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · How ChatGPT Picks the Next Token",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 13.02,
    sceneFrames: toFrames(13.02), // 406
    subtitle:
      "ধরো, তুমি ChatGPT-কে একটি প্রশ্ন করলে। এখন ChatGPT কীভাবে সিদ্ধান্ত নেয়, পরবর্তী কোন Word বা Token-টি Generate করবে? এই সিদ্ধান্ত নেওয়ার একটি গুরুত্বপূর্ণ Technique হলো Top-P Sampling।",
  },
  {
    id: "scene2",
    number: 2,
    title: "Concept · Nucleus Sampling Core",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 10.67,
    sceneFrames: toFrames(10.67), // 336
    subtitle:
      "Top-P Sampling-কে Nucleus Sampling-ও বলা হয়। এটি একটি Decoding Strategy, যেখানে Language Model সবচেয়ে বেশি Probability থাকা Token-গুলো থেকে একটি Candidate Group তৈরি করে।",
  },
  {
    id: "scene3",
    number: 3,
    title: "Setup · Token Probabilities & Top-P = 0.70",
    audioFile: `${AUDIO_BASE}/scene_03_analytical_scene_3.wav`,
    voiceSec: 16.43,
    sceneFrames: toFrames(16.43), // 508
    subtitle:
      "ধরো, একটি Model পরবর্তী Token হিসেবে AI-এর Probability দিল 40 Percent, Technology 25 Percent, Machine 15 Percent এবং Computer 10 Percent। এখন আমরা Top-P সেট করলাম 0.70।",
  },
  {
    id: "scene4",
    number: 4,
    title: "Mechanism · Cumulative 70% Threshold",
    audioFile: `${AUDIO_BASE}/scene_04_educational_scene_4.wav`,
    voiceSec: 20.38,
    sceneFrames: toFrames(20.38), // 627
    subtitle:
      "প্রথম Token 40% → দ্বিতীয় Token যোগ করলে 65% → তৃতীয় Token যোগ করলে 80%, যা 70% Threshold অতিক্রম করেছে। তাই প্রথম তিনটি Token Candidate Group-এ থাকবে।",
  },
  {
    id: "scene5",
    number: 5,
    title: "Magic · Dynamic Pool & Normalization",
    audioFile: `${AUDIO_BASE}/scene_05_explanatory_scene_5.wav`,
    voiceSec: 15.01,
    sceneFrames: toFrames(15.01), // 466
    subtitle:
      "Candidate Token-এর সংখ্যা Fixed নয়, Probability Distribution অনুযায়ী Dynamically পরিবর্তিত হয়। এরপর Selected Token-গুলোর Probability Normalize করে একটি Token Sample করা হয়।",
  },
  {
    id: "scene6",
    number: 6,
    title: "Compare · Top-K vs Top-P",
    audioFile: `${AUDIO_BASE}/scene_06_comparative_scene_6.wav`,
    voiceSec: 14.64,
    sceneFrames: toFrames(14.64), // 455
    subtitle:
      "Top-K নির্দিষ্ট সংখ্যক Candidate নির্বাচন করে (যেমন K = 3 হলে সবসময় ৩টি)। কিন্তু Top-P নির্দিষ্ট Cumulative Probability অনুযায়ী Candidate নির্বাচন করে।",
  },
  {
    id: "scene7",
    number: 7,
    title: "Tuning · Low vs Medium vs High Top-P",
    audioFile: `${AUDIO_BASE}/scene_07_analytical_scene_7.wav`,
    voiceSec: 12.86,
    sceneFrames: toFrames(12.86), // 401
    subtitle:
      "Low Top-P → Focused Output, Medium Value → Creativity ও Coherence-এর Balance, আর High Top-P → বেশি Diversity তৈরি করে।",
  },
  {
    id: "scene8",
    number: 8,
    title: "Production · AI Engineering Use Cases",
    audioFile: `${AUDIO_BASE}/scene_08_inspirational_scene_8.wav`,
    voiceSec: 13.06,
    sceneFrames: toFrames(13.06), // 407
    subtitle:
      "Chatbot, Content Generation এবং Conversational AI Application তৈরি করার সময় প্রয়োজন অনুযায়ী Sampling Parameters Configure করতে হয়।",
  },
  {
    id: "scene9",
    number: 9,
    title: "Outro · Flexible Quiz & Next Lesson",
    audioFile: `${AUDIO_BASE}/scene_09_engaging_scene_9.wav`,
    voiceSec: 12.04,
    sceneFrames: toFrames(12.04), // 377
    subtitle:
      "প্রশ্ন: Top-K এবং Top-P-এর মধ্যে কোনটি বেশি Flexible? কমেন্টে উত্তর জানাও। পরবর্তী AI Engineering Lesson-এ আবার দেখা হবে।",
  },
] as const;

export const getTopPScene = (id: TopPSceneId): TopPSceneMeta => {
  const found = TOPP_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 11 scene: ${id}`);
  }
  return found;
};

export const TOPP_SCENE_STARTS: Record<TopPSceneId, number> = (() => {
  const map = {} as Record<TopPSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < TOPP_SCENES.length; i++) {
    const s = TOPP_SCENES[i];
    map[s.id] = cursor;
    cursor += s.sceneFrames - TOPP_TRANSITION_FRAMES;
  }
  return map;
})();

export const TOPP_TOTAL_FRAMES =
  TOPP_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (TOPP_SCENES.length - 1) * TOPP_TRANSITION_FRAMES;

export type TopPTokenCandidate = {
  readonly rank: number;
  readonly label: string;
  readonly rawProb: number;
  readonly cumulativeProb: number;
  readonly normProb: number;
  readonly color: string;
  readonly inNucleus: boolean;
};

export const TOPP_CANDIDATES: readonly TopPTokenCandidate[] = [
  {
    rank: 1,
    label: "AI",
    rawProb: 40,
    cumulativeProb: 40,
    normProb: 50,
    color: TOPP_C.emerald,
    inNucleus: true,
  },
  {
    rank: 2,
    label: "Technology",
    rawProb: 25,
    cumulativeProb: 65,
    normProb: 31.25,
    color: TOPP_C.cyan,
    inNucleus: true,
  },
  {
    rank: 3,
    label: "Machine",
    rawProb: 15,
    cumulativeProb: 80,
    normProb: 18.75,
    color: TOPP_C.violet,
    inNucleus: true,
  },
  {
    rank: 4,
    label: "Computer",
    rawProb: 10,
    cumulativeProb: 90,
    normProb: 0,
    color: TOPP_C.rose,
    inNucleus: false,
  },
  {
    rank: 5,
    label: "others...",
    rawProb: 10,
    cumulativeProb: 100,
    normProb: 0,
    color: TOPP_C.textDim,
    inNucleus: false,
  },
] as const;

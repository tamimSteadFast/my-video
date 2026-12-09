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

export const INF_DISPLAY = `${spaceGrotesk}, "Noto Sans Bengali", "Hind Siliguri", sans-serif`;
export const INF_MONO = `${jetBrainsMono}, monospace`;
export const INF_BANGLA = `"Noto Sans Bengali", "Hind Siliguri", ${spaceGrotesk}, sans-serif`;

export const INF_FPS = 30;
export const INF_WIDTH = 1080;
export const INF_HEIGHT = 1920;
export const INF_LEAD_SEC = 0.2;
export const INF_TAIL_SEC = 0.3;
export const INF_TRANSITION_FRAMES = 12;

// Strict Facebook/Instagram Reels 9:16 (1080x1920) safe zone -> 880x1360 usable area
export const INF_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const inferenceLesson15Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
  showSubtitles: z.boolean().default(true),
});

export type InferenceLesson15Props = z.infer<typeof inferenceLesson15Schema>;

export const INF_LESSON_15_DEFAULT_PROPS: InferenceLesson15Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
  showSubtitles: true,
};

// "Autonomous Perception & Live Telemetry" Palette
export const INF_C = {
  bg: "#020817",
  bgDeep: "#051129",
  navyMid: "#0B1F44",
  slate: "#0F172A",
  card: "rgba(6, 18, 44, 0.90)",
  glass: "rgba(9, 25, 58, 0.78)",

  // Primary Live Inference Cyan / Laser Teal
  cyan: "#06B6D4",
  cyanBright: "#67E8F9",
  cyanNeon: "#22D3EE",
  cyanDeep: "#0E7490",
  cyanGlow: "rgba(34, 211, 238, 0.46)",

  // Backend / Training Cobalt Blue
  blue: "#3B82F6",
  blueBright: "#60A5FA",
  blueDeep: "#1D4ED8",
  blueGlow: "rgba(59, 130, 246, 0.46)",

  // Sky Telemetry
  sky: "#0EA5E9",
  skyBright: "#7DD3FC",
  skyGlow: "rgba(14, 165, 233, 0.40)",

  // Autonomous Stop-Sign Crimson & Sensor Amber
  crimson: "#F43F5E",
  crimsonBright: "#FDA4AF",
  crimsonDeep: "#BE123C",
  crimsonGlow: "rgba(244, 63, 94, 0.46)",

  amber: "#F59E0B",
  amberBright: "#FCD34D",
  amberGlow: "rgba(245, 158, 11, 0.42)",

  // Verified Prediction / 200 OK Emerald
  emerald: "#10B981",
  emeraldBright: "#6EE7B7",
  emeraldGlow: "rgba(16, 185, 129, 0.44)",

  // Typography & Borders
  text: "#F0F9FF",
  textMuted: "#BAE6FD",
  textDim: "#6482AD",
  borderSubtle: "rgba(56, 189, 248, 0.22)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 15(Inference)";

export type InfSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8";

export type SubtitleCue = {
  readonly startRatio: number;
  readonly text: string;
};

export type InfSceneMeta = {
  readonly id: InfSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly subtitle: string;
  readonly subtitleCues: readonly SubtitleCue[];
};

const toFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + INF_LEAD_SEC + INF_TAIL_SEC) * INF_FPS);

export const INF_SCENES: readonly InfSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · Self-Driving Car & Stop Sign",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 12.03,
    sceneFrames: toFrames(12.03), // 376
    subtitle:
      "ধরো, তুমি একটি Self-driving Car-এ বসে আছো। গাড়িটি একটি নতুন রাস্তায় চলার সময় সামনে একটি Stop Sign দেখতে পেল। কিন্তু প্রশ্ন হলো, গাড়িটি কীভাবে বুঝতে পারল এটি একটি Stop Sign?",
    subtitleCues: [
      {
        startRatio: 0,
        text: "ধরো, তুমি একটি Self-driving Car-এ বসে আছো।",
      },
      {
        startRatio: 0.26,
        text: "গাড়িটি একটি নতুন রাস্তায় চলার সময় সামনে একটি Stop Sign দেখতে পেল।",
      },
      {
        startRatio: 0.64,
        text: "কিন্তু প্রশ্ন হলো, গাড়িটি কীভাবে বুঝতে পারল এটি একটি Stop Sign?",
      },
    ],
  },
  {
    id: "scene2",
    number: 2,
    title: "Definition · What is Inference?",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 14.73,
    sceneFrames: toFrames(14.73), // 457
    subtitle:
      "এর পেছনে কাজ করছে Artificial Intelligence-এর একটি গুরুত্বপূর্ণ Process, যার নাম Inference। সহজ ভাষায়, একটি Trained Machine Learning Model যখন নতুন Data থেকে Prediction তৈরি করে, তখন সেই Process-কে Inference বলা হয়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "এর পেছনে কাজ করছে AI-এর একটি গুরুত্বপূর্ণ Process, যার নাম Inference।",
      },
      {
        startRatio: 0.4,
        text: "সহজ ভাষায়, একটি Trained ML Model যখন নতুন Data থেকে Prediction তৈরি করে,",
      },
      {
        startRatio: 0.76,
        text: "তখন সেই Process-কে Inference বলা হয়।",
      },
    ],
  },
  {
    id: "scene3",
    number: 3,
    title: "Training Base · Traffic Sign Patterns",
    audioFile: `${AUDIO_BASE}/scene_03_educational_scene_3.wav`,
    voiceSec: 9.68,
    sceneFrames: toFrames(9.68), // 306
    subtitle:
      "প্রথমে AI Model-কে হাজার হাজার Traffic Sign-এর ছবি দিয়ে Train করা হয়। Training-এর মাধ্যমে Model বিভিন্ন Traffic Sign-এর Pattern এবং বৈশিষ্ট্য শিখে নেয়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "প্রথমে AI Model-কে হাজার হাজার Traffic Sign-এর ছবি দিয়ে Train করা হয়।",
      },
      {
        startRatio: 0.48,
        text: "Training-এর মাধ্যমে Model বিভিন্ন Traffic Sign-এর Pattern ও বৈশিষ্ট্য শিখে নেয়।",
      },
    ],
  },
  {
    id: "scene4",
    number: 4,
    title: "Live Inference · Unseen Stop Sign",
    audioFile: `${AUDIO_BASE}/scene_04_analytical_scene_4.wav`,
    voiceSec: 11.97,
    sceneFrames: toFrames(11.97), // 375
    subtitle:
      "এরপর গাড়িটি যখন একটি নতুন Stop Sign দেখতে পায়, তখন Model তার আগে শেখা Knowledge ব্যবহার করে Sign-টি Identify করে। এই নতুন Data থেকে Prediction তৈরি করার কাজটিই হলো Inference।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "এরপর গাড়িটি যখন একটি নতুন Stop Sign দেখতে পায়,",
      },
      {
        startRatio: 0.34,
        text: "তখন Model তার আগে শেখা Knowledge ব্যবহার করে Sign-টি Identify করে।",
      },
      {
        startRatio: 0.68,
        text: "এই নতুন Data থেকে Prediction তৈরি করার কাজটিই হলো Inference।",
      },
    ],
  },
  {
    id: "scene5",
    number: 5,
    title: "Comparison · Training vs Inference",
    audioFile: `${AUDIO_BASE}/scene_05_comparative_scene_5.wav`,
    voiceSec: 10.27,
    sceneFrames: toFrames(10.27), // 324
    subtitle:
      "এখানে একটি বিষয় মনে রাখতে হবে। Training-এর কাজ হলো Model-কে শেখানো। আর Inference-এর কাজ হলো সেই শেখা Knowledge ব্যবহার করে নতুন Input-এর Prediction তৈরি করা।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "এখানে একটি বিষয় মনে রাখতে হবে।",
      },
      {
        startRatio: 0.24,
        text: "Training-এর কাজ হলো Model-কে শেখানো।",
      },
      {
        startRatio: 0.52,
        text: "আর Inference-এর কাজ হলো শেখা Knowledge দিয়ে নতুন Input-এর Prediction তৈরি করা।",
      },
    ],
  },
  {
    id: "scene6",
    number: 6,
    title: "Software Engineering · Backend API & JSON",
    audioFile: `${AUDIO_BASE}/scene_06_practical_scene_6.wav`,
    voiceSec: 14.07,
    sceneFrames: toFrames(14.07), // 438
    subtitle:
      "বাস্তব Software Engineering-এ আমরা Trained Model-কে Backend API-এর সঙ্গে Integrate করি। User যখন Image Upload করে, Backend সেটি Model-এ পাঠায় এবং Model Prediction তৈরি করে JSON Response হিসেবে Result ফেরত দেয়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "বাস্তব Software Engineering-এ Trained Model-কে Backend API-এর সঙ্গে Integrate করি।",
      },
      {
        startRatio: 0.42,
        text: "User Image Upload করলে Backend সেটি Model-এ পাঠায়",
      },
      {
        startRatio: 0.7,
        text: "এবং Model Prediction তৈরি করে JSON Response হিসেবে Result ফেরত দেয়।",
      },
    ],
  },
  {
    id: "scene7",
    number: 7,
    title: "AI Engineer · Production Metrics",
    audioFile: `${AUDIO_BASE}/scene_07_professional_scene_7.wav`,
    voiceSec: 17.54,
    sceneFrames: toFrames(17.54), // 542
    subtitle:
      "একজন AI Engineer হিসেবে আমাদের Inference Latency, Throughput, Computational Cost এবং Model Deployment-এর মতো বিষয়গুলোও বুঝতে হবে। কারণ Production Environment-এ একটি AI Application কতটা Fast এবং Reliable হবে, তা অনেকটাই Inference-এর ওপর নির্ভর করে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "একজন AI Engineer হিসেবে Latency, Throughput, Cost এবং Deployment বুঝতে হবে।",
      },
      {
        startRatio: 0.48,
        text: "কারণ Production-এ AI Application কতটা Fast ও Reliable হবে,",
      },
      {
        startRatio: 0.78,
        text: "তা অনেকটাই Inference-এর ওপর নির্ভর করে।",
      },
    ],
  },
  {
    id: "scene8",
    number: 8,
    title: "Outro · Real-World AI Execution",
    audioFile: `${AUDIO_BASE}/scene_08_inspirational_scene_8.wav`,
    voiceSec: 12.46,
    sceneFrames: toFrames(12.46), // 390
    subtitle:
      "মনে রাখবে, Training একটি AI Model-কে শেখায়, আর Inference সেই Model-কে বাস্তবে কাজ করতে সাহায্য করে। পরবর্তী Lesson-এ আমরা AI Engineering-এর আরও গুরুত্বপূর্ণ Concept শিখব।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "মনে রাখবে, Training একটি AI Model-কে শেখায়,",
      },
      {
        startRatio: 0.32,
        text: "আর Inference সেই Model-কে বাস্তবে কাজ করতে সাহায্য করে।",
      },
      {
        startRatio: 0.66,
        text: "পরবর্তী Lesson-এ আমরা AI Engineering-এর আরও গুরুত্বপূর্ণ Concept শিখব।",
      },
    ],
  },
] as const;

export const getInfScene = (id: InfSceneId): InfSceneMeta => {
  const found = INF_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 15 scene: ${id}`);
  }
  return found;
};

export const INF_SCENE_STARTS: Record<InfSceneId, number> = (() => {
  const map = {} as Record<InfSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < INF_SCENES.length; i++) {
    const s = INF_SCENES[i];
    map[s.id] = cursor;
    cursor += s.sceneFrames - INF_TRANSITION_FRAMES;
  }
  return map;
})();

export const INF_TOTAL_FRAMES =
  INF_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (INF_SCENES.length - 1) * INF_TRANSITION_FRAMES;

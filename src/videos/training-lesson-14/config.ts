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

export const TRN_DISPLAY = `${spaceGrotesk}, "Noto Sans Bengali", "Hind Siliguri", sans-serif`;
export const TRN_MONO = `${jetBrainsMono}, monospace`;
export const TRN_BANGLA = `"Noto Sans Bengali", "Hind Siliguri", ${spaceGrotesk}, sans-serif`;

export const TRN_FPS = 30;
export const TRN_WIDTH = 1080;
export const TRN_HEIGHT = 1920;
export const TRN_LEAD_SEC = 0.2;
export const TRN_TAIL_SEC = 0.3;
export const TRN_TRANSITION_FRAMES = 12;

// Strict Facebook/Instagram Reels 9:16 (1080x1920) safe zone -> 880x1360 usable area
export const TRN_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const trainingLesson14Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
  showSubtitles: z.boolean().default(true),
});

export type TrainingLesson14Props = z.infer<typeof trainingLesson14Schema>;

export const TRN_LESSON_14_DEFAULT_PROPS: TrainingLesson14Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
  showSubtitles: true,
};

// Unified Dark Navy Blue, Neon Blue & Cyan Technology Theme
export const TRN_C = {
  bg: "#020817",
  bgDeep: "#06142E",
  navyMid: "#0B1F44",
  slate: "#0F172A",
  card: "rgba(6, 18, 44, 0.90)",
  glass: "rgba(9, 25, 58, 0.78)",

  // Primary Neon Blue
  blue: "#3B82F6",
  blueBright: "#60A5FA",
  blueDeep: "#1D4ED8",
  blueGlow: "rgba(59, 130, 246, 0.48)",

  // Hero Electric Cyan
  cyan: "#06B6D4",
  cyanBright: "#67E8F9",
  cyanNeon: "#22D3EE",
  cyanDeep: "#0E7490",
  cyanGlow: "rgba(34, 211, 238, 0.45)",

  // Deep Electric Sky
  sky: "#0EA5E9",
  skyBright: "#7DD3FC",
  skyGlow: "rgba(14, 165, 233, 0.40)",

  // Controlled Semantic Accents (Loss/Error + Generalization Pass)
  rose: "#F43F5E",
  roseBright: "#FDA4AF",
  roseGlow: "rgba(244, 63, 94, 0.44)",

  amber: "#F59E0B",
  amberBright: "#FCD34D",
  amberGlow: "rgba(245, 158, 11, 0.40)",

  emerald: "#10B981",
  emeraldBright: "#6EE7B7",
  emeraldGlow: "rgba(16, 185, 129, 0.42)",

  // Typography & Borders
  text: "#F0F9FF",
  textMuted: "#BAE6FD",
  textDim: "#6482AD",
  borderSubtle: "rgba(56, 189, 248, 0.22)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 14(Trainning)";

export type TrnSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8"
  | "scene9";

export type SubtitleCue = {
  readonly startRatio: number;
  readonly text: string;
};

export type TrnSceneMeta = {
  readonly id: TrnSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly subtitle: string;
  readonly subtitleCues: readonly SubtitleCue[];
};

const toFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + TRN_LEAD_SEC + TRN_TAIL_SEC) * TRN_FPS);

export const TRN_SCENES: readonly TrnSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · How Does AI Learn?",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 11.99,
    sceneFrames: toFrames(11.99), // 375
    subtitle:
      "তুমি কি কখনো ভেবেছ, ChatGPT কীভাবে নতুন নতুন বিষয় শিখে? অথবা একটি Machine Learning Model কীভাবে Data থেকে Pattern খুঁজে বের করে? এই পুরো Learning Process-এর একটি গুরুত্বপূর্ণ অংশ হলো Training।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "তুমি কি কখনো ভেবেছ, ChatGPT কীভাবে নতুন নতুন বিষয় শিখে?",
      },
      {
        startRatio: 0.34,
        text: "অথবা একটি Machine Learning Model কীভাবে Data থেকে Pattern খুঁজে বের করে?",
      },
      {
        startRatio: 0.72,
        text: "এই পুরো Learning Process-এর একটি গুরুত্বপূর্ণ অংশ হলো Training।",
      },
    ],
  },
  {
    id: "scene2",
    number: 2,
    title: "Model · Neural Network Processing",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 14.46,
    sceneFrames: toFrames(14.46), // 449
    subtitle:
      "Training হলো এমন একটি Process, যেখানে আমরা Machine Learning Model-কে একটি Dataset প্রদান করি। Model সেই Data বিশ্লেষণ করে বিভিন্ন Pattern শেখে এবং ভবিষ্যতে নতুন Data সম্পর্কে Prediction তৈরি করতে সক্ষম হয়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "Training হলো এমন একটি Process, যেখানে আমরা ML Model-কে একটি Dataset প্রদান করি।",
      },
      {
        startRatio: 0.44,
        text: "Model সেই Data বিশ্লেষণ করে বিভিন্ন Pattern শেখে",
      },
      {
        startRatio: 0.72,
        text: "এবং ভবিষ্যতে নতুন Data সম্পর্কে Prediction তৈরি করতে সক্ষম হয়।",
      },
    ],
  },
  {
    id: "scene3",
    number: 3,
    title: "Dataset · Cat & Dog Labeled Images",
    audioFile: `${AUDIO_BASE}/scene_03_educational_scene_3.wav`,
    voiceSec: 15.81,
    sceneFrames: toFrames(15.81), // 490
    subtitle:
      "ধরো, আমরা একটি Model-কে Cat এবং Dog চিনতে শেখাতে চাই। এজন্য আমরা Model-কে হাজার হাজার Cat এবং Dog-এর ছবি দেব। প্রতিটি ছবির সঙ্গে সঠিক Label থাকবে। এই Data ব্যবহার করেই Model শেখার প্রক্রিয়া শুরু করবে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "ধরো, আমরা একটি Model-কে Cat এবং Dog চিনতে শেখাতে চাই।",
      },
      {
        startRatio: 0.28,
        text: "এজন্য আমরা Model-কে হাজার হাজার Cat এবং Dog-এর ছবি দেব।",
      },
      {
        startRatio: 0.58,
        text: "প্রতিটি ছবির সঙ্গে সঠিক Label থাকবে।",
      },
      {
        startRatio: 0.78,
        text: "এই Data ব্যবহার করেই Model শেখার প্রক্রিয়া শুরু করবে।",
      },
    ],
  },
  {
    id: "scene4",
    number: 4,
    title: "Prediction & Loss Calculation",
    audioFile: `${AUDIO_BASE}/scene_04_analytical_scene_4.wav`,
    voiceSec: 14.04,
    sceneFrames: toFrames(14.04), // 437
    subtitle:
      "প্রথমে Model একটি Input গ্রহণ করে Prediction তৈরি করবে। এরপর সেই Prediction-এর সঙ্গে Actual Result তুলনা করা হবে। যদি Model ভুল Prediction করে, তাহলে সেই ভুল পরিমাপ করার জন্য Loss Function ব্যবহার করা হয়।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "প্রথমে Model একটি Input গ্রহণ করে Prediction তৈরি করবে।",
      },
      {
        startRatio: 0.34,
        text: "এরপর সেই Prediction-এর সঙ্গে Actual Result তুলনা করা হবে।",
      },
      {
        startRatio: 0.66,
        text: "যদি ভুল Prediction করে, সেই ভুল মাপতে Loss Function ব্যবহার করা হয়।",
      },
    ],
  },
  {
    id: "scene5",
    number: 5,
    title: "Parameter Update · Gradient Descent",
    audioFile: `${AUDIO_BASE}/scene_05_technical_scene_5.wav`,
    voiceSec: 13.8,
    sceneFrames: toFrames(13.8), // 429
    subtitle:
      "এখন Model তার Internal Parameters বা Weights Update করবে। এই কাজের জন্য Gradient Descent-এর মতো Optimization Algorithm ব্যবহার করা হয়। এর মূল উদ্দেশ্য হলো Model-এর Loss কমিয়ে Prediction আরও Accurate করা।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "এখন Model তার Internal Parameters বা Weights Update করবে।",
      },
      {
        startRatio: 0.34,
        text: "এই কাজের জন্য Gradient Descent-এর মতো Optimization Algorithm ব্যবহার হয়।",
      },
      {
        startRatio: 0.68,
        text: "এর মূল উদ্দেশ্য হলো Model-এর Loss কমিয়ে Prediction আরও Accurate করা।",
      },
    ],
  },
  {
    id: "scene6",
    number: 6,
    title: "Repeated Training · Epoch Loop",
    audioFile: `${AUDIO_BASE}/scene_06_engaging_scene_6.wav`,
    voiceSec: 14.71,
    sceneFrames: toFrames(14.71), // 457
    subtitle:
      "এই পুরো Process একবার করেই শেষ হয়ে যায় না। Model বারবার Dataset থেকে Data গ্রহণ করে, Prediction তৈরি করে, Loss Calculate করে এবং Parameters Update করে। পুরো Dataset একবার Process করাকে বলা হয় একটি Epoch।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "এই পুরো Process একবার করেই শেষ হয়ে যায় না।",
      },
      {
        startRatio: 0.28,
        text: "Model বারবার Data নেয়, Prediction করে, Loss মাপে ও Parameters Update করে।",
      },
      {
        startRatio: 0.72,
        text: "পুরো Dataset একবার Process করাকে বলা হয় একটি Epoch।",
      },
    ],
  },
  {
    id: "scene7",
    number: 7,
    title: "Generalization · Unseen Data",
    audioFile: `${AUDIO_BASE}/scene_07_inspirational_scene_7.wav`,
    voiceSec: 12.41,
    sceneFrames: toFrames(12.41), // 388
    subtitle:
      "তবে Training-এর আসল উদ্দেশ্য শুধু Training Data মুখস্থ করা নয়। বরং Model যেন নতুন এবং আগে কখনো না দেখা Data থেকেও সঠিক Prediction করতে পারে। এই সক্ষমতাকে বলা হয় Generalization।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "তবে Training-এর আসল উদ্দেশ্য শুধু Training Data মুখস্থ করা নয়।",
      },
      {
        startRatio: 0.36,
        text: "বরং নতুন এবং আগে কখনো না দেখা Data থেকেও যেন সঠিক Prediction করতে পারে।",
      },
      {
        startRatio: 0.74,
        text: "এই সক্ষমতাকে বলা হয় Generalization।",
      },
    ],
  },
  {
    id: "scene8",
    number: 8,
    title: "AI Engineer · Core Pillars",
    audioFile: `${AUDIO_BASE}/scene_08_professional_scene_8.wav`,
    voiceSec: 16.2,
    sceneFrames: toFrames(16.2), // 501
    subtitle:
      "একজন AI Engineer হিসেবে Training, Loss Function, Gradient Descent এবং Generalization সম্পর্কে পরিষ্কার ধারণা থাকা জরুরি। কারণ একটি Reliable AI Application তৈরি করতে Model কীভাবে শেখে, সেটি বোঝা অত্যন্ত গুরুত্বপূর্ণ।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "একজন AI Engineer হিসেবে Training, Loss Function, Gradient Descent ও Generalization বোঝা জরুরি।",
      },
      {
        startRatio: 0.54,
        text: "একটি Reliable AI Application তৈরি করতে Model কীভাবে শেখে, সেটি বোঝা অত্যন্ত গুরুত্বপূর্ণ।",
      },
    ],
  },
  {
    id: "scene9",
    number: 9,
    title: "Outro · Learn from Data, Predict the Future",
    audioFile: `${AUDIO_BASE}/scene_09_energetic_scene_9.wav`,
    voiceSec: 9.79,
    sceneFrames: toFrames(9.79), // 309
    subtitle:
      "আজকের মতো এতটুকুই। পরবর্তী Lesson-এ আমরা Machine Learning-এর আরও একটি গুরুত্বপূর্ণ Concept শিখব। AI Engineering শেখার এই Journey-তে আমাদের সঙ্গে থাকো।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "আজকের মতো এতটুকুই। পরবর্তী Lesson-এ শিখব ML-এর আরও একটি গুরুত্বপূর্ণ Concept।",
      },
      {
        startRatio: 0.58,
        text: "AI Engineering শেখার এই Journey-তে আমাদের সঙ্গে থাকো।",
      },
    ],
  },
] as const;

export const getTrnScene = (id: TrnSceneId): TrnSceneMeta => {
  const found = TRN_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 14 scene: ${id}`);
  }
  return found;
};

export const TRN_SCENE_STARTS: Record<TrnSceneId, number> = (() => {
  const map = {} as Record<TrnSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < TRN_SCENES.length; i++) {
    const s = TRN_SCENES[i];
    map[s.id] = cursor;
    cursor += s.sceneFrames - TRN_TRANSITION_FRAMES;
  }
  return map;
})();

export const TRN_TOTAL_FRAMES =
  TRN_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (TRN_SCENES.length - 1) * TRN_TRANSITION_FRAMES;

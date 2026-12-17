import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: hind } = loadHind("normal", { weights: ["600", "700"], subsets: ["bengali", "latin"] });
const { fontFamily: inter } = loadInter("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["500", "700"], subsets: ["latin"] });

export const FT_BANGLA = `${hind}, ${inter}, sans-serif`;
export const FT_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const FT_MONO = `${mono}, monospace`;

export const FT_FPS = 30;
export const FT_WIDTH = 1080;
export const FT_HEIGHT = 1920;
export const FT_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const FT_AUDIO_DIR = "AI video audio/lesson 20(Fine Tunnng)";

export const fineTuningLesson20Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type FineTuningLesson20Props = z.infer<typeof fineTuningLesson20Schema>;

// "Neural Calibration" palette
export const C = {
  bg: "#060916",
  bg2: "#0D142B",
  card: "rgba(13, 20, 44, 0.88)",
  border: "rgba(255,255,255,0.16)",
  text: "#F3F6FF",
  muted: "#95A3C6",
  amber: "#FBBF24",
  amberDeep: "#F59E0B",
  cyan: "#22D3EE",
  violet: "#A78BFA",
  green: "#34D399",
  red: "#FB7185",
} as const;

export type FtScene = {
  id: number;
  startSec: number;
  endSec: number;
  audioFile: string;
  cues: string[];
};

// Timings from narration_subtitles.srt & per-scene WAVs from scenes_manifest.json
export const FT_SCENES: FtScene[] = [
  {
    id: 1,
    startSec: 0,
    endSec: 14,
    audioFile: `${FT_AUDIO_DIR}/scene_01_curious_scene_1.wav`,
    cues: [
      "আমরা ChatGPT-এর মতো Powerful AI Model ব্যবহার করছি।",
      "কিন্তু কখনো কি ভেবেছ, একটি General-purpose AI Model-কে কীভাবে নির্দিষ্ট একটি কাজের জন্য আরও দক্ষ করে তোলা যায়?",
      "এই প্রক্রিয়ার নাম Fine-Tuning।",
    ],
  },
  {
    id: 2,
    startSec: 14,
    endSec: 27,
    audioFile: `${FT_AUDIO_DIR}/scene_02_explanatory_scene_2.wav`,
    cues: [
      "Fine-Tuning হলো একটি Pre-trained Large Language Model-কে ছোট একটি Task-specific Dataset দিয়ে আরও Train করার প্রক্রিয়া।",
      "এর মাধ্যমে Model-কে নির্দিষ্ট Domain অথবা Task-এর জন্য Adapt করা যায়।",
    ],
  },
  {
    id: 3,
    startSec: 27,
    endSec: 44,
    audioFile: `${FT_AUDIO_DIR}/scene_03_educational_scene_3.wav`,
    cues: [
      "ধরো, একটি LLM ইতোমধ্যে General Knowledge দিয়ে Pre-train করা হয়েছে।",
      "কিন্তু তুমি চাও, এটি বিশেষভাবে Customer Support-এর প্রশ্নের উত্তর দিক।",
      "তখন Customer Support-এর Question এবং Answer Dataset ব্যবহার করে Model-টিকে Fine-Tune করতে পারো।",
    ],
  },
  {
    id: 4,
    startSec: 44,
    endSec: 57,
    audioFile: `${FT_AUDIO_DIR}/scene_04_analytical_scene_4.wav`,
    cues: [
      "Fine-Tuning-এর সাধারণ Workflow হলো Pre-trained Model নির্বাচন, Task-specific Dataset তৈরি, Data Preparation, Model Training এবং Evaluation।",
      "Training-এর সময় Model-এর Trainable Parameters আপডেট করা হয়।",
    ],
  },
  {
    id: 5,
    startSec: 57,
    endSec: 73,
    audioFile: `${FT_AUDIO_DIR}/scene_05_explanatory_scene_5.wav`,
    cues: [
      "Fine-Tuning-এর কয়েকটি গুরুত্বপূর্ণ Technique রয়েছে। যেমন Full Fine-Tuning, Parameter-Efficient Fine-Tuning, LoRA এবং QLoRA।",
      "বিশেষ করে LoRA এবং QLoRA তুলনামূলক কম Resource ব্যবহার করে Model Adapt করতে সাহায্য করে।",
    ],
  },
  {
    id: 6,
    startSec: 73,
    endSec: 87,
    audioFile: `${FT_AUDIO_DIR}/scene_06_analytical_scene_6.wav`,
    cues: [
      "তবে প্রতিটি সমস্যার সমাধান Fine-Tuning নয়।",
      "Prompt Engineering দিয়ে Instruction পরিবর্তন করা যায়। RAG ব্যবহার করে External Knowledge যুক্ত করা যায়।",
      "আর Fine-Tuning ব্যবহার করা যায় নির্দিষ্ট Task এবং Behaviour উন্নত করার জন্য।",
    ],
  },
  {
    id: 7,
    startSec: 87,
    endSec: 104,
    audioFile: `${FT_AUDIO_DIR}/scene_07_professional_scene_7.wav`,
    cues: [
      "একজন AI Engineer হিসেবে আমাদের জানতে হবে কখন Fine-Tuning ব্যবহার করতে হবে এবং কখন Prompt Engineering অথবা RAG যথেষ্ট।",
      "কারণ ভালো Engineering মানে শুধু Powerful Model তৈরি করা নয়, বরং সঠিক সমস্যার জন্য সঠিক Solution নির্বাচন করা।",
    ],
  },
  {
    id: 8,
    startSec: 104,
    endSec: 115,
    audioFile: `${FT_AUDIO_DIR}/scene_08_inspirational_scene_8.wav`,
    cues: [
      "পরবর্তী সময়ে আমরা Practical Fine-Tuning শিখব Hugging Face, LoRA এবং QLoRA ব্যবহার করে।",
      "AI Engineering শেখার এই Journey-তে যুক্ত থাকতে আমাদের সঙ্গে থাকো।",
    ],
  },
];

export const FT_TOTAL_FRAMES = FT_SCENES[FT_SCENES.length - 1].endSec * FT_FPS;
export const sceneFrom = (id: number) => FT_SCENES[id - 1].startSec * FT_FPS;
export const sceneDur = (id: number) => (FT_SCENES[id - 1].endSec - FT_SCENES[id - 1].startSec) * FT_FPS;

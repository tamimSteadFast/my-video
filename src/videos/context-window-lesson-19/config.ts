import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: hind } = loadHind("normal", { weights: ["600", "700"], subsets: ["bengali", "latin"] });
const { fontFamily: inter } = loadInter("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["500", "700"], subsets: ["latin"] });

export const CW_BANGLA = `${hind}, ${inter}, sans-serif`;
export const CW_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const CW_MONO = `${mono}, monospace`;

export const CW_FPS = 30;
export const CW_WIDTH = 1080;
export const CW_HEIGHT = 1920;
export const CW_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const CW_AUDIO = "AI video audio/lesson 19(Context-window)/full_narration_merged_all_scenes.wav";

export const contextWindowLesson19Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type ContextWindowLesson19Props = z.infer<typeof contextWindowLesson19Schema>;

// "The Window" palette
export const C = {
  bg: "#070B1A",
  bg2: "#0E1530",
  card: "rgba(16, 24, 52, 0.85)",
  border: "rgba(255,255,255,0.16)",
  text: "#F1F5FF",
  muted: "#93A0C4",
  amber: "#FBBF24",
  amberDeep: "#F59E0B",
  cyan: "#22D3EE",
  violet: "#A78BFA",
  green: "#34D399",
  red: "#FB7185",
} as const;

export type CwScene = { id: number; startSec: number; endSec: number; cues: string[] };

// Timings from narration_subtitles.srt
export const CW_SCENES: CwScene[] = [
  {
    id: 1,
    startSec: 0,
    endSec: 14,
    cues: [
      "তুমি কি কখনো ভেবেছ, ChatGPT কীভাবে আমাদের আগের কথাগুলো মনে রেখে উত্তর দেয়?",
      "আবার কখনো কেন পুরোনো কথাগুলো ভুলে যায়?",
      "এর পেছনে রয়েছে একটি গুরুত্বপূর্ণ Concept, যার নাম Context Window।",
    ],
  },
  {
    id: 2,
    startSec: 14,
    endSec: 26,
    cues: [
      "Context Window হলো একটি নির্দিষ্ট পরিমাণ Tokens, যা একটি Large Language Model একবারে Input হিসেবে গ্রহণ এবং Process করতে পারে।",
      "সহজভাবে বললে, এটি হলো Model-এর Working Context-এর একটি সীমাবদ্ধ জায়গা।",
    ],
  },
  {
    id: 3,
    startSec: 26,
    endSec: 38,
    cues: [
      "ধরো, একটি AI Model-এর Context Window 128K Tokens।",
      "এখানে System Instructions, Conversation History, User Prompt এবং Retrieved Documents সবকিছু মিলিয়ে Context তৈরি হয়।",
    ],
  },
  {
    id: 4,
    startSec: 38,
    endSec: 57,
    cues: [
      "এখন প্রশ্ন হলো Token কী?",
      "Token হলো Text-এর এমন একটি Unit, যেটি Language Model Processing-এর সময় ব্যবহার করে।",
      "একটি Word কখনো একটি Token হতে পারে, আবার কখনো একাধিক Tokens-এ বিভক্ত হতে পারে।",
      "তাই মনে রাখবে, One Token is not equal to One Word।",
    ],
  },
  {
    id: 5,
    startSec: 57,
    endSec: 69,
    cues: [
      "Context Window বড় হলেই কিন্তু Model বেশি Intelligent হয়ে যায় না।",
      "কারণ বেশি Information Process করতে পারা এবং সেই Information সঠিকভাবে Understand ও Utilize করতে পারা দুটি আলাদা বিষয়।",
    ],
  },
  {
    id: 6,
    startSec: 69,
    endSec: 84,
    cues: [
      "একজন AI Engineer হিসেবে Chatbot, RAG এবং AI Agent তৈরি করার সময় Context Window Manage করতে হয়।",
      "এজন্য Conversation Summarization, Token Optimization এবং Relevant Information Retrieval-এর মতো Techniques ব্যবহার করা হয়।",
    ],
  },
  {
    id: 7,
    startSec: 84,
    endSec: 96,
    cues: [
      "সুতরাং Context Window শুধু একটি Technical Term নয়।",
      "এটি LLM Application Design-এর একটি গুরুত্বপূর্ণ বিষয়।",
      "তুমি যদি একজন AI Engineer হতে চাও, তাহলে Context Management অবশ্যই শিখতে হবে।",
    ],
  },
];

export const CW_TOTAL_FRAMES = CW_SCENES[CW_SCENES.length - 1].endSec * CW_FPS;
export const sceneFrom = (id: number) => CW_SCENES[id - 1].startSec * CW_FPS;
export const sceneDur = (id: number) => (CW_SCENES[id - 1].endSec - CW_SCENES[id - 1].startSec) * CW_FPS;

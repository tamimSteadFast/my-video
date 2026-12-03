import { loadFont as loadNotoSansBengali } from "@remotion/google-fonts/NotoSansBengali";
import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";
import type { Caption } from "../../shared/captions";

const { fontFamily: bengaliFont } = loadNotoSansBengali("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
});

const { fontFamily: spaceGrotesk } = loadSpaceGrotesk("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const { fontFamily: jetBrainsMono } = loadJetBrainsMono("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const CTX_FONT = `${bengaliFont}, ${spaceGrotesk}, sans-serif`;
export const CTX_DISPLAY = `${spaceGrotesk}, ${bengaliFont}, sans-serif`;
export const CTX_MONO = `${jetBrainsMono}, monospace`;

export const CTX_FPS = 30;
export const CTX_LEAD_SEC = 0.2;
export const CTX_TAIL_SEC = 0.3;

export const llmContextSchema = z.object({
  showSubtitles: z.boolean().default(true),
  showHud: z.boolean().default(true),
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
});

export type LlmContextProps = z.infer<typeof llmContextSchema>;

export const LLM_CONTEXT_DEFAULT_PROPS: LlmContextProps = {
  showSubtitles: true,
  showHud: true,
  hasVoiceover: true,
  hasSfx: true,
};

// Dark Navy & Electric Blue Futuristic Software Engineering Palette
export const CTX_C = {
  bg: "#020617",
  bgDeep: "#03091E",
  navy: "#07112B",
  navyCard: "rgba(7, 17, 43, 0.86)",
  navyElevated: "rgba(11, 24, 58, 0.94)",
  glass: "rgba(10, 22, 54, 0.72)",
  electric: "#00D4FF",
  electricBright: "#38E8FF",
  blue: "#2563EB",
  blueSoft: "#38BDF8",
  indigo: "#6366F1",
  cyanGlow: "rgba(0, 212, 255, 0.45)",
  blueGlow: "rgba(37, 99, 235, 0.45)",
  borderElectric: "rgba(0, 212, 255, 0.34)",
  borderBlue: "rgba(56, 189, 248, 0.24)",
  borderSubtle: "rgba(148, 163, 184, 0.16)",
  emerald: "#10B981",
  emeraldGlow: "rgba(16, 185, 129, 0.35)",
  amber: "#F59E0B",
  rose: "#F43F5E",
  roseGlow: "rgba(244, 63, 94, 0.35)",
  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#94A3B8",
} as const;

export const CTX_ASSETS = {
  engineerCurious: "llm-context/engineer-curious.jpg",
  engineerArchitect: "llm-context/engineer-architect.jpg",
  engineerConfident: "llm-context/engineer-confident.jpg",
} as const;

const AUDIO_BASE = "AI video audio/lesson 7 (context)";

export type CtxSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8"
  | "scene9";

export type CtxSceneMeta = {
  readonly id: CtxSceneId;
  readonly number: number;
  readonly tag: string;
  readonly title: string;
  readonly emotion: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly captions: readonly Caption[];
};

const toSceneFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + CTX_LEAD_SEC + CTX_TAIL_SEC) * CTX_FPS);

export const CTX_SCENES: readonly CtxSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    tag: "LESSON 07 · HOOK",
    title: "What is Context?",
    emotion: "Curious",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 11.31,
    sceneFrames: toSceneFrames(11.31),
    captions: [
      {
        startSec: 0,
        endSec: 4.2,
        text: "তুমি কি কখনো ভেবেছ, ChatGPT কীভাবে তোমার আগের প্রশ্ন মনে রেখে",
      },
      {
        startSec: 4.2,
        endSec: 7.4,
        text: "পরের প্রশ্নের উত্তর দেয়?",
      },
      {
        startSec: 7.4,
        endSec: 11.31,
        text: "এর পেছনে রয়েছে একটি গুরুত্বপূর্ণ Concept, যার নাম Context।",
      },
    ],
  },
  {
    id: "scene2",
    number: 2,
    tag: "CORE DEFINITION",
    title: "Context in LLMs",
    emotion: "Explanatory",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 15.68,
    sceneFrames: toSceneFrames(15.68),
    captions: [
      {
        startSec: 0,
        endSec: 5.5,
        text: "Large Language Model বা LLM-এর ক্ষেত্রে Context হলো সেই Information,",
      },
      {
        startSec: 5.5,
        endSec: 8.6,
        text: "যা Prompt-এর সঙ্গে Model-কে দেওয়া হয়।",
      },
      {
        startSec: 8.6,
        endSec: 12.2,
        text: "এর মধ্যে থাকতে পারে User-এর প্রশ্ন, আগের Conversation,",
      },
      {
        startSec: 12.2,
        endSec: 15.68,
        text: "System Instructions এবং প্রয়োজনীয় Supporting Documents।",
      },
    ],
  },
  {
    id: "scene3",
    number: 3,
    tag: "LIVE EXAMPLE",
    title: "Without vs With Context",
    emotion: "Engaging",
    audioFile: `${AUDIO_BASE}/scene_03_engaging_scene_3.wav`,
    voiceSec: 20.58,
    sceneFrames: toSceneFrames(20.58),
    captions: [
      {
        startSec: 0,
        endSec: 4.2,
        text: "ধরো, তুমি আমাকে প্রশ্ন করলে, এটা কীভাবে কাজ করে?",
      },
      {
        startSec: 4.2,
        endSec: 8.0,
        text: "কিন্তু আমি জানি না তুমি কোন বিষয়টি নিয়ে কথা বলছ।",
      },
      {
        startSec: 8.0,
        endSec: 13.0,
        text: "এবার যদি তুমি আগে বলো, আমি একটি RAG-based Chatbot তৈরি করছি,",
      },
      {
        startSec: 13.0,
        endSec: 16.8,
        text: "তাহলে পরের প্রশ্নের অর্থ বুঝতে আমার সুবিধা হবে।",
      },
      {
        startSec: 16.8,
        endSec: 20.58,
        text: "আগের Information-টাই এখানে Context হিসেবে কাজ করছে।",
      },
    ],
  },
  {
    id: "scene4",
    number: 4,
    tag: "AI ARCHITECTURE",
    title: "Sources of Context",
    emotion: "Analytical",
    audioFile: `${AUDIO_BASE}/scene_04_analytical_scene_4.wav`,
    voiceSec: 15.53,
    sceneFrames: toSceneFrames(15.53),
    captions: [
      {
        startSec: 0,
        endSec: 4.2,
        text: "একটি AI Application-এ Context বিভিন্ন জায়গা থেকে আসতে পারে।",
      },
      {
        startSec: 4.2,
        endSec: 8.5,
        text: "যেমন User Prompt, Conversation History, System Instructions,",
      },
      {
        startSec: 8.5,
        endSec: 11.4,
        text: "Database এবং External Documents।",
      },
      {
        startSec: 11.4,
        endSec: 15.53,
        text: "একজন AI Engineer এই Information সংগ্রহ করে LLM-এর কাছে পাঠান।",
      },
    ],
  },
  {
    id: "scene5",
    number: 5,
    tag: "TOKEN LIMITS",
    title: "Context Window",
    emotion: "Educational",
    audioFile: `${AUDIO_BASE}/scene_05_educational_scene_5.wav`,
    voiceSec: 14.94,
    sceneFrames: toSceneFrames(14.94),
    captions: [
      {
        startSec: 0,
        endSec: 3.0,
        text: "এবার আসি Context Window-তে।",
      },
      {
        startSec: 3.0,
        endSec: 7.8,
        text: "Context Window হলো Model একবারে যে পরিমাণ Token Input হিসেবে গ্রহণ করতে",
      },
      {
        startSec: 7.8,
        endSec: 11.3,
        text: "এবং Generation-এর সময় বিবেচনায় রাখতে পারে, তার সীমা।",
      },
      {
        startSec: 11.3,
        endSec: 14.94,
        text: "প্রতিটি Model-এর Context Window Capacity আলাদা হতে পারে।",
      },
    ],
  },
  {
    id: "scene6",
    number: 6,
    tag: "KEY DISTINCTION",
    title: "Context vs Memory",
    emotion: "Explanatory",
    audioFile: `${AUDIO_BASE}/scene_06_explanatory_scene_6.wav`,
    voiceSec: 14.72,
    sceneFrames: toSceneFrames(14.72),
    captions: [
      {
        startSec: 0,
        endSec: 3.3,
        text: "Context এবং Memory কিন্তু এক জিনিস নয়।",
      },
      {
        startSec: 3.3,
        endSec: 7.6,
        text: "Context হলো বর্তমান Request-এর সঙ্গে Model-কে দেওয়া Information।",
      },
      {
        startSec: 7.6,
        endSec: 11.4,
        text: "আর Memory হলো ভবিষ্যতে ব্যবহারের জন্য সংরক্ষিত Information,",
      },
      {
        startSec: 11.4,
        endSec: 14.72,
        text: "যা প্রয়োজন অনুযায়ী আবার Context-এর অংশ হতে পারে।",
      },
    ],
  },
  {
    id: "scene7",
    number: 7,
    tag: "ENGINEERING ANALOGY",
    title: "API Payload = Context",
    emotion: "Professional",
    audioFile: `${AUDIO_BASE}/scene_07_professional_scene_7.wav`,
    voiceSec: 16.75,
    sceneFrames: toSceneFrames(16.75),
    captions: [
      {
        startSec: 0,
        endSec: 5.0,
        text: "একজন Software Engineer হিসেবে আমরা API Request-এর মাধ্যমে Backend-এ Data পাঠাই।",
      },
      {
        startSec: 5.0,
        endSec: 10.6,
        text: "ঠিক একইভাবে AI Application-এ প্রয়োজনীয় Context তৈরি করে LLM-কে পাঠাতে হয়।",
      },
      {
        startSec: 10.6,
        endSec: 16.75,
        text: "এটি ভালোভাবে পরিচালনা করতে না পারলে AI-এর Response ভুল বা Irrelevant হতে পারে।",
      },
    ],
  },
  {
    id: "scene8",
    number: 8,
    tag: "AI ENGINEER ROADMAP",
    title: "Core Context Skills",
    emotion: "Inspirational",
    audioFile: `${AUDIO_BASE}/scene_08_inspirational_scene_8.wav`,
    voiceSec: 14.07,
    sceneFrames: toSceneFrames(14.07),
    captions: [
      {
        startSec: 0,
        endSec: 4.5,
        text: "একজন AI Engineer হিসেবে তোমাকে Context Management, Tokenization,",
      },
      {
        startSec: 4.5,
        endSec: 8.2,
        text: "Context Window এবং Context Engineering শিখতে হবে।",
      },
      {
        startSec: 8.2,
        endSec: 14.07,
        text: "কারণ Advanced RAG System এবং AI Agent তৈরি করতে এই Knowledge অত্যন্ত গুরুত্বপূর্ণ।",
      },
    ],
  },
  {
    id: "scene9",
    number: 9,
    tag: "NEXT LESSON · 08",
    title: "Up Next: Tokenization",
    emotion: "Energetic",
    audioFile: `${AUDIO_BASE}/scene_09_energetic_scene_9.wav`,
    voiceSec: 11.42,
    sceneFrames: toSceneFrames(11.42),
    captions: [
      {
        startSec: 0,
        endSec: 2.3,
        text: "আজকের মতো এতটুকুই।",
      },
      {
        startSec: 2.3,
        endSec: 7.4,
        text: "পরবর্তী Lesson-এ আমরা শিখব Tokenization কী এবং LLM কীভাবে Text-কে Token-এ Convert করে।",
      },
      {
        startSec: 7.4,
        endSec: 11.42,
        text: "AI Engineering শেখার এই Journey-তে সঙ্গে থাকো।",
      },
    ],
  },
] as const;

export const getCtxScene = (id: CtxSceneId): CtxSceneMeta => {
  const found = CTX_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 7 scene: ${id}`);
  }
  return found;
};

export const getCtxSceneStart = (id: CtxSceneId): number => {
  let acc = 0;
  for (const s of CTX_SCENES) {
    if (s.id === id) return acc;
    acc += s.sceneFrames;
  }
  return acc;
};

export const CTX_TOTAL_FRAMES = CTX_SCENES.reduce(
  (sum, s) => sum + s.sceneFrames,
  0,
);

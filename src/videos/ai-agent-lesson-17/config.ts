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

export const AGT_DISPLAY = `${spaceGrotesk}, "Noto Sans Bengali", "Hind Siliguri", sans-serif`;
export const AGT_MONO = `${jetBrainsMono}, monospace`;
export const AGT_BANGLA = `"Noto Sans Bengali", "Hind Siliguri", ${spaceGrotesk}, sans-serif`;

export const AGT_FPS = 30;
export const AGT_WIDTH = 1080;
export const AGT_HEIGHT = 1920;
export const AGT_LEAD_SEC = 0.2;
export const AGT_TAIL_SEC = 0.3;
export const AGT_TRANSITION_FRAMES = 12;

// Strict Facebook/Instagram Reels 9:16 (1080x1920) safe zone -> 880x1360 usable area
export const AGT_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const aiAgentLesson17Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
  showSubtitles: z.boolean().default(true),
});

export type AiAgentLesson17Props = z.infer<typeof aiAgentLesson17Schema>;

export const AGT_LESSON_17_DEFAULT_PROPS: AiAgentLesson17Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
  showSubtitles: true,
};

// "Autonomous Orbital Command" Palette
export const AGT_C = {
  bg: "#040712",
  bgDeep: "#0A0F24",
  slateMid: "#111A36",
  card: "rgba(9, 14, 34, 0.90)",
  glass: "rgba(14, 22, 50, 0.80)",

  // Primary Autonomous Core & Perception — Electric Teal
  teal: "#14B8A6",
  tealBright: "#2DD4BF",
  tealSoft: "#5EEAD4",
  tealDeep: "#0F766E",
  tealGlow: "rgba(20, 184, 166, 0.46)",

  // LLM Reasoning Core — Neural Indigo
  indigo: "#6366F1",
  indigoBright: "#818CF8",
  indigoDeep: "#4338CA",
  indigoGlow: "rgba(99, 102, 241, 0.44)",

  // Action / Tool / API Execution — Signal Amber
  amber: "#F59E0B",
  amberBright: "#FBBF24",
  amberSoft: "#FDE68A",
  amberGlow: "rgba(245, 158, 11, 0.42)",

  // Memory / Verified Output / Feedback — Neon Emerald
  emerald: "#10B981",
  emeraldBright: "#34D399",
  emeraldGlow: "rgba(16, 185, 129, 0.44)",

  // Passive Chatbot Limit / Guardrails — Alert Rose
  rose: "#F43F5E",
  roseBright: "#FDA4AF",
  roseGlow: "rgba(244, 63, 94, 0.40)",

  // Typography & Borders
  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#64748B",
  borderSubtle: "rgba(45, 212, 191, 0.24)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 17(AI agent)";

export type AgtSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7";

export type SubtitleCue = {
  readonly startRatio: number;
  readonly text: string;
};

export type AgtSceneMeta = {
  readonly id: AgtSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly subtitle: string;
  readonly subtitleCues: readonly SubtitleCue[];
};

const toFrames = (voiceSec: number): number =>
  Math.ceil((voiceSec + AGT_LEAD_SEC + AGT_TAIL_SEC) * AGT_FPS);

export const AGT_SCENES: readonly AgtSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · Research Report & AI Agent",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 16.08,
    sceneFrames: toFrames(16.08), // 498
    subtitle:
      "ধরো, তুমি একটি AI Assistant-কে বললে, আমার জন্য একটি Research Report তৈরি করো। এখন AI শুধু তোমাকে Research করার পদ্ধতি বলে দেবে, নাকি নিজেই বিভিন্ন Website থেকে তথ্য সংগ্রহ করে Report তৈরি করবে? এই কাজটি করতে পারে AI Agent!",
    subtitleCues: [
      {
        startRatio: 0,
        text: "ধরো, তুমি একটি AI Assistant-কে বললে, আমার জন্য একটি Research Report তৈরি করো।",
      },
      {
        startRatio: 0.30,
        text: "এখন AI শুধু তোমাকে Research করার পদ্ধতি বলে দেবে,",
      },
      {
        startRatio: 0.56,
        text: "নাকি নিজেই বিভিন্ন Website থেকে তথ্য সংগ্রহ করে Report তৈরি করবে?",
      },
      {
        startRatio: 0.84,
        text: "এই কাজটি করতে পারে AI Agent!",
      },
    ],
  },
  {
    id: "scene2",
    number: 2,
    title: "Definition · Autonomous Software System",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 14.51,
    sceneFrames: toFrames(14.51), // 451
    subtitle:
      "AI Agent হলো এমন একটি Autonomous Software System, যেটি নিজের Environment থেকে Information সংগ্রহ করতে পারে, সেই Information বিশ্লেষণ করে Decision নিতে পারে এবং নির্দিষ্ট Goal অর্জনের জন্য বিভিন্ন Action সম্পাদন করতে পারে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "AI Agent হলো এমন একটি Autonomous Software System,",
      },
      {
        startRatio: 0.25,
        text: "যেটি নিজের Environment থেকে Information সংগ্রহ করতে পারে,",
      },
      {
        startRatio: 0.52,
        text: "সেই Information বিশ্লেষণ করে Decision নিতে পারে",
      },
      {
        startRatio: 0.74,
        text: "এবং নির্দিষ্ট Goal অর্জনের জন্য বিভিন্ন Action সম্পাদন করতে পারে।",
      },
    ],
  },
  {
    id: "scene3",
    number: 3,
    title: "Workflow · The 4-Step Agentic Loop",
    audioFile: `${AUDIO_BASE}/scene_03_analytical_scene_3.wav`,
    voiceSec: 17.76,
    sceneFrames: toFrames(17.76), // 548
    subtitle:
      "একটি AI Agent সাধারণত কয়েকটি ধাপে কাজ করে। প্রথমে Perception-এর মাধ্যমে Information সংগ্রহ করে। এরপর Reasoning করে Decision নেয়। তারপর Action-এর মাধ্যমে Tools বা External API ব্যবহার করে এবং সবশেষে Feedback থেকে Result পর্যবেক্ষণ করে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "একটি AI Agent সাধারণত কয়েকটি ধাপে কাজ করে।",
      },
      {
        startRatio: 0.18,
        text: "প্রথমে Perception-এর মাধ্যমে Information সংগ্রহ করে।",
      },
      {
        startRatio: 0.40,
        text: "এরপর Reasoning করে Decision নেয়।",
      },
      {
        startRatio: 0.58,
        text: "তারপর Action-এর মাধ্যমে Tools বা External API ব্যবহার করে",
      },
      {
        startRatio: 0.80,
        text: "এবং সবশেষে Feedback থেকে Result পর্যবেক্ষণ করে।",
      },
    ],
  },
  {
    id: "scene4",
    number: 4,
    title: "Architecture · 4 Core Components",
    audioFile: `${AUDIO_BASE}/scene_04_educational_scene_4.wav`,
    voiceSec: 17.84,
    sceneFrames: toFrames(17.84), // 551
    subtitle:
      "একটি AI Agent-এর গুরুত্বপূর্ণ Components হলো LLM, Tools, Memory এবং Planning। LLM Reasoning করতে সাহায্য করে। Tools দিয়ে External Systems ব্যবহার করা যায়। Memory প্রয়োজনীয় Information ধরে রাখে এবং Planning বড় Task-কে ছোট ছোট Task-এ ভাগ করে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "একটি AI Agent-এর গুরুত্বপূর্ণ Components হলো LLM, Tools, Memory এবং Planning।",
      },
      {
        startRatio: 0.25,
        text: "LLM Reasoning করতে সাহায্য করে।",
      },
      {
        startRatio: 0.43,
        text: "Tools দিয়ে External Systems ব্যবহার করা যায়।",
      },
      {
        startRatio: 0.62,
        text: "Memory প্রয়োজনীয় Information ধরে রাখে",
      },
      {
        startRatio: 0.78,
        text: "এবং Planning বড় Task-কে ছোট ছোট Task-এ ভাগ করে।",
      },
    ],
  },
  {
    id: "scene5",
    number: 5,
    title: "Comparison · Chatbot vs AI Agent",
    audioFile: `${AUDIO_BASE}/scene_05_engaging_scene_5.wav`,
    voiceSec: 15.24,
    sceneFrames: toFrames(15.24), // 473
    subtitle:
      "এখন Chatbot এবং AI Agent-এর পার্থক্য বুঝি। একটি সাধারণ Chatbot মূলত তোমার প্রশ্নের উত্তর দেয়। কিন্তু AI Agent API Call করতে পারে, Database থেকে Information সংগ্রহ করতে পারে এবং প্রয়োজন অনুযায়ী একাধিক Action সম্পন্ন করতে পারে।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "এখন Chatbot এবং AI Agent-এর পার্থক্য বুঝি।",
      },
      {
        startRatio: 0.20,
        text: "একটি সাধারণ Chatbot মূলত তোমার প্রশ্নের উত্তর দেয়।",
      },
      {
        startRatio: 0.44,
        text: "কিন্তু AI Agent API Call করতে পারে, Database থেকে Information সংগ্রহ করতে পারে",
      },
      {
        startRatio: 0.74,
        text: "এবং প্রয়োজন অনুযায়ী একাধিক Action সম্পন্ন করতে পারে।",
      },
    ],
  },
  {
    id: "scene6",
    number: 6,
    title: "Practical · Use Cases & Web Dev Stack",
    audioFile: `${AUDIO_BASE}/scene_06_practical_scene_6.wav`,
    voiceSec: 19.49,
    sceneFrames: toFrames(19.49), // 600
    subtitle:
      "বাস্তব Software Development-এ AI Agent ব্যবহার হচ্ছে Customer Support Automation, AI Coding Assistant, Research Automation এবং Personal Assistant তৈরিতে। একজন Web Developer হিসেবে তুমি React, FastAPI, LLM এবং LangGraph ব্যবহার করে নিজের AI Agent তৈরি করতে পারো।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "বাস্তব Software Development-এ AI Agent ব্যবহার হচ্ছে",
      },
      {
        startRatio: 0.18,
        text: "Customer Support Automation, AI Coding Assistant,",
      },
      {
        startRatio: 0.40,
        text: "Research Automation এবং Personal Assistant তৈরিতে।",
      },
      {
        startRatio: 0.58,
        text: "একজন Web Developer হিসেবে তুমি React, FastAPI, LLM এবং LangGraph",
      },
      {
        startRatio: 0.80,
        text: "ব্যবহার করে নিজের AI Agent তৈরি করতে পারো।",
      },
    ],
  },
  {
    id: "scene7",
    number: 7,
    title: "Outro · Production AI Engineering",
    audioFile: `${AUDIO_BASE}/scene_07_inspirational_scene_7.wav`,
    voiceSec: 19.40,
    sceneFrames: toFrames(19.40), // 597
    subtitle:
      "তবে মনে রাখবে, AI Agent তৈরি করা মানে শুধু একটি LLM-এর সঙ্গে API Connect করা নয়। এখানে Tool Calling, Memory Management, Planning, Error Handling এবং Security নিশ্চিত করাও একজন AI Engineer-এর দায়িত্ব। আমাদের পরবর্তী লক্ষ্য হবে একটি Real-world AI Agent তৈরি করা।",
    subtitleCues: [
      {
        startRatio: 0,
        text: "তবে মনে রাখবে, AI Agent তৈরি করা মানে শুধু একটি LLM-এর সঙ্গে API Connect করা নয়।",
      },
      {
        startRatio: 0.28,
        text: "এখানে Tool Calling, Memory Management, Planning,",
      },
      {
        startRatio: 0.52,
        text: "Error Handling এবং Security নিশ্চিত করাও একজন AI Engineer-এর দায়িত্ব।",
      },
      {
        startRatio: 0.78,
        text: "আমাদের পরবর্তী লক্ষ্য হবে একটি Real-world AI Agent তৈরি করা।",
      },
    ],
  },
];

export const getAgtScene = (id: AgtSceneId): AgtSceneMeta => {
  const found = AGT_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 17 scene: ${id}`);
  }
  return found;
};

export const AGT_SCENE_STARTS: Record<AgtSceneId, number> = (() => {
  const starts = {} as Record<AgtSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < AGT_SCENES.length; i++) {
    const scene = AGT_SCENES[i];
    starts[scene.id] = cursor;
    cursor += scene.sceneFrames - (i < AGT_SCENES.length - 1 ? AGT_TRANSITION_FRAMES : 0);
  }
  return starts;
})();

export const AGT_TOTAL_FRAMES: number =
  AGT_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (AGT_SCENES.length - 1) * AGT_TRANSITION_FRAMES;

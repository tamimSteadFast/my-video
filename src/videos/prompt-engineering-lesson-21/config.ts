import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: hind } = loadHind("normal", { weights: ["600", "700"], subsets: ["bengali", "latin"] });
const { fontFamily: inter } = loadInter("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["500", "700"], subsets: ["latin"] });

export const PE_BANGLA = `${hind}, ${inter}, sans-serif`;
export const PE_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const PE_MONO = `${mono}, monospace`;

export const PE_FPS = 30;
export const PE_WIDTH = 1080;
export const PE_HEIGHT = 1920;
export const PE_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const PE_AUDIO_DIR = "AI video audio/lesson 21(Prompt Engineering)";

export const promptEngineeringLesson21Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type PromptEngineeringLesson21Props = z.infer<typeof promptEngineeringLesson21Schema>;

// Consistent series palette ("Neural Calibration")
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

export type PeScene = {
  id: number;
  startSec: number;
  endSec: number;
  audioFile: string;
  cues: string[];
};

// Exact timings from narration_subtitles.srt & per-scene WAVs from scenes_manifest.json
export const PE_SCENES: PeScene[] = [
  {
    id: 1,
    startSec: 0,
    endSec: 13,
    audioFile: `${PE_AUDIO_DIR}/scene_01_curious_scene_1.wav`,
    cues: [
      "তুমি কি কখনো ভেবেছ, ChatGPT-কে একই প্রশ্ন করেও কেন কখনো ভালো উত্তর পাওয়া যায়,",
      "আবার কখনো পাওয়া যায় অপ্রাসঙ্গিক উত্তর?",
      "এর পেছনে একটি গুরুত্বপূর্ণ বিষয় কাজ করে, আর সেটি হলো Prompt Engineering।",
    ],
  },
  {
    id: 2,
    startSec: 13,
    endSec: 26,
    audioFile: `${PE_AUDIO_DIR}/scene_02_explanatory_scene_2.wav`,
    cues: [
      "Prompt Engineering হলো এমন একটি প্রক্রিয়া, যেখানে আমরা Large Language Model বা LLM-কে নির্দিষ্ট Instruction এবং Context প্রদান করি,",
      "যাতে আমাদের প্রয়োজন অনুযায়ী Accurate, Relevant এবং Useful Output পাওয়া যায়।",
    ],
  },
  {
    id: 3,
    startSec: 26,
    endSec: 44,
    audioFile: `${PE_AUDIO_DIR}/scene_03_analytical_scene_3.wav`,
    cues: [
      "ধরো, তুমি ChatGPT-কে বললে Explain JavaScript। এটি একটি সাধারণ Prompt।",
      "কিন্তু তুমি যদি বলো, একজন Senior JavaScript Developer হিসেবে Beginner-কে সহজ বাংলায় JavaScript বুঝিয়ে দাও",
      "এবং Practical Code Example দাও, তাহলে AI আরও Structured Response দিতে পারবে।",
    ],
  },
  {
    id: 4,
    startSec: 44,
    endSec: 61,
    audioFile: `${PE_AUDIO_DIR}/scene_04_educational_scene_4.wav`,
    cues: [
      "একটি ভালো Prompt তৈরি করতে আমরা পাঁচটি বিষয় বিবেচনা করতে পারি।",
      "প্রথমত Role, দ্বিতীয়ত Context, তৃতীয়ত Task, চতুর্থত Constraints এবং পঞ্চমত Output Format।",
      "এই বিষয়গুলো AI-কে পরিষ্কারভাবে বুঝতে সাহায্য করে যে আমাদের প্রত্যাশা কী।",
    ],
  },
  {
    id: 5,
    startSec: 61,
    endSec: 76,
    audioFile: `${PE_AUDIO_DIR}/scene_05_engaging_scene_5.wav`,
    cues: [
      "Prompt Engineering-এর কয়েকটি গুরুত্বপূর্ণ Technique রয়েছে। যেমন Zero-Shot Prompting, যেখানে কোনো Example দেওয়া হয় না।",
      "Few-Shot Prompting, যেখানে কিছু Example দেওয়া হয়।",
      "এছাড়া Chain-of-Thought এবং ReAct-এর মতো Technique-ও রয়েছে।",
    ],
  },
  {
    id: 6,
    startSec: 76,
    endSec: 93,
    audioFile: `${PE_AUDIO_DIR}/scene_06_practical_scene_6.wav`,
    cues: [
      "ধরো, তুমি একটি AI Customer Support Application তৈরি করছ।",
      "এখানে AI-কে বলে দিতে হবে সে কী ধরনের প্রশ্নের উত্তর দেবে, কোন Information ব্যবহার করবে এবং Information না থাকলে কীভাবে Response দেবে।",
      "এই Instruction-গুলো Application-এর Behaviour নিয়ন্ত্রণে সাহায্য করে।",
    ],
  },
  {
    id: 7,
    startSec: 93,
    endSec: 106,
    audioFile: `${PE_AUDIO_DIR}/scene_07_inspirational_scene_7.wav`,
    cues: [
      "একজন AI Engineer হিসেবে তোমার লক্ষ্য শুধু AI-কে প্রশ্ন করা নয়।",
      "বরং Prompt Design, Context Management, Output Validation এবং AI Evaluation-এর মাধ্যমে Reliable AI Application তৈরি করা।",
    ],
  },
  {
    id: 8,
    startSec: 106,
    endSec: 120,
    audioFile: `${PE_AUDIO_DIR}/scene_08_energetic_scene_8.wav`,
    cues: [
      "আজকের জন্য তোমার Task হলো একটি Structured Prompt তৈরি করা, যেখানে AI একজন Senior Python Developer হিসেবে Beginner-কে Python শেখাবে।",
      "পরবর্তী ভিডিওতে আমরা আরও গভীরভাবে Prompt Engineering শিখব।",
    ],
  },
];

export const PE_TOTAL_FRAMES = PE_SCENES[PE_SCENES.length - 1].endSec * PE_FPS;
export const sceneFrom = (id: number) => PE_SCENES[id - 1].startSec * PE_FPS;
export const sceneDur = (id: number) => (PE_SCENES[id - 1].endSec - PE_SCENES[id - 1].startSec) * PE_FPS;

import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: hind } = loadHind("normal", { weights: ["600", "700"], subsets: ["bengali", "latin"] });
const { fontFamily: inter } = loadInter("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["500", "700"], subsets: ["latin"] });

export const HE_BANGLA = `${hind}, ${inter}, sans-serif`;
export const HE_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const HE_MONO = `${mono}, monospace`;

export const HE_FPS = 30;
export const HE_WIDTH = 1080;
export const HE_HEIGHT = 1920;
export const HE_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const HE_AUDIO = "AI video audio/lesson 23(Harness Eng)/full_narration_merged_all_scenes.wav";

export const harnessEngineeringLesson23Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type HarnessEngineeringLesson23Props = z.infer<typeof harnessEngineeringLesson23Schema>;

// Consistent cinematic AI Engineering dark palette
export const C = {
  bg: "#070B1A",
  bg2: "#0E1530",
  card: "rgba(14, 22, 48, 0.88)",
  cardSolid: "#0E1630",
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

export type HeScene = {
  id: number;
  startSec: number;
  endSec: number;
  cues: string[];
};

// Exact cumulative boundaries probed from scene_01..10.wav (= 144.94s total, matching full_narration_merged_all_scenes.wav)
export const HE_SCENES: HeScene[] = [
  {
    id: 1,
    startSec: 0,
    endSec: 14.87,
    cues: [
      "ধরো, তুমি একটি Powerful AI Model ব্যবহার করে একটি AI Coding Agent তৈরি করলে।",
      "কিন্তু সেই Agent কি নিজে থেকেই একটি সম্পূর্ণ Software Project নির্ভরযোগ্যভাবে তৈরি করতে পারবে?",
      "বাস্তবে বিষয়টি এত সহজ নয়।",
    ],
  },
  {
    id: 2,
    startSec: 14.87,
    endSec: 30.38,
    cues: [
      "এখানেই চলে আসে Harness Engineering।",
      "Harness Engineering হলো এমন একটি Engineering Practice, যেখানে AI Model-এর চারপাশে প্রয়োজনীয় Infrastructure তৈরি করা হয়,",
      "যাতে AI Agent দীর্ঘ এবং জটিল Task নির্ভরযোগ্যভাবে সম্পন্ন করতে পারে।",
    ],
  },
  {
    id: 3,
    startSec: 30.38,
    endSec: 45.22,
    cues: [
      "একটি AI Agent Harness-এর গুরুত্বপূর্ণ Component হলো Agent Loop।",
      "এখানে Agent প্রথমে Plan করে, এরপর Action নেয়, Result Observe করে এবং নিজের কাজ Evaluate করে।",
      "প্রয়োজন হলে আবার একই Process Repeat করে।",
    ],
  },
  {
    id: 4,
    startSec: 45.22,
    endSec: 60.08,
    cues: [
      "দ্বিতীয় গুরুত্বপূর্ণ বিষয় হলো Tool Definitions।",
      "AI Agent-কে Database, API, File System অথবা External Service ব্যবহার করতে হলে",
      "আমাদের নির্দিষ্ট Tools এবং তাদের Input ও Output Schema Define করে দিতে হয়।",
    ],
  },
  {
    id: 5,
    startSec: 60.08,
    endSec: 75.35,
    cues: [
      "তৃতীয় বিষয় হলো Context এবং Memory Management।",
      "একটি Long-running Agent যেন আগের কাজ, গুরুত্বপূর্ণ Decision এবং Current Task সম্পর্কে প্রয়োজনীয় তথ্য ধরে রাখতে পারে,",
      "সেজন্য Context এবং Memory সঠিকভাবে Manage করতে হয়।",
    ],
  },
  {
    id: 6,
    startSec: 75.35,
    endSec: 87.68,
    cues: [
      "এরপর আসে Permissions, Sandbox এবং Guardrails।",
      "এগুলো নিশ্চিত করে Agent কোন Resource Access করতে পারবে, কোথায় Code Execute করতে পারবে",
      "এবং কোন ধরনের Action নেওয়া থেকে বিরত থাকতে হবে।",
    ],
  },
  {
    id: 7,
    startSec: 87.68,
    endSec: 100.89,
    cues: [
      "আরেকটি গুরুত্বপূর্ণ Component হলো Feedback Mechanism।",
      "Tests, Linters এবং Evals ব্যবহার করে Agent নিজের তৈরি করা Result যাচাই করতে পারে।",
      "কোনো Error পাওয়া গেলে সেই Feedback ব্যবহার করে আবার কাজ করতে পারে।",
    ],
  },
  {
    id: 8,
    startSec: 100.89,
    endSec: 116.34,
    cues: [
      "ধরো, তুমি একটি AI Coding Agent তৈরি করেছ। User একটি Authentication System তৈরি করতে বলল।",
      "Agent Code লিখবে, Tests চালাবে, Error খুঁজবে এবং প্রয়োজন হলে Code সংশোধন করবে।",
      "এই পুরো Process-কে Reliable করে তোলে তার Harness।",
    ],
  },
  {
    id: 9,
    startSec: 116.34,
    endSec: 134.19,
    cues: [
      "মনে রাখবে, একটি Powerful AI Model থাকলেই Powerful AI Agent তৈরি হয় না।",
      "ভালো Agent তৈরির জন্য Model-এর পাশাপাশি ভালো Tools, Context Management, Security এবং Feedback System প্রয়োজন।",
      "আর এই পুরো Engineering Discipline-ই হলো Harness Engineering।",
    ],
  },
  {
    id: 10,
    startSec: 134.19,
    endSec: 144.94,
    cues: [
      "তুমি যদি AI Engineering শিখতে চাও, তাহলে শুধু LLM ব্যবহার শেখার মধ্যে সীমাবদ্ধ থেকো না।",
      "কীভাবে Reliable AI Agent তৈরি করতে হয়, সেটিও শেখো।",
      "পরবর্তী ভিডিওতে আবার দেখা হবে।",
    ],
  },
];

export const sceneFrom = (id: number) => Math.round(HE_SCENES[id - 1].startSec * HE_FPS);
export const sceneEnd = (id: number) =>
  id === HE_SCENES.length
    ? Math.ceil(HE_SCENES[id - 1].endSec * HE_FPS)
    : Math.round(HE_SCENES[id - 1].endSec * HE_FPS);
export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);
export const HE_TOTAL_FRAMES = sceneEnd(HE_SCENES.length);

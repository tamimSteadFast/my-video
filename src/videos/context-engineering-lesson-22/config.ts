import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: hind } = loadHind("normal", { weights: ["600", "700"], subsets: ["bengali", "latin"] });
const { fontFamily: inter } = loadInter("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
const { fontFamily: mono } = loadMono("normal", { weights: ["500", "700"], subsets: ["latin"] });

export const CE_BANGLA = `${hind}, ${inter}, sans-serif`;
export const CE_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const CE_MONO = `${mono}, monospace`;

export const CE_FPS = 30;
export const CE_WIDTH = 1080;
export const CE_HEIGHT = 1920;
export const CE_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const CE_AUDIO_DIR = "AI video audio/lesson 22(Context Eng)";

export const contextEngineeringLesson22Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type ContextEngineeringLesson22Props = z.infer<typeof contextEngineeringLesson22Schema>;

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

export type CeScene = {
  id: number;
  startSec: number;
  endSec: number;
  durationFrames: number;
  audioFile: string;
  cues: string[];
};

// Exact per-scene WAV durations (14.62s, 18.06s, 14.63s, 14.40s, 14.65s, 13.10s, 17.40s)
// padded slightly to integer frames so no audio is ever clipped.
export const CE_SCENES: CeScene[] = [
  {
    id: 1,
    startSec: 0,
    endSec: 15,
    durationFrames: 450,
    audioFile: `${CE_AUDIO_DIR}/scene_01_curious_scene_1.wav`,
    cues: [
      "তুমি যদি AI Engineering শিখতে চাও, তাহলে Context Engineering কীভাবে কাজ করে, সেটি বুঝতে হবে।",
      "কারণ একটি AI Model-কে ভালো উত্তর দিতে হলে শুধু Prompt দিলেই হয় না।",
      "প্রয়োজন হয় সঠিক Information এবং Structured Context।",
    ],
  },
  {
    id: 2,
    startSec: 15,
    endSec: 33.2,
    durationFrames: 546,
    audioFile: `${CE_AUDIO_DIR}/scene_02_explanatory_scene_2.wav`,
    cues: [
      "আমাদের Pipeline শুরু হয় Context Sources দিয়ে। এখানে প্রধানত তিন ধরনের Information থাকে। Instructions, Knowledge এবং History।",
      "Instructions AI-কে বলে কীভাবে কাজ করতে হবে।",
      "Knowledge দেয় প্রয়োজনীয় তথ্য। আর History মনে রাখতে সাহায্য করে আগের Conversation।",
    ],
  },
  {
    id: 3,
    startSec: 33.2,
    endSec: 48.2,
    durationFrames: 450,
    audioFile: `${CE_AUDIO_DIR}/scene_03_analytical_scene_3.wav`,
    cues: [
      "এরপর আসে Context Builder। এই ধাপে বিভিন্ন Source থেকে Information সংগ্রহ করে একটি Structured Context তৈরি করা হয়।",
      "যেমন System Instructions, User Question, Relevant Documents এবং Previous Conversation একসঙ্গে সাজানো হয়।",
    ],
  },
  {
    id: 4,
    startSec: 48.2,
    endSec: 63.0,
    durationFrames: 444,
    audioFile: `${CE_AUDIO_DIR}/scene_04_educational_scene_4.wav`,
    cues: [
      "এরপর Context Selection। মনে করো, তোমার Knowledge Base-এ দশ হাজার Document আছে।",
      "কিন্তু User শুধু Return Policy জানতে চেয়েছে।",
      "তাহলে সব Document AI-কে দেওয়ার প্রয়োজন নেই। বরং সবচেয়ে Relevant Information নির্বাচন করতে হবে।",
    ],
  },
  {
    id: 5,
    startSec: 63.0,
    endSec: 78.0,
    durationFrames: 450,
    audioFile: `${CE_AUDIO_DIR}/scene_05_explanatory_scene_5.wav`,
    cues: [
      "এখন নির্বাচিত Context পাঠানো হয় LLM Model-এর কাছে।",
      "Model User Question, Instructions এবং Context বিশ্লেষণ করে একটি Response Generate করে।",
      "এভাবেই AI প্রয়োজনীয় External Knowledge ব্যবহার করে উত্তর তৈরি করতে পারে।",
    ],
  },
  {
    id: 6,
    startSec: 78.0,
    endSec: 91.4,
    durationFrames: 402,
    audioFile: `${CE_AUDIO_DIR}/scene_06_analytical_scene_6.wav`,
    cues: [
      "কিন্তু AI-এর Generated Output সবসময় সঠিক হবে, এমন নিশ্চয়তা নেই।",
      "তাই আমাদের প্রয়োজন Quality Evaluation।",
      "এখানে Accuracy, Relevance, Groundedness, Completeness এবং Safety যাচাই করা হয়।",
    ],
  },
  {
    id: 7,
    startSec: 91.4,
    endSec: 109.2,
    durationFrames: 534,
    audioFile: `${CE_AUDIO_DIR}/scene_07_inspirational_scene_7.wav`,
    cues: [
      "একজন AI Engineer হিসেবে তোমার দায়িত্ব শুধু LLM API Call করা নয়।",
      "বরং সঠিক Information সংগ্রহ, Context তৈরি, Relevant Data নির্বাচন এবং Output Evaluate করে Reliable AI Application তৈরি করা।",
      "এটাই Context Engineering Pipeline-এর মূল ধারণা।",
    ],
  },
];

export const CE_TOTAL_FRAMES = CE_SCENES.reduce((sum, s) => sum + s.durationFrames, 0);

export const sceneFrom = (id: number) =>
  CE_SCENES.slice(0, id - 1).reduce((sum, s) => sum + s.durationFrames, 0);

export const sceneDur = (id: number) => CE_SCENES[id - 1].durationFrames;

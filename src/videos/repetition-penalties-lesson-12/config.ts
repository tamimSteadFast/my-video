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

export const REP_DISPLAY = `${spaceGrotesk}, sans-serif`;
export const REP_MONO = `${jetBrainsMono}, monospace`;

export const REP_FPS = 30;
export const REP_WIDTH = 1080;
export const REP_HEIGHT = 1920;
export const REP_LEAD_SEC = 0.2;
export const REP_TAIL_SEC = 0.3;
export const REP_TRANSITION_FRAMES = 12;

// Strict Facebook/Instagram Reels 9:16 (1080x1920) safe zone -> 880x1360 usable area
export const REP_SAFE_ZONE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const repetitionPenaltiesLesson12Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
  showSubtitles: z.boolean().default(false),
});

export type RepetitionPenaltiesLesson12Props = z.infer<
  typeof repetitionPenaltiesLesson12Schema
>;

export const REP_LESSON_12_DEFAULT_PROPS: RepetitionPenaltiesLesson12Props = {
  hasVoiceover: true,
  hasSfx: true,
  showSafeZoneGuides: false,
  showSubtitles: false,
};

// Deep Obsidian-Slate + Electric Amber/Gold (Frequency Penalty · Proportional Count)
// + Electric Cyan/Teal (Presence Penalty · Binary Flat Gate)
// + Laser Crimson (Echo Loop / Over-Penalty Warning)
// + Neon Emerald (Balanced / Production Ready)
// + Electric Indigo (Architectural Accents)
export const REP_C = {
  bg: "#040712",
  bgDeep: "#080D1E",
  slate: "#0F172A",
  card: "rgba(10, 16, 36, 0.90)",
  glass: "rgba(14, 22, 48, 0.78)",

  amber: "#F59E0B",
  amberBright: "#FCD34D",
  amberDeep: "#B45309",
  amberGlow: "rgba(245, 158, 11, 0.42)",

  cyan: "#06B6D4",
  cyanBright: "#67E8F9",
  cyanDeep: "#0E7490",
  cyanGlow: "rgba(6, 182, 212, 0.40)",

  crimson: "#F43F5E",
  crimsonBright: "#FDA4AF",
  crimsonDeep: "#BE123C",
  crimsonGlow: "rgba(244, 63, 94, 0.42)",

  emerald: "#10B981",
  emeraldBright: "#6EE7B7",
  emeraldGlow: "rgba(16, 185, 129, 0.40)",

  indigo: "#6366F1",
  indigoBright: "#A5B4FC",
  indigoGlow: "rgba(99, 102, 241, 0.36)",

  text: "#F8FAFC",
  textMuted: "#CBD5E1",
  textDim: "#7C93B8",
  borderSubtle: "rgba(148, 163, 184, 0.18)",
} as const;

const AUDIO_BASE = "AI video audio/lesson 12(Repetation Penalties)";

export type RepSceneId =
  | "scene1"
  | "scene2"
  | "scene3"
  | "scene4"
  | "scene5"
  | "scene6"
  | "scene7"
  | "scene8";

export type RepSceneMeta = {
  readonly id: RepSceneId;
  readonly number: number;
  readonly title: string;
  readonly audioFile: string;
  readonly voiceSec: number;
  readonly sceneFrames: number;
  readonly subtitle: string;
};

const toFrames = (voiceSec: number) =>
  Math.ceil((voiceSec + REP_LEAD_SEC + REP_TAIL_SEC) * REP_FPS);

export const REP_SCENES: readonly RepSceneMeta[] = [
  {
    id: "scene1",
    number: 1,
    title: "Hook · Why ChatGPT Repeats Words",
    audioFile: `${AUDIO_BASE}/scene_01_curious_scene_1.wav`,
    voiceSec: 12.2,
    sceneFrames: toFrames(12.2), // 381
    subtitle:
      "তুমি কি কখনো লক্ষ্য করেছ, ChatGPT মাঝে মাঝে একই কথা বারবার Repeat করে? কেন এমন হয়? আর কীভাবে এই সমস্যা কমানো যায়? আজকে আমরা জানব Repetition Penalties সম্পর্কে।",
  },
  {
    id: "scene2",
    number: 2,
    title: "Concept · Frequency & Presence Penalties",
    audioFile: `${AUDIO_BASE}/scene_02_explanatory_scene_2.wav`,
    voiceSec: 15.1,
    sceneFrames: toFrames(15.1), // 468
    subtitle:
      "Repetition Penalties হলো LLM-এর এমন কিছু Generation Parameter, যেগুলো একই Token বা শব্দ বারবার Generate হওয়ার প্রবণতা নিয়ন্ত্রণ করতে সাহায্য করে। এর দুটি গুরুত্বপূর্ণ Parameter হলো Frequency Penalty এবং Presence Penalty।",
  },
  {
    id: "scene3",
    number: 3,
    title: "Mechanism · Frequency Penalty (Usage Count)",
    audioFile: `${AUDIO_BASE}/scene_03_analytical_scene_3.wav`,
    voiceSec: 13.38,
    sceneFrames: toFrames(13.38), // 417
    subtitle:
      "প্রথমে বুঝি Frequency Penalty। এটি কোনো Token কতবার ব্যবহার হয়েছে তার ওপর ভিত্তি করে Penalty প্রয়োগ করে। অর্থাৎ একটি শব্দ যত বেশি Repeat হবে, সেটি আবার Generate হওয়ার Probability কমতে পারে।",
  },
  {
    id: "scene4",
    number: 4,
    title: "Mechanism · Presence Penalty (Binary Gate)",
    audioFile: `${AUDIO_BASE}/scene_04_educational_scene_4.wav`,
    voiceSec: 18.51,
    sceneFrames: toFrames(18.51), // 571
    subtitle:
      "এবার আসি Presence Penalty-তে। এটি Token কতবার ব্যবহার হয়েছে সেটি বিবেচনা করে না। বরং Token আগে একবার হলেও ব্যবহার হয়েছে কি না, সেটি বিবেচনা করে। অর্থাৎ Token একবার অথবা দশবার ব্যবহার হলেও একই Presence Penalty প্রযোজ্য হয়।",
  },
  {
    id: "scene5",
    number: 5,
    title: "Compare · Frequency vs Presence Penalty",
    audioFile: `${AUDIO_BASE}/scene_05_comparative_scene_5.wav`,
    voiceSec: 13.89,
    sceneFrames: toFrames(13.89), // 432
    subtitle:
      "তাহলে Frequency এবং Presence Penalty-এর মধ্যে পার্থক্য কী? Frequency Penalty নির্ভর করে Token-এর Usage Count-এর ওপর। অন্যদিকে Presence Penalty নির্ভর করে Token আগে উপস্থিত ছিল কি না তার ওপর।",
  },
  {
    id: "scene6",
    number: 6,
    title: "Practical · AI Blog Writer Live Tuning",
    audioFile: `${AUDIO_BASE}/scene_06_practical_scene_6.wav`,
    voiceSec: 15.54,
    sceneFrames: toFrames(15.54), // 482
    subtitle:
      "ধরো, তুমি একটি AI Blog Writer তৈরি করছ। সেখানে একই শব্দ অপ্রয়োজনীয়ভাবে বারবার ব্যবহার হচ্ছে। Frequency Penalty ব্যবহার করে এই Repetition কমাতে পারো। আর Presence Penalty ব্যবহার করে আগে ব্যবহৃত শব্দ পুনরায় আসার প্রবণতা কমাতে পারো।",
  },
  {
    id: "scene7",
    number: 7,
    title: "Caution · Over-Penalization Risks",
    audioFile: `${AUDIO_BASE}/scene_07_analytical_scene_7.wav`,
    voiceSec: 11.23,
    sceneFrames: toFrames(11.23), // 352
    subtitle:
      "তবে মনে রাখবে, বেশি Penalty মানেই ভালো Output নয়। অতিরিক্ত Penalty দিলে Response অস্বাভাবিক হতে পারে এবং প্রয়োজনীয় Technical Term ব্যবহারেও সমস্যা তৈরি হতে পারে।",
  },
  {
    id: "scene8",
    number: 8,
    title: "Outro · Reliable AI Engineering",
    audioFile: `${AUDIO_BASE}/scene_08_inspirational_scene_8.wav`,
    voiceSec: 16.92,
    sceneFrames: toFrames(16.92), // 523
    subtitle:
      "একজন AI Engineer হিসেবে আমাদের কাজ শুধু LLM API ব্যবহার করা নয়। বরং Application-এর প্রয়োজন অনুযায়ী সঠিক Generation Parameter Configure করে Reliable AI Application তৈরি করা। পরবর্তী Lesson-এ আমরা আরও একটি গুরুত্বপূর্ণ AI Engineering Concept শিখব।",
  },
] as const;

export const getRepScene = (id: RepSceneId): RepSceneMeta => {
  const found = REP_SCENES.find((s) => s.id === id);
  if (!found) {
    throw new Error(`Unknown Lesson 12 scene: ${id}`);
  }
  return found;
};

export const REP_SCENE_STARTS: Record<RepSceneId, number> = (() => {
  const map = {} as Record<RepSceneId, number>;
  let cursor = 0;
  for (let i = 0; i < REP_SCENES.length; i++) {
    const s = REP_SCENES[i];
    map[s.id] = cursor;
    cursor += s.sceneFrames - REP_TRANSITION_FRAMES;
  }
  return map;
})();

export const REP_TOTAL_FRAMES =
  REP_SCENES.reduce((sum, s) => sum + s.sceneFrames, 0) -
  (REP_SCENES.length - 1) * REP_TRANSITION_FRAMES;

import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";
import { z } from "zod";

const { fontFamily: hind } = loadHind("normal", {
  weights: ["600", "700"],
  subsets: ["bengali", "latin"],
});
const { fontFamily: inter } = loadInter("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});
const { fontFamily: mono } = loadMono("normal", {
  weights: ["500", "700"],
  subsets: ["latin"],
});

export const RB25_BANGLA = `${hind}, ${inter}, sans-serif`;
export const RB25_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const RB25_MONO = `${mono}, monospace`;

export const RB25_FPS = 30;
export const RB25_WIDTH = 1080;
export const RB25_HEIGHT = 1920;
// Facebook Reels safe zones: clears top header, bottom caption/CTA dock, and right-edge action icons
export const RB25_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const RB25_AUDIO =
  "AI video audio/lesson 25 (Role & Behavior in System Prompting)/full_narration_merged_all_scenes.wav";

export const roleBehaviorLesson25Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type RoleBehaviorLesson25Props = z.infer<
  typeof roleBehaviorLesson25Schema
>;

// Consistent cinematic AI Engineering dark palette
export const C = {
  bg: "#060A18",
  bg2: "#0E1632",
  card: "rgba(13, 21, 46, 0.90)",
  cardSolid: "#0D152E",
  border: "rgba(255,255,255,0.16)",
  text: "#F1F5FF",
  muted: "#94A3C8",
  cyan: "#22D3EE",
  amber: "#FBBF24",
  violet: "#A78BFA",
  green: "#34D399",
  red: "#FB7185",
  blue: "#60A5FA",
} as const;

export type SubtitleCue = {
  /** Offset in seconds from the start of this scene */
  fromSec: number;
  /** Offset in seconds when cue ends inside this scene */
  toSec: number;
  /** Concise Bangla caption line(s) for mobile readability */
  text: string;
};

export type Rb25Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..09.wav (= 124.730s total, matching full_narration_merged_all_scenes.wav)
export const RB25_SCENES: Rb25Scene[] = [
  {
    id: 1,
    title: "One AI Model, Many Personas",
    startSec: 0,
    endSec: 13.77,
    cues: [
      {
        fromSec: 0,
        toSec: 4.5,
        text: "তুমি কি কখনো ভেবেছ, একই AI Model কীভাবে একজন Teacher,",
      },
      {
        fromSec: 4.5,
        toSec: 8.6,
        text: "Software Engineer অথবা Interviewer হিসেবে কাজ করতে পারে?",
      },
      {
        fromSec: 8.6,
        toSec: 13.77,
        text: "এর পেছনে রয়েছে System Prompting-এর গুরুত্বপূর্ণ Concept, Role and Behavior।",
      },
    ],
  },
  {
    id: 2,
    title: "What is Role & Behavior?",
    startSec: 13.77,
    endSec: 31.42,
    cues: [
      {
        fromSec: 0,
        toSec: 5.8,
        text: "Role and Behavior হলো System Prompting-এর এমন একটি অংশ,",
      },
      {
        fromSec: 5.8,
        toSec: 11.4,
        text: "যার মাধ্যমে আমরা AI Model-এর পরিচয়, Personality এবং Overall Behavior নির্ধারণ করি।",
      },
      {
        fromSec: 11.4,
        toSec: 17.65,
        text: "অর্থাৎ AI কী হিসেবে কাজ করবে এবং কীভাবে Interaction করবে, তা Instruction দিয়ে নির্ধারণ করি।",
      },
    ],
  },
  {
    id: 3,
    title: "Understanding Role",
    startSec: 31.42,
    endSec: 43.95,
    cues: [
      {
        fromSec: 0,
        toSec: 4.2,
        text: "প্রথমে বুঝি Role। Role নির্ধারণ করে AI কী হিসেবে কাজ করবে।",
      },
      {
        fromSec: 4.2,
        toSec: 8.4,
        text: "যেমন, You are a Senior Software Engineer।",
      },
      {
        fromSec: 8.4,
        toSec: 12.53,
        text: "এখানে আমরা AI-কে একজন Senior Software Engineer-এর Role দিয়েছি।",
      },
    ],
  },
  {
    id: 4,
    title: "Understanding Personality",
    startSec: 43.95,
    endSec: 57.88,
    cues: [
      {
        fromSec: 0,
        toSec: 4.6,
        text: "এরপর Personality। Personality নির্ধারণ করে AI-এর ব্যক্তিত্ব কেমন হবে।",
      },
      {
        fromSec: 4.6,
        toSec: 9.5,
        text: "যেমন Friendly, Analytical, Professional অথবা Patient।",
      },
      {
        fromSec: 9.5,
        toSec: 13.93,
        text: "এর ফলে AI-এর Communication Style আরও Consistent রাখা যায়।",
      },
    ],
  },
  {
    id: 5,
    title: "Understanding Behavior",
    startSec: 57.88,
    endSec: 68.67,
    cues: [
      {
        fromSec: 0,
        toSec: 3.6,
        text: "Behavior নির্ধারণ করে AI কীভাবে কাজ করবে।",
      },
      {
        fromSec: 3.6,
        toSec: 7.4,
        text: "যেমন, প্রতিটি Concept Step by Step Explain করবে, Practical Example দেবে",
      },
      {
        fromSec: 7.4,
        toSec: 10.79,
        text: "এবং Code-এর ভুলগুলো Identify করবে।",
      },
    ],
  },
  {
    id: 6,
    title: "Real-World AI Educational Platform",
    startSec: 68.67,
    endSec: 86.25,
    cues: [
      {
        fromSec: 0,
        toSec: 4.2,
        text: "ধরো, আমরা একটি AI Educational Platform তৈরি করছি।",
      },
      {
        fromSec: 4.2,
        toSec: 8.8,
        text: "সেখানে AI Teacher শিক্ষার্থীদের শেখাবে, AI Code Reviewer ভুল খুঁজবে",
      },
      {
        fromSec: 8.8,
        toSec: 12.8,
        text: "এবং AI Interviewer Interview নেবে।",
      },
      {
        fromSec: 12.8,
        toSec: 17.58,
        text: "একই LLM ব্যবহার করলেও তাদের System Prompt আলাদা হবে।",
      },
    ],
  },
  {
    id: 7,
    title: "Backend to LLM API Architecture",
    startSec: 86.25,
    endSec: 99.09,
    cues: [
      {
        fromSec: 0,
        toSec: 6.4,
        text: "একজন AI Engineer হিসেবে আমরা এই Instruction-গুলো Backend Application থেকে LLM API-তে পাঠাতে পারি।",
      },
      {
        fromSec: 6.4,
        toSec: 12.84,
        text: "ফলে একই AI Model ব্যবহার করে বিভিন্ন Purpose-এর Intelligent Application তৈরি করা সম্ভব।",
      },
    ],
  },
  {
    id: 8,
    title: "Limits & Production Guardrails",
    startSec: 99.09,
    endSec: 110.74,
    cues: [
      {
        fromSec: 0,
        toSec: 5.8,
        text: "তবে মনে রাখবে, System Prompt AI-এর Behavior Guide করে, কিন্তু শতভাগ নির্ভুল Output নিশ্চিত করে না।",
      },
      {
        fromSec: 5.8,
        toSec: 11.65,
        text: "তাই Production Application-এ Testing, Validation এবং Safety গুরুত্বপূর্ণ।",
      },
    ],
  },
  {
    id: 9,
    title: "Key Takeaways & Next Lesson",
    startSec: 110.74,
    endSec: 124.73,
    cues: [
      {
        fromSec: 0,
        toSec: 5.2,
        text: "আজকের Lesson থেকে মনে রাখবে, Role নির্ধারণ করে AI কে, Personality নির্ধারণ করে AI কেমন,",
      },
      {
        fromSec: 5.2,
        toSec: 9.8,
        text: "আর Behavior নির্ধারণ করে AI কীভাবে কাজ করবে।",
      },
      {
        fromSec: 9.8,
        toSec: 13.99,
        text: "পরবর্তী Lesson-এ আমরা শিখব Context সম্পর্কে।",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(RB25_SCENES[id - 1].startSec * RB25_FPS);

export const sceneEnd = (id: number) =>
  id === RB25_SCENES.length
    ? Math.ceil(RB25_SCENES[id - 1].endSec * RB25_FPS)
    : Math.round(RB25_SCENES[id - 1].endSec * RB25_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const RB25_TOTAL_FRAMES = sceneEnd(RB25_SCENES.length);

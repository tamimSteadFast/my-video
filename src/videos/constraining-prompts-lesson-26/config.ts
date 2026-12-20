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

export const CP26_BANGLA = `${hind}, ${inter}, sans-serif`;
export const CP26_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const CP26_MONO = `${mono}, monospace`;

export const CP26_FPS = 30;
export const CP26_WIDTH = 1080;
export const CP26_HEIGHT = 1920;
// Facebook Reels safe zones: clears top header, bottom caption/CTA dock, and right-edge action icons
export const CP26_SAFE = { top: 220, bottom: 340, left: 80, right: 120 } as const;
export const CP26_AUDIO =
  "AI video audio/lesson 26(Constraining Prompts in AI Engineering)/full_narration_merged_all_scenes.wav";

export const constrainingPromptsLesson26Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type ConstrainingPromptsLesson26Props = z.infer<
  typeof constrainingPromptsLesson26Schema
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

export type Cp26Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..08.wav (= 114.740s total, matching full_narration_merged_all_scenes.wav)
export const CP26_SCENES: Cp26Scene[] = [
  {
    id: 1,
    title: "Unconstrained AI vs Constraining Prompts",
    startSec: 0,
    endSec: 14.28,
    cues: [
      {
        fromSec: 0,
        toSec: 4.8,
        text: "তুমি কি কখনো লক্ষ্য করেছ, AI-কে একটি সাধারণ Instruction দিলে",
      },
      {
        fromSec: 4.8,
        toSec: 9.2,
        text: "সে অনেক সময় প্রয়োজনের বাইরেও উত্তর দিতে শুরু করে?",
      },
      {
        fromSec: 9.2,
        toSec: 14.28,
        text: "এই সমস্যার সমাধানে Prompt Engineering-এর গুরুত্বপূর্ণ Technique হলো Constraining Prompts।",
      },
    ],
  },
  {
    id: 2,
    title: "Rules, Boundaries & Limitations",
    startSec: 14.28,
    endSec: 28.01,
    cues: [
      {
        fromSec: 0,
        toSec: 4.8,
        text: "Constraining Prompts হলো এমন একটি Technique,",
      },
      {
        fromSec: 4.8,
        toSec: 9.2,
        text: "যেখানে আমরা LLM-এর জন্য নির্দিষ্ট Rules, Boundaries এবং Limitations তৈরি করি।",
      },
      {
        fromSec: 9.2,
        toSec: 13.73,
        text: "অর্থাৎ AI কী করতে পারবে এবং কী করতে পারবে না, তা স্পষ্টভাবে নির্ধারণ করে দিই।",
      },
    ],
  },
  {
    id: 3,
    title: "E-commerce Scope Constraint",
    startSec: 28.01,
    endSec: 43.45,
    cues: [
      {
        fromSec: 0,
        toSec: 4.6,
        text: "ধরো, তুমি একটি E-commerce Customer Support Chatbot তৈরি করছ।",
      },
      {
        fromSec: 4.6,
        toSec: 10.6,
        text: "তুমি চাও, AI শুধু Product, Order, Payment এবং Delivery সম্পর্কিত প্রশ্নের উত্তর দেবে।",
      },
      {
        fromSec: 10.6,
        toSec: 15.44,
        text: "অন্য কোনো বিষয়ে উত্তর দেবে না। এটিই হলো Scope Constraint।",
      },
    ],
  },
  {
    id: 4,
    title: "Six Types of Constraints",
    startSec: 43.45,
    endSec: 58.87,
    cues: [
      {
        fromSec: 0,
        toSec: 4.2,
        text: "Constraining Prompts-এর বিভিন্ন ধরন রয়েছে।",
      },
      {
        fromSec: 4.2,
        toSec: 10.8,
        text: "যেমন Scope, Length, Format, Behavioral, Input এবং Output Constraint।",
      },
      {
        fromSec: 10.8,
        toSec: 15.42,
        text: "প্রতিটি Constraint AI-এর কাজকে একটি নির্দিষ্ট সীমার মধ্যে রাখে।",
      },
    ],
  },
  {
    id: 5,
    title: "System Prompt Code Example",
    startSec: 58.87,
    endSec: 75.23,
    cues: [
      {
        fromSec: 0,
        toSec: 5.5,
        text: "উদাহরণ হিসেবে System Prompt-এ লিখতে পারো, Always respond in Bangla,",
      },
      {
        fromSec: 5.5,
        toSec: 11.0,
        text: "Keep responses under 100 words এবং Return valid JSON only।",
      },
      {
        fromSec: 11.0,
        toSec: 16.36,
        text: "এর মাধ্যমে AI-এর Language, Response Length এবং Output Format নিয়ন্ত্রণ করা যায়।",
      },
    ],
  },
  {
    id: 6,
    title: "Real-World Software Applications",
    startSec: 75.23,
    endSec: 87.16,
    cues: [
      {
        fromSec: 0,
        toSec: 5.2,
        text: "একজন AI Engineer হিসেবে তুমি এই Technique ব্যবহার করতে পারবে",
      },
      {
        fromSec: 5.2,
        toSec: 11.93,
        text: "Customer Support Bot, AI Code Assistant, Resume Analyzer এবং Content Generator-এর মতো বাস্তব Software Application-এ।",
      },
    ],
  },
  {
    id: 7,
    title: "Production Security & Guardrails",
    startSec: 87.16,
    endSec: 100.61,
    cues: [
      {
        fromSec: 0,
        toSec: 6.2,
        text: "তবে মনে রাখবে, শুধু Prompt Constraint দিলেই AI সম্পূর্ণ Secure বা Accurate হয় না।",
      },
      {
        fromSec: 6.2,
        toSec: 13.45,
        text: "Production Application-এ Input Validation, Output Validation, Guardrails এবং Server-side Business Rules ব্যবহার করতে হবে।",
      },
    ],
  },
  {
    id: 8,
    title: "Designing Reliable AI Applications",
    startSec: 100.61,
    endSec: 114.74,
    cues: [
      {
        fromSec: 0,
        toSec: 5.2,
        text: "একজন দক্ষ AI Engineer শুধু AI-কে কাজ করতে শেখান না,",
      },
      {
        fromSec: 5.2,
        toSec: 10.0,
        text: "বরং কীভাবে নির্দিষ্ট Rules এবং Boundaries মেনে কাজ করতে হবে, সেটাও Design করেন।",
      },
      {
        fromSec: 10.0,
        toSec: 14.13,
        text: "এটাই Reliable AI Application তৈরির গুরুত্বপূর্ণ একটি ধাপ।",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(CP26_SCENES[id - 1].startSec * CP26_FPS);

export const sceneEnd = (id: number) =>
  id === CP26_SCENES.length
    ? Math.ceil(CP26_SCENES[id - 1].endSec * CP26_FPS)
    : Math.round(CP26_SCENES[id - 1].endSec * CP26_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const CP26_TOTAL_FRAMES = sceneEnd(CP26_SCENES.length);

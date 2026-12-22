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

export const SO27_BANGLA = `${hind}, ${inter}, sans-serif`;
export const SO27_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const SO27_MONO = `${mono}, monospace`;

export const SO27_FPS = 30;
export const SO27_WIDTH = 1080;
export const SO27_HEIGHT = 1920;

// Facebook Reels safe zones: clears top header, bottom caption/CTA dock, and right-edge action icons
export const SO27_SAFE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const SO27_AUDIO =
  "AI video audio/lesson 27(Structured Outputs)/full_narration_merged_all_scenes.wav";

export const structuredOutputsLesson27Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type StructuredOutputsLesson27Props = z.infer<
  typeof structuredOutputsLesson27Schema
>;

// Consistent cinematic AI Engineering dark palette across the lesson series
export const C = {
  bg: "#060A18",
  bg2: "#0E1632",
  card: "rgba(13, 21, 46, 0.92)",
  cardSolid: "#0D152E",
  editor: "rgba(7, 12, 28, 0.96)",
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
  /** Concise Bangla caption line(s) for mobile readability (verbatim from narration_subtitles.srt) */
  text: string;
};

export type So27Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..08.wav (= 113.460s total, matching full_narration_merged_all_scenes.wav)
// Subtitle cue splits aligned to detected speech pauses in each WAV file.
export const SO27_SCENES: So27Scene[] = [
  {
    id: 1,
    title: "Inconsistent AI Outputs Break Backend Processing",
    startSec: 0,
    endSec: 14.92,
    cues: [
      {
        fromSec: 0,
        toSec: 3.1,
        text: "ধরো, তুমি একটি AI Application তৈরি করছ।",
      },
      {
        fromSec: 3.1,
        toSec: 8.65,
        text: "সেখানে User একটি প্রশ্ন করল এবং তুমি চাচ্ছ AI নির্দিষ্ট Format-এ উত্তর দিক।",
      },
      {
        fromSec: 8.65,
        toSec: 11.85,
        text: "কিন্তু AI যদি প্রতিবার ভিন্নভাবে উত্তর দেয়,",
      },
      {
        fromSec: 11.85,
        toSec: 14.92,
        text: "তাহলে Backend-এর জন্য সেই Data Process করা কঠিন হয়ে যাবে।",
      },
    ],
  },
  {
    id: 2,
    title: "Structured Outputs Reveal",
    startSec: 14.92,
    endSec: 29.16,
    cues: [
      {
        fromSec: 0,
        toSec: 4.25,
        text: "এই সমস্যার একটি গুরুত্বপূর্ণ সমাধান হলো Structured Outputs।",
      },
      {
        fromSec: 4.25,
        toSec: 9.65,
        text: "Structured Outputs এমন একটি পদ্ধতি, যার মাধ্যমে আমরা Large Language Model-কে",
      },
      {
        fromSec: 9.65,
        toSec: 14.24,
        text: "নির্দিষ্ট Data Structure অনুসরণ করে Response তৈরি করতে নির্দেশ দিতে পারি।",
      },
    ],
  },
  {
    id: 3,
    title: "Natural Language vs Machine-Readable Formats",
    startSec: 29.16,
    endSec: 41.0,
    cues: [
      {
        fromSec: 0,
        toSec: 4.05,
        text: "আমরা সাধারণত Natural Language-এ AI-এর কাছ থেকে উত্তর পাই।",
      },
      {
        fromSec: 4.05,
        toSec: 8.95,
        text: "কিন্তু Software Application-এর জন্য অনেক সময় JSON, XML",
      },
      {
        fromSec: 8.95,
        toSec: 11.84,
        text: "অথবা অন্য কোনো Machine-readable Format প্রয়োজন হয়।",
      },
    ],
  },
  {
    id: 4,
    title: "Live Example: $1200 iPhone Extraction",
    startSec: 41.0,
    endSec: 57.03,
    cues: [
      {
        fromSec: 0,
        toSec: 4.9,
        text: "ধরো, একজন User বলল, আমি বারোশো ডলারের মধ্যে একটি iPhone কিনতে চাই।",
      },
      {
        fromSec: 4.9,
        toSec: 9.85,
        text: "AI যদি সাধারণ Text Return করে, তাহলে Backend-কে অতিরিক্ত Processing করতে হবে।",
      },
      {
        fromSec: 9.85,
        toSec: 16.03,
        text: "কিন্তু JSON Return করলে Product, Category এবং Maximum Budget সহজেই Extract করা সম্ভব।",
      },
    ],
  },
  {
    id: 5,
    title: "3-Step Structured Output Workflow",
    startSec: 57.03,
    endSec: 71.26,
    cues: [
      {
        fromSec: 0,
        toSec: 5.85,
        text: "Structured Output তৈরি করার জন্য প্রথমে আমাদের Expected Data Structure Define করতে হয়।",
      },
      {
        fromSec: 5.85,
        toSec: 11.2,
        text: "এরপর System Prompt অথবা JSON Schema দিয়ে AI-কে নির্দেশ দিতে হয়।",
      },
      {
        fromSec: 11.2,
        toSec: 14.23,
        text: "সবশেষে Backend-এ Output Validate করতে হয়।",
      },
    ],
  },
  {
    id: 6,
    title: "Production Enforcement & Validation",
    startSec: 71.26,
    endSec: 84.91,
    cues: [
      {
        fromSec: 0,
        toSec: 4.35,
        text: "Production-level AI Application-এ শুধু Prompt-এর উপর নির্ভর করা উচিত নয়।",
      },
      {
        fromSec: 4.35,
        toSec: 9.85,
        text: "সম্ভব হলে Native Structured Output এবং JSON Schema Enforcement ব্যবহার করতে হবে।",
      },
      {
        fromSec: 9.85,
        toSec: 13.65,
        text: "পাশাপাশি Pydantic অথবা Zod দিয়ে Data Validation করতে হবে।",
      },
    ],
  },
  {
    id: 7,
    title: "Real-World Use Cases",
    startSec: 84.91,
    endSec: 99.45,
    cues: [
      {
        fromSec: 0,
        toSec: 5.2,
        text: "Structured Outputs ব্যবহার হয় AI Agents, Data Extraction,",
      },
      {
        fromSec: 5.2,
        toSec: 9.3,
        text: "API Integration এবং Workflow Automation-এর মতো গুরুত্বপূর্ণ জায়গায়।",
      },
      {
        fromSec: 9.3,
        toSec: 14.54,
        text: "বিশেষ করে যখন AI-এর Response সরাসরি অন্য Software System-এ ব্যবহার করতে হয়।",
      },
    ],
  },
  {
    id: 8,
    title: "Core Power of Structured Outputs",
    startSec: 99.45,
    endSec: 113.46,
    cues: [
      {
        fromSec: 0,
        toSec: 4.45,
        text: "একজন AI Engineer হিসেবে আমাদের লক্ষ্য শুধু AI থেকে উত্তর পাওয়া নয়।",
      },
      {
        fromSec: 4.45,
        toSec: 11.45,
        text: "বরং সেই উত্তরকে Structured, Predictable এবং Machine-readable করে বাস্তব Software Application-এ ব্যবহার করা।",
      },
      {
        fromSec: 11.45,
        toSec: 14.01,
        text: "এটাই Structured Outputs-এর মূল শক্তি।",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(SO27_SCENES[id - 1].startSec * SO27_FPS);

export const sceneEnd = (id: number) =>
  id === SO27_SCENES.length
    ? Math.ceil(SO27_SCENES[id - 1].endSec * SO27_FPS)
    : Math.round(SO27_SCENES[id - 1].endSec * SO27_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const SO27_TOTAL_FRAMES = sceneEnd(SO27_SCENES.length);

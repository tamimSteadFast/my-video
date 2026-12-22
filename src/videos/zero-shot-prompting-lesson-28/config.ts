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

export const ZS28_BANGLA = `${hind}, ${inter}, sans-serif`;
export const ZS28_DISPLAY = `${inter}, ${hind}, sans-serif`;
export const ZS28_MONO = `${mono}, monospace`;

export const ZS28_FPS = 30;
export const ZS28_WIDTH = 1080;
export const ZS28_HEIGHT = 1920;

// Facebook Reels safe zones: clears top header, bottom caption/CTA dock, and right-edge action icons
export const ZS28_SAFE = {
  top: 220,
  bottom: 340,
  left: 80,
  right: 120,
} as const;

export const ZS28_AUDIO =
  "AI video audio/lesson 28(Zero-Shot Prompting (Prompt Engineering)/full_narration_merged_all_scenes.wav";

export const zeroShotPromptingLesson28Schema = z.object({
  hasVoiceover: z.boolean().default(true),
  hasSfx: z.boolean().default(true),
  showSubtitles: z.boolean().default(true),
  showSafeZoneGuides: z.boolean().default(false),
});
export type ZeroShotPromptingLesson28Props = z.infer<
  typeof zeroShotPromptingLesson28Schema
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

export type Zs28Scene = {
  id: number;
  title: string;
  startSec: number;
  endSec: number;
  cues: SubtitleCue[];
};

// Exact cumulative boundaries probed from scene_01..07.wav (= 85.580s total, matching full_narration_merged_all_scenes.wav)
// Subtitle cue splits aligned to detected speech pauses in each WAV file.
export const ZS28_SCENES: Zs28Scene[] = [
  {
    id: 1,
    title: "Hook: Zero Examples, Still Accurate",
    startSec: 0,
    endSec: 12.19,
    cues: [
      {
        fromSec: 0,
        toSec: 4.84,
        text: "ধরো, তুমি ChatGPT-কে কোনো Example না দিয়েই একটি কাজ করতে বললে।",
      },
      {
        fromSec: 4.84,
        toSec: 7.86,
        text: "তারপরও AI সঠিক উত্তর দিয়ে দিল!",
      },
      {
        fromSec: 7.86,
        toSec: 9.46,
        text: "কিন্তু কীভাবে?",
      },
      {
        fromSec: 9.46,
        toSec: 12.19,
        text: "আজ আমরা শিখব Zero-Shot Prompting।",
      },
    ],
  },
  {
    id: 2,
    title: "Definition & Anatomy of Zero-Shot Prompting",
    startSec: 12.19,
    endSec: 25.88,
    cues: [
      {
        fromSec: 0,
        toSec: 3.46,
        text: "Zero-Shot Prompting হলো একটি Prompt Engineering Technique।",
      },
      {
        fromSec: 3.46,
        toSec: 9.6,
        text: "এখানে Large Language Model বা LLM-কে কোনো নির্দিষ্ট Task সম্পন্ন করার জন্য",
      },
      {
        fromSec: 9.6,
        toSec: 11.93,
        text: "আগে থেকে কোনো Example দেওয়া হয় না।",
      },
      {
        fromSec: 11.93,
        toSec: 13.69,
        text: "শুধু একটি Instruction দেওয়া হয়।",
      },
    ],
  },
  {
    id: 3,
    title: "Live Demo: Sentiment Classification",
    startSec: 25.88,
    endSec: 39.93,
    cues: [
      {
        fromSec: 0,
        toSec: 4.58,
        text: "ধরো, তুমি AI-কে বললে, Classify the sentiment of this sentence।",
      },
      {
        fromSec: 4.58,
        toSec: 7.47,
        text: "I love learning Artificial Intelligence।",
      },
      {
        fromSec: 7.47,
        toSec: 9.94,
        text: "এখানে কোনো Example দেওয়া হয়নি।",
      },
      {
        fromSec: 9.94,
        toSec: 14.05,
        text: "AI নিজেই বুঝতে পারছে Sentence-টি Positive Sentiment প্রকাশ করছে।",
      },
    ],
  },
  {
    id: 4,
    title: "How It Works: Pre-Training Patterns & Context",
    startSec: 39.93,
    endSec: 51.97,
    cues: [
      {
        fromSec: 0,
        toSec: 4.05,
        text: "এখন প্রশ্ন হলো, AI কীভাবে Example ছাড়াই উত্তর দেয়?",
      },
      {
        fromSec: 4.05,
        toSec: 9.29,
        text: "কারণ Large Language Model Pre-training Phase-এ বিপুল পরিমাণ Text Data থেকে",
      },
      {
        fromSec: 9.29,
        toSec: 12.04,
        text: "Language Pattern এবং Context শিখে রাখে।",
      },
    ],
  },
  {
    id: 5,
    title: "Zero-Shot vs Few-Shot Prompting",
    startSec: 51.97,
    endSec: 64.2,
    cues: [
      {
        fromSec: 0,
        toSec: 4.21,
        text: "Zero-Shot এবং Few-Shot Prompting-এর মধ্যে পার্থক্য হলো Example।",
      },
      {
        fromSec: 4.21,
        toSec: 6.68,
        text: "Zero-Shot-এ কোনো Example দেওয়া হয় না।",
      },
      {
        fromSec: 6.68,
        toSec: 9.93,
        text: "কিন্তু Few-Shot-এ Model-কে কয়েকটি Example দেওয়া হয়,",
      },
      {
        fromSec: 9.93,
        toSec: 12.23,
        text: "যাতে সে সেই Pattern অনুসরণ করতে পারে।",
      },
    ],
  },
  {
    id: 6,
    title: "Real-World AI Engineering Use Cases",
    startSec: 64.2,
    endSec: 74.52,
    cues: [
      {
        fromSec: 0,
        toSec: 3.5,
        text: "AI Engineering-এ Zero-Shot Prompting ব্যবহার করা যায়",
      },
      {
        fromSec: 3.5,
        toSec: 6.52,
        text: "Sentiment Analysis, Text Classification,",
      },
      {
        fromSec: 6.52,
        toSec: 10.32,
        text: "Translation এবং Text Summarization-এর মতো বিভিন্ন কাজে।",
      },
    ],
  },
  {
    id: 7,
    title: "Key Takeaway & Next Lesson Teaser",
    startSec: 74.52,
    endSec: 85.58,
    cues: [
      {
        fromSec: 0,
        toSec: 4.73,
        text: "মনে রাখবে, Zero-Shot Prompting মানে AI আগে কিছুই শেখেনি, এমন নয়।",
      },
      {
        fromSec: 4.73,
        toSec: 8.36,
        text: "বরং নির্দিষ্ট Task-এর জন্য তাকে কোনো Example দেওয়া হয়নি।",
      },
      {
        fromSec: 8.36,
        toSec: 11.06,
        text: "পরবর্তী Lesson-এ আমরা শিখব Few-Shot Prompting।",
      },
    ],
  },
];

export const sceneFrom = (id: number) =>
  Math.round(ZS28_SCENES[id - 1].startSec * ZS28_FPS);

export const sceneEnd = (id: number) =>
  id === ZS28_SCENES.length
    ? Math.ceil(ZS28_SCENES[id - 1].endSec * ZS28_FPS)
    : Math.round(ZS28_SCENES[id - 1].endSec * ZS28_FPS);

export const sceneDur = (id: number) => sceneEnd(id) - sceneFrom(id);

export const ZS28_TOTAL_FRAMES = sceneEnd(ZS28_SCENES.length);
